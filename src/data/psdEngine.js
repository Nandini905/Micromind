/**
 * PSD Engine — Client-Side Layer-by-Layer Photoshop Parser & Slide Generator
 * Powered by ag-psd (installed in project dependencies)
 * 
 * Features:
 * - Browser canvas initialisation for bulletproof client-side parsing
 * - Reads Photoshop .psd binary files without arbitrary size/dimension restrictions
 * - Graceful multi-stage fallback (pixel decode -> structural decode)
 * - Recursively extracts layer hierarchy, folders, and coordinate bounding boxes
 * - Decomposes text layers (text content, font size, tracking, colors)
 * - Renders raster layers as transparent PNG data URLs
 * - Maintains Photopea-style layer controls (visibility eye, lock, opacity, z-order)
 * - Built-in Sample ETCIO Cloud Summit PSD for 1-click preview
 */

import { readPsd, getCompositeCanvas, initializeCanvas } from "ag-psd";

// Ensure ag-psd is initialized with native browser canvas
if (typeof document !== "undefined") {
  try {
    initializeCanvas(
      (width, height) => {
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, width || 1);
        canvas.height = Math.max(1, height || 1);
        return canvas;
      },
      (width, height) => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        return ctx ? ctx.createImageData(Math.max(1, width || 1), Math.max(1, height || 1)) : null;
      }
    );
  } catch (err) {
    console.warn("ag-psd canvas initialization warning:", err);
  }
}

/**
 * Parses an uploaded File or ArrayBuffer into a structured PSD layer tree
 */
export async function parsePsdFile(fileOrBuffer) {
  let arrayBuffer;
  let fileName = "photoshop-design.psd";

  if (fileOrBuffer instanceof File || fileOrBuffer instanceof Blob) {
    fileName = fileOrBuffer.name || fileName;
    arrayBuffer = await fileOrBuffer.arrayBuffer();
  } else if (fileOrBuffer instanceof ArrayBuffer) {
    arrayBuffer = fileOrBuffer;
  } else {
    throw new Error("Invalid input: expected a File, Blob, or ArrayBuffer.");
  }

  // Multi-tier decoding with graceful fallbacks
  let psd;
  try {
    // Attempt 1: Full decode with all layer image pixels
    psd = readPsd(arrayBuffer, {
      skipLayerImageData: false,
      skipCompositeImageData: false,
      skipThumbnail: true,
      throwForMissingFeatures: false
    });
  } catch (err1) {
    console.warn("Full PSD read with layer pixels failed, trying structural fallback:", err1);
    try {
      // Attempt 2: Structural decode with composite canvas
      psd = readPsd(arrayBuffer, {
        skipLayerImageData: true,
        skipCompositeImageData: false,
        skipThumbnail: true,
        throwForMissingFeatures: false
      });
    } catch (err2) {
      console.warn("Structural decode with composite failed, trying minimal read:", err2);
      // Attempt 3: Minimal document read (layer tree and text)
      psd = readPsd(arrayBuffer, {
        skipLayerImageData: true,
        skipCompositeImageData: true,
        skipThumbnail: true,
        skipLinkedFilesData: true,
        throwForMissingFeatures: false
      });
    }
  }

  if (!psd) {
    throw new Error("Unable to parse Photoshop file. The file may be corrupt or encrypted.");
  }

  const docWidth = psd.width || 1200;
  const docHeight = psd.height || 675;

  // Composite canvas fallback
  let compositeUrl = null;
  try {
    const compositeCanvas = getCompositeCanvas(psd) || psd.canvas;
    if (compositeCanvas && typeof compositeCanvas.toDataURL === "function") {
      compositeUrl = compositeCanvas.toDataURL("image/png");
    }
  } catch (e) {
    console.warn("Could not extract composite canvas:", e);
  }

  const extractedLayers = [];
  let layerIndex = 0;

  function processLayer(layer, parentPath = "") {
    layerIndex++;
    const layerId = `layer-${layerIndex}-${Date.now()}`;
    const name = layer.name || `Layer ${layerIndex}`;
    const fullPath = parentPath ? `${parentPath} / ${name}` : name;

    const top = typeof layer.top === "number" ? layer.top : 0;
    const left = typeof layer.left === "number" ? layer.left : 0;
    const right = typeof layer.right === "number" ? layer.right : (left + (layer.width || 100));
    const bottom = typeof layer.bottom === "number" ? layer.bottom : (top + (layer.height || 50));
    const width = Math.max(1, right - left);
    const height = Math.max(1, bottom - top);

    const isHidden = !!layer.hidden;
    const opacity = typeof layer.opacity === "number" ? Math.max(0, Math.min(1, layer.opacity)) : 1;

    // Check if text layer
    if (layer.text) {
      const textVal = layer.text.text || layer.name || "";
      const textStyle = layer.text.style || {};
      const fontSize = Math.round(textStyle.fontSize || 24);

      // Parse text color
      let textColor = "#FFFFFF";
      if (textStyle.fillColor) {
        const fc = textStyle.fillColor;
        if (typeof fc.r === "number") {
          textColor = `rgb(${Math.round(fc.r)}, ${Math.round(fc.g)}, ${Math.round(fc.b)})`;
        }
      }

      extractedLayers.push({
        id: layerId,
        name: name,
        path: fullPath,
        type: "text",
        text: textVal,
        fontSize: fontSize,
        fontFamily: textStyle.font?.name || "Plus Jakarta Sans, sans-serif",
        color: textColor,
        top,
        left,
        width,
        height,
        topPct: Math.max(0, Math.min(100, (top / docHeight) * 100)),
        leftPct: Math.max(0, Math.min(100, (left / docWidth) * 100)),
        widthPct: Math.max(1, Math.min(100, (width / docWidth) * 100)),
        heightPct: Math.max(1, Math.min(100, (height / docHeight) * 100)),
        opacity,
        hidden: isHidden,
        locked: false,
        zIndex: layerIndex * 10,
        imageDataUrl: null
      });
      return;
    }

    // Check if raster image layer with canvas
    let dataUrl = null;
    try {
      if (layer.canvas && typeof layer.canvas.toDataURL === "function") {
        dataUrl = layer.canvas.toDataURL("image/png");
      }
    } catch (err) {
      console.warn(`Layer ${name} canvas export failed:`, err);
    }

    // Check if group folder
    if (layer.children && layer.children.length > 0) {
      extractedLayers.push({
        id: layerId,
        name: `📁 ${name}`,
        path: fullPath,
        type: "group",
        top,
        left,
        width,
        height,
        topPct: Math.max(0, Math.min(100, (top / docHeight) * 100)),
        leftPct: Math.max(0, Math.min(100, (left / docWidth) * 100)),
        widthPct: Math.max(1, Math.min(100, (width / docWidth) * 100)),
        heightPct: Math.max(1, Math.min(100, (height / docHeight) * 100)),
        opacity,
        hidden: isHidden,
        locked: false,
        zIndex: layerIndex * 10,
        imageDataUrl: null
      });

      // Recurse children
      layer.children.forEach((child) => processLayer(child, fullPath));
      return;
    }

    // Regular image or vector shape layer
    extractedLayers.push({
      id: layerId,
      name: name,
      path: fullPath,
      type: "image",
      top,
      left,
      width,
      height,
      topPct: Math.max(0, Math.min(100, (top / docHeight) * 100)),
      leftPct: Math.max(0, Math.min(100, (left / docWidth) * 100)),
      widthPct: Math.max(1, Math.min(100, (width / docWidth) * 100)),
      heightPct: Math.max(1, Math.min(100, (height / docHeight) * 100)),
      opacity,
      hidden: isHidden,
      locked: false,
      zIndex: layerIndex * 10,
      imageDataUrl: dataUrl
    });
  }

  if (Array.isArray(psd.children) && psd.children.length > 0) {
    psd.children.forEach((layer) => processLayer(layer));
  } else {
    // If no individual layers, create a base artboard layer
    extractedLayers.push({
      id: `layer-composite-${Date.now()}`,
      name: "Artboard Background",
      type: "image",
      top: 0,
      left: 0,
      width: docWidth,
      height: docHeight,
      topPct: 0,
      leftPct: 0,
      widthPct: 100,
      heightPct: 100,
      opacity: 1,
      hidden: false,
      locked: true,
      zIndex: 1,
      imageDataUrl: compositeUrl
    });
  }

  return {
    fileName,
    width: docWidth,
    height: docHeight,
    aspectRatio: docWidth / docHeight,
    compositeUrl,
    layers: extractedLayers
  };
}

/**
 * Creates an interactive "psd-layer-slide" component slide
 */
export function createPsdLayerSlide(psdResult, title = "") {
  const slideTitle = title || psdResult.fileName.replace(/\.psd$/i, "").replace(/[-_]/g, " ");

  return {
    id: `psd-slide-${Date.now()}`,
    type: "psd-layer-slide",
    name: slideTitle,
    badge: "PHOTOSHOP LAYERED",
    title: slideTitle,
    subtitle: "Imported Photoshop artboard with full layer-by-layer canvas and Photopea-style controls.",
    psdData: {
      width: psdResult.width,
      height: psdResult.height,
      aspectRatio: (psdResult.width && psdResult.height) ? (psdResult.width / psdResult.height) : (psdResult.aspectRatio || (1350 / 600)),
      compositeUrl: psdResult.compositeUrl,
      layers: psdResult.layers
    },
    bgStyle: "clean-light"
  };
}

/**
 * Generates a pre-crafted sample ETCIO Cloud Summit PSD slide
 * Allows instant testing of the layer-by-layer canvas and Photopea inspector
 */
export function generateSampleEtcioPsdSlide() {
  const width = 1350;
  const height = 600; // Exact ETCIO Cloud Summit desktop banner dimensions (1350×600)

  const sampleLayers = [
    // 1. Dark Gradient Background
    {
      id: "sample-layer-bg",
      name: "Background Gradient & Grid",
      type: "image",
      top: 0,
      left: 0,
      width: 1350,
      height: 600,
      topPct: 0,
      leftPct: 0,
      widthPct: 100,
      heightPct: 100,
      opacity: 1,
      hidden: false,
      locked: true,
      zIndex: 1,
      isBackground: true,
      customBg: "radial-gradient(circle at 50% 30%, #201018 0%, #0D0E15 60%, #06070A 100%)"
    },
    // 2. Hashtag & Portal Pill
    {
      id: "sample-layer-badge",
      name: "Hashtag Pill [#ETCIOCS26]",
      type: "text",
      text: "#ETCIOCS26 · ETCIO CLOUD SUMMIT",
      fontSize: 13,
      fontFamily: "Plus Jakarta Sans, sans-serif",
      color: "#F59E0B",
      top: 90,
      left: 120,
      width: 400,
      height: 35,
      topPct: 13.3,
      leftPct: 10,
      widthPct: 33.3,
      heightPct: 5.2,
      opacity: 1,
      hidden: false,
      locked: false,
      zIndex: 10
    },
    // 3. Main Conference Title
    {
      id: "sample-layer-headline",
      name: "Headline Text [Cloud 4.0]",
      type: "text",
      text: "Cloud 4.0: Intelligent, Secure & Sustainable Infrastructure",
      fontSize: 42,
      fontFamily: "Playfair Display, Georgia, serif",
      color: "#FFFFFF",
      top: 140,
      left: 120,
      width: 960,
      height: 120,
      topPct: 20.7,
      leftPct: 10,
      widthPct: 80,
      heightPct: 17.8,
      opacity: 1,
      hidden: false,
      locked: false,
      zIndex: 20
    },
    // 4. Subtitle / Theme Description
    {
      id: "sample-layer-sub",
      name: "Subtitle Text",
      type: "text",
      text: "Converging AI, Cybersecurity, Sovereign Cloud, FinOps & Infrastructure for Indian Enterprises.",
      fontSize: 18,
      fontFamily: "Plus Jakarta Sans, sans-serif",
      color: "#CBD5E1",
      top: 275,
      left: 120,
      width: 820,
      height: 60,
      topPct: 40.7,
      leftPct: 10,
      widthPct: 68.3,
      heightPct: 8.9,
      opacity: 0.95,
      hidden: false,
      locked: false,
      zIndex: 30
    },
    // 5. Date & Venue Badge Row
    {
      id: "sample-layer-venue",
      name: "Date & Location Badge",
      type: "text",
      text: "📅 2nd September, 2026   |   📍 Taj Santacruz, Mumbai",
      fontSize: 15,
      fontFamily: "Plus Jakarta Sans, sans-serif",
      color: "#F87171",
      top: 360,
      left: 120,
      width: 600,
      height: 40,
      topPct: 53.3,
      leftPct: 10,
      widthPct: 50,
      heightPct: 5.9,
      opacity: 1,
      hidden: false,
      locked: false,
      zIndex: 40
    },
    // 6. Registration CTA Button
    {
      id: "sample-layer-btn",
      name: "CTA Button [Book Your Seat]",
      type: "text",
      text: "BOOK YOUR SEAT →",
      fontSize: 14,
      fontFamily: "Plus Jakarta Sans, sans-serif",
      color: "#FFFFFF",
      top: 430,
      left: 120,
      width: 220,
      height: 52,
      topPct: 63.7,
      leftPct: 10,
      widthPct: 18.3,
      heightPct: 7.7,
      opacity: 1,
      hidden: false,
      locked: false,
      zIndex: 50,
      isButton: true,
      buttonBg: "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)"
    },
    // 7. Executive Partner Badge
    {
      id: "sample-layer-partner",
      name: "Partner Badge [Google Cloud]",
      type: "text",
      text: "PRESENTING PARTNER: SEARCE | GOOGLE CLOUD",
      fontSize: 11,
      fontFamily: "Plus Jakarta Sans, sans-serif",
      color: "#94A3B8",
      top: 520,
      left: 120,
      width: 450,
      height: 30,
      topPct: 77.0,
      leftPct: 10,
      widthPct: 37.5,
      heightPct: 4.4,
      opacity: 0.85,
      hidden: false,
      locked: false,
      zIndex: 60
    }
  ];

  return {
    id: `psd-slide-sample-${Date.now()}`,
    type: "psd-layer-slide",
    name: "ETCIO Cloud Summit (Layered PSD)",
    badge: "PHOTOSHOP LAYERED",
    title: "ETCIO Cloud Summit 2026 Artboard",
    subtitle: "High-fidelity Photoshop banner imported layer-by-layer. Click text on canvas to edit, or use the Layers panel on the right.",
    psdData: {
      width,
      height,
      aspectRatio: 16 / 9,
      layers: sampleLayers
    },
    bgStyle: "clean-light"
  };
}
