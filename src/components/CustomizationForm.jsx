import React, { useState, useRef } from "react";
import { Palette, Upload, Check, Trash2, ChevronDown } from "lucide-react";

// Helpers for color conversions
function rgbaToHex(rgbaStr) {
  if (!rgbaStr) return "#ffffff";
  const match = rgbaStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (!match) {
    if (rgbaStr.startsWith("#")) return rgbaStr;
    return "#ffffff";
  }
  const r = parseInt(match[1], 10).toString(16).padStart(2, "0");
  const g = parseInt(match[2], 10).toString(16).padStart(2, "0");
  const b = parseInt(match[3], 10).toString(16).padStart(2, "0");
  return `#${r}${g}${b}`;
}

function hexToRgba(hexStr, alpha = 1) {
  if (!hexStr || !hexStr.startsWith("#")) return "rgba(0, 0, 0, 1)";
  const cleanHex = hexStr.replace("#", "");
  const r = parseInt(cleanHex.substring(0, 2), 16) || 0;
  const g = parseInt(cleanHex.substring(2, 4), 16) || 0;
  const b = parseInt(cleanHex.substring(4, 6), 16) || 0;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Color Picker Input Component with Swatch, Text and Native Picker
function ColorInput({ label, value, onChange, placeholder = "rgba(0, 0, 0, 1)" }) {
  const isTransparent = !value || value.includes(", 0)") || value.toLowerCase() === "transparent";
  const hexVal = rgbaToHex(value);

  return (
    <div className="flex flex-col">
      <label className="text-[11px] font-semibold text-slate-700 mb-1">{label}</label>
      <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-2 py-1.5 bg-white hover:border-slate-300 transition-colors shadow-2xs">
        {/* Color Swatch / Button */}
        <div
          className="w-6 h-6 rounded border border-slate-300 relative shrink-0 overflow-hidden cursor-pointer shadow-inner"
          style={{
            backgroundColor: isTransparent ? "transparent" : (value || "transparent"),
            backgroundImage: isTransparent
              ? "repeating-conic-gradient(#cbd5e1 0% 25%, #ffffff 0% 50%) 50% / 8px 8px"
              : "none"
          }}
          title="Click to choose color"
        >
          <input
            type="color"
            value={hexVal}
            onChange={(e) => onChange(hexToRgba(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
        </div>

        {/* Text Input */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="text-xs text-slate-800 flex-1 outline-none font-mono min-w-0 bg-transparent"
        />

        {/* Palette Icon / Picker trigger */}
        <label className="text-slate-400 hover:text-slate-700 cursor-pointer p-0.5 relative shrink-0 transition-colors" title="Select color">
          <Palette size={14} />
          <input
            type="color"
            value={hexVal}
            onChange={(e) => onChange(hexToRgba(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
        </label>
      </div>
    </div>
  );
}

export default function CustomizationForm({ initialData = {}, onSave, onChange }) {
  const [formData, setFormData] = useState({
    typography: {
      fontFamily: initialData.typography?.fontFamily || "Inter (Sans)",
      headingSize: initialData.typography?.headingSize || "24",
      subheadingSize: initialData.typography?.subheadingSize || "16",
      paragraphSize: initialData.typography?.paragraphSize || "15"
    },
    body: {
      bgColor: initialData.body?.bgColor || "rgba(255, 247, 251, 1)",
      textColor: initialData.body?.textColor || "rgba(53, 36, 61, 1)",
      sectionSpacing: initialData.body?.sectionSpacing || "50",
      themeColor: initialData.body?.themeColor || "rgba(196, 122, 184, 1)",
      bgImage: initialData.body?.bgImage || null
    },
    navigation: {
      bgColor: initialData.navigation?.bgColor ?? "",
      textColor: initialData.navigation?.textColor || "rgba(0, 0, 0, 1)",
      alignment: initialData.navigation?.alignment || "Center",
      fontSize: initialData.navigation?.fontSize || "14"
    },
    banner: {
      hashtag: initialData.banner?.hashtag || "",
      editionText: initialData.banner?.editionText || "",
      editionImage: initialData.banner?.editionImage || null
    },
    heading: {
      fontFamily: initialData.heading?.fontFamily || "Inter (Sans)",
      color: initialData.heading?.color || "rgba(0, 0, 0, 1)",
      capitalization: initialData.heading?.capitalization || "Initial",
      fontWeight: initialData.heading?.fontWeight || "700",
      layoutStyle: initialData.heading?.layoutStyle || "Style 1"
    }
  });

  const [savedSuccess, setSavedSuccess] = useState(false);
  const bgFileInputRef = useRef(null);
  const bannerFileInputRef = useRef(null);

  const FONT_OPTIONS = [
    "Inter (Sans)",
    "Roboto",
    "Open Sans",
    "Lato",
    "Montserrat",
    "Poppins",
    "Plus Jakarta Sans",
    "Outfit",
    "Space Grotesk",
    "Playfair Display"
  ];

  const HEADING_SIZES = ["16", "18", "20", "22", "24", "28", "32", "36", "40", "48"];
  const SUBHEADING_SIZES = ["12", "14", "15", "16", "18", "20", "22", "24"];
  const PARAGRAPH_SIZES = ["10", "12", "13", "14", "15", "16", "18"];
  const SECTION_SPACINGS = ["0", "10", "20", "30", "40", "50", "60", "80", "100"];
  const NAV_FONT_SIZES = ["10", "11", "12", "13", "14", "15", "16", "18", "20"];
  const HEADING_LAYOUTS = ["Style 1", "Style 2", "Style 3"];

  // Helper: update field and fire real-time onChange
  const handleUpdate = (section, key, val) => {
    setFormData((prev) => {
      const updated = {
        ...prev,
        [section]: {
          ...prev[section],
          [key]: val
        }
      };
      // Fire real-time onChange immediately
      if (onChange) onChange(updated);
      return updated;
    });
  };

  const handleFileUpload = (e, section, key) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (loadEvt) => {
      handleUpdate(section, key, loadEvt.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    }
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
    }, 2500);
  };

  return (
    <div className="flex flex-col gap-6 text-slate-800 pb-6">
      {/* 1. Website Typography */}
      <div className="border-b border-slate-200 pb-5">
        <h3 className="text-sm font-bold text-slate-900 mb-0.5">Website Typography</h3>
        <p className="text-[11px] italic text-slate-500 mb-3.5">
          Define your website's look with consistent typography
        </p>

        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Font Family */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Font Family</label>
            <div className="relative">
              <select
                value={formData.typography.fontFamily}
                onChange={(e) => handleUpdate("typography", "fontFamily", e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-blue-500 pr-7 shadow-2xs cursor-pointer"
              >
                {FONT_OPTIONS.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Heading Font Size */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Heading Font Size</label>
            <div className="relative">
              <select
                value={formData.typography.headingSize}
                onChange={(e) => handleUpdate("typography", "headingSize", e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-blue-500 pr-7 shadow-2xs cursor-pointer"
              >
                {HEADING_SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Subheading Font Size */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Subheading Font Size</label>
            <div className="relative">
              <select
                value={formData.typography.subheadingSize}
                onChange={(e) => handleUpdate("typography", "subheadingSize", e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-blue-500 pr-7 shadow-2xs cursor-pointer"
              >
                {SUBHEADING_SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Paragraph Font Size */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Paragraph Font Size</label>
            <div className="relative">
              <select
                value={formData.typography.paragraphSize}
                onChange={(e) => handleUpdate("typography", "paragraphSize", e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-blue-500 pr-7 shadow-2xs cursor-pointer"
              >
                {PARAGRAPH_SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Body Appearance */}
      <div className="border-b border-slate-200 pb-5">
        <h3 className="text-sm font-bold text-slate-900 mb-0.5">Body Appearance</h3>
        <p className="text-[11px] italic text-slate-500 mb-3.5">
          Set the tone and appearance for your website's background
        </p>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <ColorInput
            label="Body Background Color"
            value={formData.body.bgColor}
            onChange={(val) => handleUpdate("body", "bgColor", val)}
            placeholder="rgba(255, 255, 255, 1)"
          />
          <ColorInput
            label="Body Text Color"
            value={formData.body.textColor}
            onChange={(val) => handleUpdate("body", "textColor", val)}
            placeholder="rgba(0, 0, 0, 1)"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Spacing between Sections */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Spacing between Sections</label>
            <div className="relative">
              <select
                value={formData.body.sectionSpacing}
                onChange={(e) => handleUpdate("body", "sectionSpacing", e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-blue-500 pr-7 shadow-2xs cursor-pointer"
              >
                {SECTION_SPACINGS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <ColorInput
            label="Default Theme Color"
            value={formData.body.themeColor}
            onChange={(val) => handleUpdate("body", "themeColor", val)}
            placeholder="rgba(39, 134, 178, 1)"
          />
        </div>

        {/* Body Background Image Upload */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-700 mb-1.5">Body Background Image</label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => bgFileInputRef.current?.click()}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs flex items-center gap-1.5 bg-white"
            >
              <Upload size={13} className="text-slate-500" />
              <span>+ UPLOAD IMAGE</span>
            </button>
            <input
              ref={bgFileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload(e, "body", "bgImage")}
            />
            {formData.body.bgImage && (
              <div className="flex items-center gap-1.5 pl-1">
                <img
                  src={formData.body.bgImage}
                  alt="Background"
                  className="w-7 h-7 rounded object-cover border border-slate-300 shadow-2xs"
                />
                <button
                  type="button"
                  onClick={() => handleUpdate("body", "bgImage", null)}
                  className="text-red-500 hover:text-red-700 p-1"
                  title="Remove image"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Navigation Bar Customization */}
      <div className="border-b border-slate-200 pb-5">
        <h3 className="text-sm font-bold text-slate-900 mb-0.5">Navigation Bar Customization</h3>
        <p className="text-[11px] italic text-slate-500 mb-3.5">
          Customize the colors and style of your navigation menu
        </p>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <ColorInput
            label="Navigation Background Color"
            value={formData.navigation.bgColor}
            onChange={(val) => handleUpdate("navigation", "bgColor", val)}
            placeholder="rgba(255, 255, 255, 0)"
          />
          <ColorInput
            label="Navigation Text Color"
            value={formData.navigation.textColor}
            onChange={(val) => handleUpdate("navigation", "textColor", val)}
            placeholder="rgba(0, 0, 0, 1)"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Navigation Alignment */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Navigation Alignment</label>
            <div className="relative">
              <select
                value={formData.navigation.alignment}
                onChange={(e) => handleUpdate("navigation", "alignment", e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-blue-500 pr-7 shadow-2xs cursor-pointer"
              >
                {["Left", "Center", "Right"].map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Navigation Font Size */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Navigation Font Size</label>
            <div className="relative">
              <select
                value={formData.navigation.fontSize}
                onChange={(e) => handleUpdate("navigation", "fontSize", e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-blue-500 pr-7 shadow-2xs cursor-pointer"
              >
                {NAV_FONT_SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* 4. Banner Customization */}
      <div className="border-b border-slate-200 pb-5">
        <h3 className="text-sm font-bold text-slate-900 mb-0.5">Banner Customization</h3>
        <p className="text-[11px] italic text-slate-500 mb-3.5">
          Elevate your event's visibility by customizing your banner.
        </p>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Banner Hashtag</label>
            <input
              type="text"
              value={formData.banner.hashtag}
              onChange={(e) => handleUpdate("banner", "hashtag", e.target.value)}
              placeholder="Enter Banner Hashtag"
              className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 outline-none focus:border-blue-500 shadow-2xs"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Edition Text</label>
            <input
              type="text"
              value={formData.banner.editionText}
              onChange={(e) => handleUpdate("banner", "editionText", e.target.value)}
              placeholder="Enter Edition Text"
              className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 outline-none focus:border-blue-500 shadow-2xs"
            />
          </div>
        </div>

        {/* Edition Image */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-700 mb-1.5">Edition Image</label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => bannerFileInputRef.current?.click()}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs flex items-center gap-1.5 bg-white"
            >
              <Upload size={13} className="text-slate-500" />
              <span>+ UPLOAD IMAGE</span>
            </button>
            <input
              ref={bannerFileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload(e, "banner", "editionImage")}
            />
            {formData.banner.editionImage && (
              <div className="flex items-center gap-1.5 pl-1">
                <img
                  src={formData.banner.editionImage}
                  alt="Edition"
                  className="w-7 h-7 rounded object-cover border border-slate-300 shadow-2xs"
                />
                <button
                  type="button"
                  onClick={() => handleUpdate("banner", "editionImage", null)}
                  className="text-red-500 hover:text-red-700 p-1"
                  title="Remove image"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 5. Heading Style */}
      <div className="pb-2">
        <h3 className="text-sm font-bold text-slate-900 mb-0.5">Heading Style</h3>
        <p className="text-[11px] italic text-slate-500 mb-3.5">
          Fine-tune your headings for maximum visual impact
        </p>

        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Heading Font Family */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Heading Font Family</label>
            <div className="relative">
              <select
                value={formData.heading.fontFamily}
                onChange={(e) => handleUpdate("heading", "fontFamily", e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-blue-500 pr-7 shadow-2xs cursor-pointer"
              >
                {FONT_OPTIONS.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <ColorInput
            label="Heading Color"
            value={formData.heading.color}
            onChange={(val) => handleUpdate("heading", "color", val)}
            placeholder="rgba(0, 0, 0, 1)"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Heading Capitalization</label>
            <div className="relative">
              <select
                value={formData.heading.capitalization}
                onChange={(e) => handleUpdate("heading", "capitalization", e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-blue-500 pr-7 shadow-2xs cursor-pointer"
              >
                {["Initial", "Uppercase", "Lowercase", "Capitalize"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Heading Font Weight</label>
            <div className="relative">
              <select
                value={formData.heading.fontWeight}
                onChange={(e) => handleUpdate("heading", "fontWeight", e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-blue-500 pr-7 shadow-2xs cursor-pointer"
              >
                {["400", "500", "600", "700", "800", "900"].map((w) => (
                  <option key={w} value={w}>{w}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Section Heading Layout */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Section Heading Layout</label>
            <div className="relative">
              <select
                value={formData.heading.layoutStyle}
                onChange={(e) => handleUpdate("heading", "layoutStyle", e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 appearance-none focus:outline-none focus:border-blue-500 pr-7 shadow-2xs cursor-pointer"
              >
                {HEADING_LAYOUTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-2.5 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Current Heading Layout Preview */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-700 mb-1">Live Preview</label>
            <div className="h-[42px] border border-slate-200 rounded-lg bg-white flex flex-col items-center justify-center px-2 py-1 shadow-2xs overflow-hidden">
              {formData.heading.layoutStyle === "Style 1" && (
                <div className="flex flex-col items-center">
                  <span
                    className="text-[11px] font-bold text-center tracking-wider truncate"
                    style={{
                      fontFamily: formData.heading.fontFamily.replace(/\s*\(Sans\)|\s*\(Serif\)/gi, ""),
                      color: formData.body.themeColor || "#0088CC",
                      fontWeight: formData.heading.fontWeight || "700",
                      textTransform: formData.heading.capitalization === "Initial" ? "none" : formData.heading.capitalization.toLowerCase()
                    }}
                  >
                    WHO SHOULD ATTEND
                  </span>
                  <div className="w-6 h-0.5 bg-emerald-500 rounded-full mt-0.5" />
                </div>
              )}
              {formData.heading.layoutStyle === "Style 2" && (
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-3.5 bg-blue-600 rounded-full" />
                  <span
                    className="text-[11px] font-bold tracking-wider truncate"
                    style={{
                      fontFamily: formData.heading.fontFamily.replace(/\s*\(Sans\)|\s*\(Serif\)/gi, ""),
                      color: formData.heading.color || "#000000",
                      fontWeight: formData.heading.fontWeight || "700"
                    }}
                  >
                    WHO SHOULD ATTEND
                  </span>
                </div>
              )}
              {formData.heading.layoutStyle === "Style 3" && (
                <div className="flex flex-col items-center">
                  <span className="text-[8px] uppercase tracking-wider px-1.5 py-0.2 rounded bg-blue-50 text-blue-600 font-bold leading-none mb-0.5">
                    OVERVIEW
                  </span>
                  <span
                    className="text-[10px] font-bold truncate leading-none"
                    style={{
                      fontFamily: formData.heading.fontFamily.replace(/\s*\(Sans\)|\s*\(Serif\)/gi, ""),
                      color: formData.heading.color || "#000000",
                      fontWeight: formData.heading.fontWeight || "700"
                    }}
                  >
                    WHO SHOULD ATTEND
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Save Changes Button Bar */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        <div>
          {savedSuccess && (
            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 animate-fade-in">
              <Check size={14} /> Changes saved!
            </span>
          )}
          {!savedSuccess && (
            <span className="text-[10px] text-slate-400">Changes apply in real-time</span>
          )}
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 active:scale-95 text-white font-semibold text-xs transition-all shadow-sm flex items-center gap-2 cursor-pointer"
        >
          <Check size={14} />
          <span>Save Changes</span>
        </button>
      </div>
    </div>
  );
}
