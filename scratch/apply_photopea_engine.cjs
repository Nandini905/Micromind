const fs = require('fs');
const path = require('path');

const appPath = path.resolve(__dirname, '../src/App.jsx');
let code = fs.readFileSync(appPath, 'utf8');

// 1. Add renaming state to EditorScreen
const targetState = `  const [selectedLayerId, setSelectedLayerId] = useState(null);
  const [etcioDrawerOpen, setEtcioDrawerOpen] = useState(false);`;

const replacementState = `  const [selectedLayerId, setSelectedLayerId] = useState(null);
  const [renamingLayerId, setRenamingLayerId] = useState(null);
  const [renamingLayerName, setRenamingLayerName] = useState("");
  const [etcioDrawerOpen, setEtcioDrawerOpen] = useState(false);`;

if (!code.includes(replacementState)) {
  if (!code.includes(targetState)) {
    throw new Error("Could not find targetState for renaming state in EditorScreen");
  }
  code = code.replace(targetState, replacementState);
}

// 2. Update onSelectLayer in EditorScreen
const targetSelect = `                    selectedLayerId={selectedLayerId}
                    onSelectLayer={setSelectedLayerId}
                    onUpdateField={(field, value) => {`;

const replacementSelect = `                    selectedLayerId={selectedLayerId}
                    onSelectLayer={(id) => {
                      setSelectedLayerId(id);
                      if (id) {
                        setRightTab("layers");
                        setActiveSlideIdx(idx);
                      }
                    }}
                    onUpdateField={(field, value) => {`;

if (!code.includes(replacementSelect)) {
  if (!code.includes(targetSelect)) {
    throw new Error("Could not find targetSelect in EditorScreen");
  }
  code = code.replace(targetSelect, replacementSelect);
}

// 3. Update SlideCanvasRenderer psd-layer-slide rendering
const targetCanvasStart = `{/* 18. PHOTOSHOP PSD LAYER-BY-LAYER CANVAS (PHOTOPEA ENGINE) - Edge-to-Edge Banner */}`;
const targetCanvasEnd = `            {/* Divider between sections */}`;

// Let's verify exact snippet for canvas rendering
const canvasStartIdx = code.indexOf(targetCanvasStart);
if (canvasStartIdx === -1) {
  throw new Error("Could not find targetCanvasStart in App.jsx");
}

const canvasBlockOld = `            {/* 18. PHOTOSHOP PSD LAYER-BY-LAYER CANVAS (PHOTOPEA ENGINE) - Edge-to-Edge Banner */}
            {slide.type === "psd-layer-slide" && (
              <div
                className="relative overflow-hidden w-full select-none"
                style={{
                  width: "100%",
                  aspectRatio: \`\${slide.psdData?.width || 1350} / \${slide.psdData?.height || 600}\`,
                  background: slide.psdData?.compositeUrl ? \`url(\${slide.psdData.compositeUrl}) no-repeat center/cover\` : (currentBg || "#FFFFFF"),
                  position: "relative",
                }}
              >
                {/* Render layers in ascending zIndex order */}
                {(slide.psdData?.layers || [])
                  .filter((layer) => !layer.hidden)
                  .map((layer) => {
                    const isSelected = selectedLayerId === layer.id;

                    return (
                      <div
                        key={layer.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectLayer) onSelectLayer(layer.id);
                        }}
                        className={\`absolute transition-all cursor-pointer \${
                          isSelected
                            ? "ring-2 ring-blue-500 ring-offset-2 ring-offset-black/50"
                            : isEditable
                            ? "hover:ring-1 hover:ring-blue-300"
                            : ""
                        }\`}
                        style={{
                          top: \`\${layer.topPct}%\`,
                          left: \`\${layer.leftPct}%\`,
                          width: \`\${layer.widthPct}%\`,
                          height: \`\${layer.heightPct}%\`,
                          zIndex: layer.zIndex || 10,
                          opacity: layer.opacity !== undefined ? layer.opacity : 1,
                          background: layer.customBg || (layer.isButton ? (layer.buttonBg || "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)") : "transparent"),
                          borderRadius: layer.isButton ? "12px" : "0px",
                          display: layer.isButton ? "flex" : "block",
                          alignItems: layer.isButton ? "center" : "initial",
                          justifyContent: layer.isButton ? "center" : "initial",
                          boxShadow: layer.isButton ? "0 10px 25px rgba(237, 25, 63, 0.35)" : "none"
                        }}
                      >
                        {layer.type === "text" ? (
                          <EditableText
                            value={layer.text}
                            onSave={(newText) => {
                              const updatedLayers = (slide.psdData?.layers || []).map((l) =>
                                l.id === layer.id ? { ...l, text: newText } : l
                              );
                              updateField("psdData", { ...slide.psdData, layers: updatedLayers });
                            }}
                            isEditable={isEditable && !layer.locked}
                            className="w-full h-full block font-bold leading-tight"
                            style={{
                              color: layer.color || "#FFFFFF",
                              fontFamily: layer.fontFamily || "Plus Jakarta Sans, sans-serif",
                              fontSize: \`clamp(11px, \${layer.fontSize || 18}px, 96px)\`,
                              textAlign: layer.isButton ? "center" : "left"
                            }}
                          />
                        ) : layer.imageDataUrl ? (
                          <img
                            src={layer.imageDataUrl}
                            alt={layer.name}
                            className="w-full h-full object-contain pointer-events-none"
                          />
                        ) : null}
                      </div>
                    );
                  })}
              </div>
            )}`;

const canvasBlockNew = `            {/* 18. PHOTOSHOP PSD LAYER-BY-LAYER CANVAS (PHOTOPEA ENGINE) - Edge-to-Edge Banner */}
            {slide.type === "psd-layer-slide" && (
              <div
                ref={psdCanvasRef}
                className="relative overflow-hidden w-full select-none group/canvas"
                style={{
                  width: "100%",
                  aspectRatio: \`\${slide.psdData?.width || 1350} / \${slide.psdData?.height || 600}\`,
                  background: slide.psdData?.compositeUrl ? \`url(\${slide.psdData.compositeUrl}) no-repeat center/cover\` : (currentBg || "#FFFFFF"),
                  position: "relative",
                }}
                onClick={(e) => {
                  // Clicking outside layers deselects
                  if (e.target === e.currentTarget && onSelectLayer) {
                    onSelectLayer(null);
                  }
                }}
              >
                {/* Render layers in ascending zIndex order */}
                {(slide.psdData?.layers || [])
                  .filter((layer) => !layer.hidden)
                  .map((layer) => {
                    const isSelected = selectedLayerId === layer.id;

                    return (
                      <div
                        key={layer.id}
                        onMouseDown={(e) => {
                          e.stopPropagation();
                          handlePsdLayerMouseDown(e, layer);
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectLayer) onSelectLayer(layer.id);
                        }}
                        className={\`absolute \${
                          isSelected
                            ? "ring-2 ring-blue-500 shadow-2xl cursor-move z-50"
                            : isEditable && !layer.locked
                            ? "hover:ring-1 hover:ring-blue-400 hover:ring-dashed cursor-pointer"
                            : ""
                        }\`}
                        style={{
                          top: \`\${layer.topPct}%\`,
                          left: \`\${layer.leftPct}%\`,
                          width: \`\${layer.widthPct}%\`,
                          height: \`\${layer.heightPct}%\`,
                          zIndex: isSelected ? 999 : (layer.zIndex || 10),
                          opacity: layer.opacity !== undefined ? layer.opacity : 1,
                          background: layer.customBg || (layer.isButton ? (layer.buttonBg || "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)") : "transparent"),
                          borderRadius: layer.borderRadius || (layer.isButton ? "12px" : "0px"),
                          display: layer.isButton ? "flex" : "block",
                          alignItems: layer.isButton ? "center" : "initial",
                          justifyContent: layer.isButton ? "center" : "initial",
                          boxShadow: layer.boxShadow || (layer.isButton ? "0 10px 25px rgba(237, 25, 63, 0.35)" : "none"),
                          transform: layer.rotation ? \`rotate(\${layer.rotation}deg)\` : "none"
                        }}
                      >
                        {/* Photopea Selection Frame & Transform Handles */}
                        {isSelected && (
                          <>
                            {/* Top Coordinate & Layer Badge */}
                            <div className="absolute -top-7 left-0 bg-blue-600 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded shadow-lg flex items-center gap-1.5 pointer-events-none whitespace-nowrap z-50">
                              <Move size={10} />
                              <span className="max-w-[120px] truncate">{layer.name}</span>
                              <span className="opacity-75">({Math.round(layer.leftPct)}%, {Math.round(layer.topPct)}%)</span>
                            </div>

                            {/* 4 Corner Anchor Handles (Photopea Style) */}
                            <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-600 rounded-xs shadow-md pointer-events-none" />
                            <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-600 rounded-xs shadow-md pointer-events-none" />
                            <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-600 rounded-xs shadow-md pointer-events-none" />
                            <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-600 rounded-xs shadow-md pointer-events-none" />
                          </>
                        )}

                        {layer.type === "text" ? (
                          <EditableText
                            value={layer.text}
                            onSave={(newText) => {
                              const updatedLayers = (slide.psdData?.layers || []).map((l) =>
                                l.id === layer.id ? { ...l, text: newText } : l
                              );
                              updateField("psdData", { ...slide.psdData, layers: updatedLayers });
                            }}
                            isEditable={isEditable && !layer.locked}
                            className="w-full h-full block font-bold leading-tight"
                            style={{
                              color: layer.color || "#FFFFFF",
                              fontFamily: layer.fontFamily || "Plus Jakarta Sans, sans-serif",
                              fontSize: \`clamp(11px, \${layer.fontSize || 18}px, 96px)\`,
                              fontWeight: layer.fontWeight || 700,
                              textAlign: layer.textAlign || (layer.isButton ? "center" : "left"),
                              letterSpacing: layer.letterSpacing ? \`\${layer.letterSpacing}px\` : "normal",
                              lineHeight: layer.lineHeight || "120%"
                            }}
                          />
                        ) : layer.imageDataUrl ? (
                          <img
                            src={layer.imageDataUrl}
                            alt={layer.name}
                            className="w-full h-full pointer-events-none"
                            style={{
                              objectFit: layer.objectFit || "contain"
                            }}
                          />
                        ) : (
                          <div className="w-full h-full" />
                        )}
                      </div>
                    );
                  })}
              </div>
            )}`;

if (!code.includes(canvasBlockOld)) {
  throw new Error("Could not find canvasBlockOld in App.jsx");
}
code = code.replace(canvasBlockOld, canvasBlockNew);

// 4. Update right sidebar "layers" tab with comprehensive Photopea Inspector Suite
const targetSidebarStart = `{rightTab === "layers" && (`;
const targetSidebarEnd = `{rightTab === "design" && (`;

const sidebarStartIdx = code.indexOf(targetSidebarStart);
const sidebarEndIdx = code.indexOf(targetSidebarEnd);

if (sidebarStartIdx === -1 || sidebarEndIdx === -1) {
  throw new Error("Could not locate sidebar layers tab boundaries");
}

const newSidebarContent = `{rightTab === "layers" && (
              <div className="flex flex-col gap-4">
                {/* Header with Title & Quick Layer Count */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Layers size={14} className="text-[#C59B27]" /> Layers Stack (Photopea)
                  </span>
                  <Chip tone="accent">
                    {activeSlide?.type === "psd-layer-slide"
                      ? \`\${(activeSlide.psdData?.layers || []).length} Layers\`
                      : "Component Layers"}
                  </Chip>
                </div>

                {activeSlide?.type === "psd-layer-slide" ? (
                  <>
                    <p className="text-xs text-slate-500">
                      Layer hierarchy extracted from Photoshop. Select, drag on canvas, nudge, reorder, or double-click to rename.
                    </p>

                    {/* Quick Add Layer Bar */}
                    <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
                      <button
                        onClick={() => {
                          const newTextLayer = {
                            id: \`custom-text-\${Date.now()}\`,
                            name: "New Text Layer",
                            type: "text",
                            text: "Custom Text Headline",
                            fontSize: 28,
                            fontWeight: 700,
                            fontFamily: "Plus Jakarta Sans, sans-serif",
                            textAlign: "left",
                            color: "#FFFFFF",
                            topPct: 35,
                            leftPct: 20,
                            widthPct: 60,
                            heightPct: 15,
                            opacity: 1,
                            hidden: false,
                            locked: false,
                            zIndex: ((activeSlide.psdData?.layers || []).length + 1) * 10
                          };
                          const updated = [...(activeSlide.psdData?.layers || []), newTextLayer];
                          updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                          setSelectedLayerId(newTextLayer.id);
                        }}
                        className="py-1.5 px-2 rounded-lg bg-white shadow-xs border border-slate-200 text-[11px] font-bold text-blue-600 hover:bg-blue-50 transition-all flex items-center justify-center gap-1"
                        title="Add editable text layer"
                      >
                        <TypeIcon size={12} /> + Text
                      </button>

                      <button
                        onClick={() => {
                          const newButtonLayer = {
                            id: \`custom-btn-\${Date.now()}\`,
                            name: "CTA Button Layer",
                            type: "text",
                            isButton: true,
                            text: "REGISTER NOW",
                            fontSize: 14,
                            fontWeight: 700,
                            fontFamily: "Plus Jakarta Sans, sans-serif",
                            textAlign: "center",
                            color: "#FFFFFF",
                            buttonBg: "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)",
                            borderRadius: "10px",
                            boxShadow: "0 10px 25px rgba(237, 25, 63, 0.35)",
                            topPct: 70,
                            leftPct: 20,
                            widthPct: 25,
                            heightPct: 12,
                            opacity: 1,
                            hidden: false,
                            locked: false,
                            zIndex: ((activeSlide.psdData?.layers || []).length + 1) * 10
                          };
                          const updated = [...(activeSlide.psdData?.layers || []), newButtonLayer];
                          updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                          setSelectedLayerId(newButtonLayer.id);
                        }}
                        className="py-1.5 px-2 rounded-lg bg-white shadow-xs border border-slate-200 text-[11px] font-bold text-red-600 hover:bg-red-50 transition-all flex items-center justify-center gap-1"
                        title="Add button / shape layer"
                      >
                        <Square size={12} /> + Button
                      </button>

                      <button
                        onClick={() => {
                          const imgUrl = window.prompt("Enter Image URL for new layer:", "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80");
                          if (!imgUrl) return;
                          const newImgLayer = {
                            id: \`custom-img-\${Date.now()}\`,
                            name: "Image Layer",
                            type: "image",
                            imageDataUrl: imgUrl,
                            objectFit: "contain",
                            topPct: 20,
                            leftPct: 60,
                            widthPct: 35,
                            heightPct: 55,
                            opacity: 1,
                            hidden: false,
                            locked: false,
                            zIndex: ((activeSlide.psdData?.layers || []).length + 1) * 10
                          };
                          const updated = [...(activeSlide.psdData?.layers || []), newImgLayer];
                          updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                          setSelectedLayerId(newImgLayer.id);
                        }}
                        className="py-1.5 px-2 rounded-lg bg-white shadow-xs border border-slate-200 text-[11px] font-bold text-emerald-600 hover:bg-emerald-50 transition-all flex items-center justify-center gap-1"
                        title="Add raster image layer"
                      >
                        <ImageIcon size={12} /> + Image
                      </button>
                    </div>

                    {/* Layers Stack List (descending zIndex order - Photopea Hierarchy) */}
                    <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1 border border-slate-200 rounded-xl p-1.5 bg-slate-50/60">
                      {(activeSlide.psdData?.layers || [])
                        .slice()
                        .sort((a, b) => (b.zIndex || 0) - (a.zIndex || 0))
                        .map((layer) => {
                          const isSelected = selectedLayerId === layer.id;
                          const isRenaming = renamingLayerId === layer.id;

                          return (
                            <div
                              key={layer.id}
                              onClick={() => setSelectedLayerId(layer.id)}
                              className={\`p-2 rounded-lg border transition-all flex items-center justify-between text-xs cursor-pointer group \${
                                isSelected
                                  ? "bg-blue-50 border-blue-500 shadow-sm ring-1 ring-blue-400"
                                  : layer.hidden
                                  ? "bg-slate-100/70 border-slate-200 opacity-60"
                                  : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs"
                              }\`}
                            >
                              <div className="flex items-center gap-1.5 min-w-0 flex-1">
                                {/* Eye visibility toggle */}
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const updated = (activeSlide.psdData?.layers || []).map((l) =>
                                      l.id === layer.id ? { ...l, hidden: !l.hidden } : l
                                    );
                                    updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                                  }}
                                  className={\`p-1 rounded hover:bg-slate-200 \${layer.hidden ? "text-slate-400" : "text-slate-700"}\`}
                                  title={layer.hidden ? "Show Layer (Unhide)" : "Hide Layer"}
                                >
                                  {layer.hidden ? <EyeOff size={13} /> : <Eye size={13} />}
                                </button>

                                {/* Lock toggle */}
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const updated = (activeSlide.psdData?.layers || []).map((l) =>
                                      l.id === layer.id ? { ...l, locked: !l.locked } : l
                                    );
                                    updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                                  }}
                                  className={\`p-1 rounded hover:bg-slate-200 \${layer.locked ? "text-amber-600 font-bold" : "text-slate-300 hover:text-slate-500"}\`}
                                  title={layer.locked ? "Unlock Layer" : "Lock Layer"}
                                >
                                  {layer.locked ? <Lock size={12} /> : <Unlock size={12} />}
                                </button>

                                {/* Layer Type Icon */}
                                {layer.type === "text" ? (
                                  <TypeIcon size={13} className="text-blue-600 shrink-0" />
                                ) : layer.isButton ? (
                                  <Square size={13} className="text-red-600 shrink-0" />
                                ) : layer.type === "group" ? (
                                  <Layers size={13} className="text-amber-600 shrink-0" />
                                ) : (
                                  <ImageIcon size={13} className="text-emerald-600 shrink-0" />
                                )}

                                {/* Layer Name (Double click to rename) */}
                                {isRenaming ? (
                                  <input
                                    type="text"
                                    autoFocus
                                    value={renamingLayerName}
                                    onClick={(e) => e.stopPropagation()}
                                    onChange={(e) => setRenamingLayerName(e.target.value)}
                                    onBlur={() => {
                                      if (renamingLayerName.trim()) {
                                        const updated = (activeSlide.psdData?.layers || []).map((l) =>
                                          l.id === layer.id ? { ...l, name: renamingLayerName.trim() } : l
                                        );
                                        updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                                      }
                                      setRenamingLayerId(null);
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        if (renamingLayerName.trim()) {
                                          const updated = (activeSlide.psdData?.layers || []).map((l) =>
                                            l.id === layer.id ? { ...l, name: renamingLayerName.trim() } : l
                                          );
                                          updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                                        }
                                        setRenamingLayerId(null);
                                      } else if (e.key === "Escape") {
                                        setRenamingLayerId(null);
                                      }
                                    }}
                                    className="px-1.5 py-0.5 text-xs rounded border border-blue-500 bg-white font-semibold text-slate-900 w-full outline-none ring-1 ring-blue-400"
                                  />
                                ) : (
                                  <span
                                    onDoubleClick={(e) => {
                                      e.stopPropagation();
                                      setRenamingLayerId(layer.id);
                                      setRenamingLayerName(layer.name);
                                    }}
                                    className="font-semibold text-slate-800 truncate select-none hover:underline"
                                    title="Double-click to rename"
                                  >
                                    {layer.name}
                                  </span>
                                )}
                              </div>

                              {/* Z-order controls, duplicate, delete */}
                              <div className="flex items-center gap-0.5 shrink-0 ml-1">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const updated = (activeSlide.psdData?.layers || []).map((l) =>
                                      l.id === layer.id ? { ...l, zIndex: (l.zIndex || 10) + 5 } : l
                                    );
                                    updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                                  }}
                                  className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded"
                                  title="Bring Forward (Up)"
                                >
                                  <ChevronUp size={12} />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const updated = (activeSlide.psdData?.layers || []).map((l) =>
                                      l.id === layer.id ? { ...l, zIndex: Math.max(1, (l.zIndex || 10) - 5) } : l
                                    );
                                    updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                                  }}
                                  className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded"
                                  title="Send Backward (Down)"
                                >
                                  <ChevronDown size={12} />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const clone = {
                                      ...layer,
                                      id: \`layer-\${Date.now()}-\${Math.random().toString(36).substr(2, 4)}\`,
                                      name: \`\${layer.name} (Copy)\`,
                                      leftPct: Math.min(90, (layer.leftPct || 0) + 3),
                                      topPct: Math.min(90, (layer.topPct || 0) + 3),
                                      zIndex: (layer.zIndex || 10) + 1
                                    };
                                    const updated = [...(activeSlide.psdData?.layers || []), clone];
                                    updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                                    setSelectedLayerId(clone.id);
                                  }}
                                  className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-100 rounded"
                                  title="Duplicate Layer"
                                >
                                  <Copy size={11} />
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const updated = (activeSlide.psdData?.layers || []).filter((l) => l.id !== layer.id);
                                    updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                                    if (selectedLayerId === layer.id) setSelectedLayerId(null);
                                  }}
                                  className="p-1 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded"
                                  title="Delete Layer"
                                >
                                  <Trash2 size={11} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                    </div>

                    {/* Selected Layer Comprehensive Photopea Inspector */}
                    {(() => {
                      const selectedLayer = (activeSlide.psdData?.layers || []).find((l) => l.id === selectedLayerId);
                      if (!selectedLayer) {
                        return (
                          <div className="p-4 rounded-xl border border-dashed border-slate-300 text-center bg-slate-50 text-xs text-slate-500 space-y-1">
                            <p className="font-semibold text-slate-700">No Layer Selected</p>
                            <p>Click any layer on the canvas or from the stack above to modify coordinates, typography, and styling.</p>
                          </div>
                        );
                      }

                      // Update helper for current selected layer
                      const updateSelectedLayer = (fieldUpdates) => {
                        const updated = (activeSlide.psdData?.layers || []).map((l) =>
                          l.id === selectedLayer.id ? { ...l, ...fieldUpdates } : l
                        );
                        updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                      };

                      // Nudge helper
                      const nudgeLayer = (dx, dy) => {
                        const newLeft = Math.round(Math.max(-20, Math.min(100, (selectedLayer.leftPct || 0) + dx)) * 10) / 10;
                        const newTop = Math.round(Math.max(-20, Math.min(100, (selectedLayer.topPct || 0) + dy)) * 10) / 10;
                        updateSelectedLayer({ leftPct: newLeft, topPct: newTop });
                      };

                      return (
                        <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/40 space-y-4 animate-fadeIn">
                          {/* 1. Header with Layer Name & Quick Actions */}
                          <div className="flex items-center justify-between pb-2 border-b border-blue-100">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-bold text-blue-950 uppercase tracking-wide">Selected Layer</span>
                              <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded border border-blue-200">
                                {selectedLayer.isButton ? "Button" : selectedLayer.type}
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => {
                                  const maxZ = Math.max(...(activeSlide.psdData?.layers || []).map((l) => l.zIndex || 0), 10);
                                  updateSelectedLayer({ zIndex: maxZ + 10 });
                                }}
                                className="px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-bold text-slate-700 hover:bg-slate-100"
                                title="Bring to Front"
                              >
                                Front
                              </button>
                              <button
                                onClick={() => updateSelectedLayer({ zIndex: 1 })}
                                className="px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-bold text-slate-700 hover:bg-slate-100"
                                title="Send to Back"
                              >
                                Back
                              </button>
                              <button
                                onClick={() => {
                                  const updated = (activeSlide.psdData?.layers || []).filter((l) => l.id !== selectedLayer.id);
                                  updateActiveSlideField("psdData", { ...activeSlide.psdData, layers: updated });
                                  setSelectedLayerId(null);
                                }}
                                className="p-1 bg-white border border-red-200 text-red-600 hover:bg-red-50 rounded"
                                title="Delete Selected Layer"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>

                          {/* 2. Layer Name Input */}
                          <div>
                            <label className="text-[10px] font-bold text-slate-600 uppercase block mb-1">Layer Label / Name</label>
                            <input
                              type="text"
                              value={selectedLayer.name}
                              onChange={(e) => updateSelectedLayer({ name: e.target.value })}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white font-medium focus:ring-1 focus:ring-blue-500"
                            />
                          </div>

                          {/* 3. Photopea Position & Transform (X, Y, Width, Height + D-Pad) */}
                          <div className="p-2.5 rounded-lg bg-white border border-blue-100 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold text-slate-700 uppercase flex items-center gap-1">
                                <Move size={12} className="text-blue-600" /> Position & Dimensions (%)
                              </span>
                            </div>

                            {/* Coordinates X & Y */}
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">X Position ({selectedLayer.leftPct || 0}%)</label>
                                <input
                                  type="number"
                                  step="0.5"
                                  value={selectedLayer.leftPct !== undefined ? selectedLayer.leftPct : 0}
                                  onChange={(e) => updateSelectedLayer({ leftPct: parseFloat(e.target.value) || 0 })}
                                  className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono"
                                />
                              </div>
                              <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">Y Position ({selectedLayer.topPct || 0}%)</label>
                                <input
                                  type="number"
                                  step="0.5"
                                  value={selectedLayer.topPct !== undefined ? selectedLayer.topPct : 0}
                                  onChange={(e) => updateSelectedLayer({ topPct: parseFloat(e.target.value) || 0 })}
                                  className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono"
                                />
                              </div>
                            </div>

                            {/* Width & Height */}
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">Width ({selectedLayer.widthPct || 10}%)</label>
                                <input
                                  type="number"
                                  step="0.5"
                                  min="1"
                                  max="100"
                                  value={selectedLayer.widthPct !== undefined ? selectedLayer.widthPct : 10}
                                  onChange={(e) => updateSelectedLayer({ widthPct: Math.max(1, parseFloat(e.target.value) || 1) })}
                                  className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono"
                                />
                              </div>
                              <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-0.5">Height ({selectedLayer.heightPct || 10}%)</label>
                                <input
                                  type="number"
                                  step="0.5"
                                  min="1"
                                  max="100"
                                  value={selectedLayer.heightPct !== undefined ? selectedLayer.heightPct : 10}
                                  onChange={(e) => updateSelectedLayer({ heightPct: Math.max(1, parseFloat(e.target.value) || 1) })}
                                  className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono"
                                />
                              </div>
                            </div>

                            {/* Photopea 4-Way D-Pad Move Nudge */}
                            <div className="flex flex-col items-center justify-center pt-1 border-t border-slate-100">
                              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                                Photopea D-Pad Move Nudge (±1%, Shift: ±5%)
                              </span>
                              <div className="grid grid-cols-3 gap-1 w-28">
                                <div />
                                <button
                                  onClick={(e) => nudgeLayer(0, e.shiftKey ? -5 : -1)}
                                  className="p-1.5 rounded bg-slate-100 hover:bg-blue-100 hover:text-blue-700 text-slate-700 flex items-center justify-center border border-slate-300 transition-colors"
                                  title="Nudge Up"
                                >
                                  <ArrowUp size={13} />
                                </button>
                                <div />

                                <button
                                  onClick={(e) => nudgeLayer(e.shiftKey ? -5 : -1, 0)}
                                  className="p-1.5 rounded bg-slate-100 hover:bg-blue-100 hover:text-blue-700 text-slate-700 flex items-center justify-center border border-slate-300 transition-colors"
                                  title="Nudge Left"
                                >
                                  <ArrowLeft size={13} />
                                </button>
                                <div className="flex items-center justify-center text-[9px] font-bold text-blue-600 bg-blue-50 rounded border border-blue-200">
                                  MOVE
                                </div>
                                <button
                                  onClick={(e) => nudgeLayer(e.shiftKey ? 5 : 1, 0)}
                                  className="p-1.5 rounded bg-slate-100 hover:bg-blue-100 hover:text-blue-700 text-slate-700 flex items-center justify-center border border-slate-300 transition-colors"
                                  title="Nudge Right"
                                >
                                  <ArrowRight size={13} />
                                </button>

                                <div />
                                <button
                                  onClick={(e) => nudgeLayer(0, e.shiftKey ? 5 : 1)}
                                  className="p-1.5 rounded bg-slate-100 hover:bg-blue-100 hover:text-blue-700 text-slate-700 flex items-center justify-center border border-slate-300 transition-colors"
                                  title="Nudge Down"
                                >
                                  <ArrowDown size={13} />
                                </button>
                                <div />
                              </div>
                            </div>

                            {/* Quick Align Presets */}
                            <div className="pt-2 border-t border-slate-100">
                              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                                Canvas Alignment Presets
                              </span>
                              <div className="grid grid-cols-3 gap-1">
                                <button
                                  onClick={() => updateSelectedLayer({ leftPct: 0 })}
                                  className="py-1 px-1 rounded bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[10px] font-medium text-slate-700 text-center"
                                >
                                  Left (0%)
                                </button>
                                <button
                                  onClick={() => updateSelectedLayer({ leftPct: Math.round(((100 - (selectedLayer.widthPct || 20)) / 2) * 10) / 10 })}
                                  className="py-1 px-1 rounded bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[10px] font-medium text-slate-700 text-center"
                                >
                                  Center X
                                </button>
                                <button
                                  onClick={() => updateSelectedLayer({ leftPct: Math.round((100 - (selectedLayer.widthPct || 20)) * 10) / 10 })}
                                  className="py-1 px-1 rounded bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[10px] font-medium text-slate-700 text-center"
                                >
                                  Right
                                </button>

                                <button
                                  onClick={() => updateSelectedLayer({ topPct: 0 })}
                                  className="py-1 px-1 rounded bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[10px] font-medium text-slate-700 text-center"
                                >
                                  Top (0%)
                                </button>
                                <button
                                  onClick={() => updateSelectedLayer({ topPct: Math.round(((100 - (selectedLayer.heightPct || 10)) / 2) * 10) / 10 })}
                                  className="py-1 px-1 rounded bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[10px] font-medium text-slate-700 text-center"
                                >
                                  Center Y
                                </button>
                                <button
                                  onClick={() => updateSelectedLayer({ topPct: Math.round((100 - (selectedLayer.heightPct || 10)) * 10) / 10 })}
                                  className="py-1 px-1 rounded bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[10px] font-medium text-slate-700 text-center"
                                >
                                  Bottom
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* 4. Text Properties (for Text & Button layers) */}
                          {selectedLayer.type === "text" && (
                            <div className="p-2.5 rounded-lg bg-white border border-blue-100 space-y-2.5">
                              <span className="text-[10px] font-bold text-slate-700 uppercase flex items-center gap-1">
                                <TypeIcon size={12} className="text-blue-600" /> Typography & Text Content
                              </span>

                              {/* Text Copy Input */}
                              <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">Text Content</label>
                                <textarea
                                  value={selectedLayer.text}
                                  onChange={(e) => updateSelectedLayer({ text: e.target.value })}
                                  rows={2}
                                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white resize-none font-medium leading-normal"
                                />
                              </div>

                              {/* Font Family */}
                              <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">Font Family</label>
                                <select
                                  value={selectedLayer.fontFamily || "Plus Jakarta Sans, sans-serif"}
                                  onChange={(e) => updateSelectedLayer({ fontFamily: e.target.value })}
                                  className="w-full px-2 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                                >
                                  <option value="Plus Jakarta Sans, sans-serif">Plus Jakarta Sans (Modern Editorial)</option>
                                  <option value="'Playfair Display', Georgia, serif">Playfair Display (ET Editorial Serif)</option>
                                  <option value="'Inter', sans-serif">Inter (Clean Enterprise)</option>
                                  <option value="'Outfit', sans-serif">Outfit (Executive Tech)</option>
                                  <option value="'Montserrat', sans-serif">Montserrat (Geometric Display)</option>
                                  <option value="'Space Grotesk', sans-serif">Space Grotesk (AI / Cloud)</option>
                                  <option value="Arial, sans-serif">Arial (Standard Sans)</option>
                                </select>
                              </div>

                              {/* Font Size & Color */}
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="text-[10px] font-semibold text-slate-500 block mb-1">Font Size (px)</label>
                                  <input
                                    type="number"
                                    min="11"
                                    max="96"
                                    value={selectedLayer.fontSize || 18}
                                    onChange={(e) => updateSelectedLayer({ fontSize: parseInt(e.target.value, 10) || 18 })}
                                    className="w-full px-2 py-1 rounded border border-slate-300 text-xs"
                                  />
                                </div>
                                <div>
                                  <label className="text-[10px] font-semibold text-slate-500 block mb-1">Text Color</label>
                                  <div className="flex items-center gap-1.5">
                                    <input
                                      type="color"
                                      value={selectedLayer.color && selectedLayer.color.startsWith("#") ? selectedLayer.color : "#FFFFFF"}
                                      onChange={(e) => updateSelectedLayer({ color: e.target.value })}
                                      className="w-7 h-7 rounded border border-slate-300 cursor-pointer p-0.5 shrink-0"
                                    />
                                    <input
                                      type="text"
                                      value={selectedLayer.color || "#FFFFFF"}
                                      onChange={(e) => updateSelectedLayer({ color: e.target.value })}
                                      className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono"
                                    />
                                  </div>
                                </div>
                              </div>

                              {/* Font Weight & Text Alignment */}
                              <div className="grid grid-cols-2 gap-2 pt-1">
                                <div>
                                  <label className="text-[10px] font-semibold text-slate-500 block mb-1">Weight</label>
                                  <select
                                    value={selectedLayer.fontWeight || 700}
                                    onChange={(e) => updateSelectedLayer({ fontWeight: parseInt(e.target.value, 10) })}
                                    className="w-full px-2 py-1 rounded border border-slate-300 text-xs bg-white"
                                  >
                                    <option value={400}>Regular (400)</option>
                                    <option value={500}>Medium (500)</option>
                                    <option value={600}>SemiBold (600)</option>
                                    <option value={700}>Bold (700)</option>
                                    <option value={800}>ExtraBold (800)</option>
                                    <option value={900}>Black (900)</option>
                                  </select>
                                </div>

                                <div>
                                  <label className="text-[10px] font-semibold text-slate-500 block mb-1">Align</label>
                                  <div className="flex rounded border border-slate-300 overflow-hidden bg-white">
                                    <button
                                      onClick={() => updateSelectedLayer({ textAlign: "left" })}
                                      className={\`flex-1 py-1 flex items-center justify-center \${(selectedLayer.textAlign || "left") === "left" ? "bg-blue-600 text-white font-bold" : "text-slate-600 hover:bg-slate-100"}\`}
                                      title="Align Left"
                                    >
                                      <AlignLeft size={12} />
                                    </button>
                                    <button
                                      onClick={() => updateSelectedLayer({ textAlign: "center" })}
                                      className={\`flex-1 py-1 flex items-center justify-center border-x border-slate-300 \${selectedLayer.textAlign === "center" ? "bg-blue-600 text-white font-bold" : "text-slate-600 hover:bg-slate-100"}\`}
                                      title="Align Center"
                                    >
                                      <AlignCenter size={12} />
                                    </button>
                                    <button
                                      onClick={() => updateSelectedLayer({ textAlign: "right" })}
                                      className={\`flex-1 py-1 flex items-center justify-center \${selectedLayer.textAlign === "right" ? "bg-blue-600 text-white font-bold" : "text-slate-600 hover:bg-slate-100"}\`}
                                      title="Align Right"
                                    >
                                      <AlignRight size={12} />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* 5. Image Properties (if raster / image layer) */}
                          {(selectedLayer.type === "image" || selectedLayer.imageDataUrl) && (
                            <div className="p-2.5 rounded-lg bg-white border border-blue-100 space-y-2">
                              <span className="text-[10px] font-bold text-slate-700 uppercase flex items-center gap-1">
                                <ImageIcon size={12} className="text-emerald-600" /> Image Source & Object Fit
                              </span>
                              <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">Image URL</label>
                                <div className="flex gap-1">
                                  <input
                                    type="text"
                                    value={selectedLayer.imageDataUrl || ""}
                                    onChange={(e) => updateSelectedLayer({ imageDataUrl: e.target.value })}
                                    placeholder="https://..."
                                    className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono"
                                  />
                                  <button
                                    onClick={() => {
                                      const url = window.prompt("Enter new Image URL:", selectedLayer.imageDataUrl || "");
                                      if (url) updateSelectedLayer({ imageDataUrl: url });
                                    }}
                                    className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded border border-slate-300 text-xs font-bold text-slate-700 shrink-0"
                                  >
                                    Edit
                                  </button>
                                </div>
                              </div>

                              <div>
                                <label className="text-[10px] font-semibold text-slate-500 block mb-1">Object Fit Mode</label>
                                <div className="grid grid-cols-3 gap-1">
                                  {["contain", "cover", "fill"].map((fit) => (
                                    <button
                                      key={fit}
                                      onClick={() => updateSelectedLayer({ objectFit: fit })}
                                      className={\`py-1 text-[10px] font-bold rounded border capitalize \${(selectedLayer.objectFit || "contain") === fit ? "bg-blue-600 text-white border-blue-600" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"}\`}
                                    >
                                      {fit}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* 6. General Styling: Opacity, Background Fill, Rounded Corners */}
                          <div className="p-2.5 rounded-lg bg-white border border-blue-100 space-y-2.5">
                            <span className="text-[10px] font-bold text-slate-700 uppercase flex items-center gap-1">
                              <Sliders size={12} className="text-blue-600" /> Layer Styling & Opacity
                            </span>

                            {/* Opacity Slider */}
                            <div>
                              <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500 mb-1">
                                <span>Layer Opacity</span>
                                <span className="font-mono">{Math.round((selectedLayer.opacity !== undefined ? selectedLayer.opacity : 1) * 100)}%</span>
                              </div>
                              <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.05"
                                value={selectedLayer.opacity !== undefined ? selectedLayer.opacity : 1}
                                onChange={(e) => updateSelectedLayer({ opacity: parseFloat(e.target.value) })}
                                className="w-full accent-blue-600 cursor-pointer"
                              />
                            </div>

                            {/* Background / Button Fill Color */}
                            <div>
                              <label className="text-[10px] font-semibold text-slate-500 block mb-1">Layer Background Fill</label>
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="text"
                                  placeholder="transparent or #HEX or gradient"
                                  value={selectedLayer.customBg || selectedLayer.buttonBg || ""}
                                  onChange={(e) => updateSelectedLayer({ customBg: e.target.value, buttonBg: e.target.value })}
                                  className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono"
                                />
                                <button
                                  onClick={() => updateSelectedLayer({ customBg: "transparent", buttonBg: "transparent" })}
                                  className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded border border-slate-300 text-[10px] font-bold text-slate-600 shrink-0"
                                >
                                  Clear
                                </button>
                              </div>
                            </div>

                            {/* Border Radius */}
                            <div>
                              <label className="text-[10px] font-semibold text-slate-500 block mb-1">Border Radius ({selectedLayer.borderRadius || "0px"})</label>
                              <div className="flex gap-1.5">
                                {["0px", "6px", "10px", "16px", "9999px"].map((rad) => (
                                  <button
                                    key={rad}
                                    onClick={() => updateSelectedLayer({ borderRadius: rad })}
                                    className={\`flex-1 py-1 text-[10px] font-bold rounded border \${(selectedLayer.borderRadius || "0px") === rad ? "bg-blue-600 text-white border-blue-600" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"}\`}
                                  >
                                    {rad === "9999px" ? "Pill" : rad}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Footer Actions */}
                    <div className="pt-2">
                      <button
                        onClick={() => setPsdModalOpen(true)}
                        className="w-full py-2.5 rounded-xl border border-dashed border-[#C59B27] text-xs font-bold text-[#C59B27] hover:bg-amber-50 transition-all flex items-center justify-center gap-1.5"
                      >
                        <UploadCloud size={14} /> Import Another Photoshop PSD
                      </button>
                    </div>
                  </>
                ) : (
                  /* Non-PSD slide fallback layer tree */
                  <div className="space-y-4">
                    <p className="text-xs text-slate-600">
                      This is a standard responsive microsite section. You can view its core structural components below, or convert it into a free-form Photoshop-style layered canvas.
                    </p>

                    <div className="space-y-2">
                      {[
                        { name: "Kicker / Category Tag", value: activeSlide.badge },
                        { name: "Headline", value: activeSlide.title },
                        { name: "Subtitle / Description", value: activeSlide.subtitle },
                        { name: "Primary Action CTA", value: activeSlide.primaryCta || "CTA Button" }
                      ].map((comp, cIdx) => (
                        <div key={cIdx} className="p-2.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <TypeIcon size={13} className="text-slate-400" />
                            <span className="font-semibold text-slate-800">{comp.name}</span>
                          </div>
                          <span className="text-[11px] text-slate-500 max-w-[120px] truncate">{comp.value || "—"}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        const sampleSlide = generateSampleEtcioPsdSlide();
                        setDeck((prev) => [...prev, sampleSlide]);
                        setActiveSlideIdx(deck.length);
                        setSelectedLayerId(sampleSlide.psdData?.layers?.[0]?.id || null);
                        setRightTab("layers");
                      }}
                      className="w-full py-2.5 rounded-xl text-xs font-bold text-white shadow-sm flex items-center justify-center gap-1.5 transition-all active:scale-95"
                      style={{ background: "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)" }}
                    >
                      <Layers size={13} /> Load Sample Layered PSD Canvas
                    </button>
                  </div>
                )}
              </div>
            )}`;

// Replace old sidebar slice with new sidebar content
code = code.slice(0, sidebarStartIdx) + newSidebarContent + "\n\n            " + code.slice(sidebarEndIdx);

fs.writeFileSync(appPath, code, 'utf8');
console.log("Successfully upgraded Photopea Layer Engine in src/App.jsx!");
