const fs = require('fs');
const path = require('path');

const appPath = path.resolve(__dirname, '../src/App.jsx');
let code = fs.readFileSync(appPath, 'utf8');

// 1. Update ImportPsdModal definition to support replace mode and active slide context
const targetModalDef = `function ImportPsdModal({ isOpen, onClose, portal, onImportSlide, onImportFullDeck }) {
  const [dragOver, setDragOver] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [parsedPsd, setParsedPsd] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;
    setErrorMsg("");
    setParsing(true);
    try {
      const result = await parsePsdFile(file);
      setParsedPsd(result);
    } catch (err) {
      console.error("PSD parse error:", err);
      setErrorMsg(err.message || "Unable to parse this Photoshop file. Please ensure it is a valid .psd document.");
    } finally {
      setParsing(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleLoadSample = () => {
    const sampleSlide = generateSampleEtcioPsdSlide();
    onImportSlide(sampleSlide);
    onClose();
  };`;

const newModalDef = `function ImportPsdModal({ isOpen, onClose, portal, mode = "import", activeSlideName = "Current Section", onImportSlide, onReplaceSlide, onImportFullDeck }) {
  const [dragOver, setDragOver] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [parsedPsd, setParsedPsd] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef(null);

  const isReplace = mode === "replace";

  const handleFile = async (file) => {
    if (!file) return;
    setErrorMsg("");
    setParsing(true);
    try {
      const result = await parsePsdFile(file);
      setParsedPsd(result);
    } catch (err) {
      console.error("PSD parse error:", err);
      setErrorMsg(err.message || "Unable to parse this Photoshop file. Please ensure it is a valid .psd document.");
    } finally {
      setParsing(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleLoadSample = () => {
    const sampleSlide = generateSampleEtcioPsdSlide();
    if (isReplace && onReplaceSlide) {
      onReplaceSlide(sampleSlide);
    } else if (onImportSlide) {
      onImportSlide(sampleSlide);
    }
    onClose();
  };`;

if (code.includes(targetModalDef)) {
  code = code.replace(targetModalDef, newModalDef);
}

// 2. Update ImportPsdModal Header and Options
const targetModalHeader = `            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                Import Photoshop PSD (Layer-by-Layer)
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">Photopea Engine</span>
              </h2>
              <p className="text-xs text-slate-500">Decomposes Photoshop files into separate editable text, graphics, and layer hierarchy.</p>
            </div>`;

const newModalHeader = `            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                {isReplace ? "Replace Photoshop PSD" : "Import Photoshop PSD (Layer-by-Layer)"}
                <span className={\`px-2 py-0.5 rounded-full text-[10px] font-bold \${isReplace ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800"}\`}>
                  {isReplace ? "Replace Active Artboard" : "Photopea Engine"}
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                {isReplace
                  ? \`Select a new Photoshop file to replace "\${activeSlideName}". All layers and coordinates will update in-place.\`
                  : "Decomposes Photoshop files into separate editable text, graphics, and layer hierarchy."}
              </p>
            </div>`;

if (code.includes(targetModalHeader)) {
  code = code.replace(targetModalHeader, newModalHeader);
}

// 2b. Update Sample PSD button text in modal
const targetSamplePill = `<button
                  onClick={handleLoadSample}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm active:scale-95 transition-all flex items-center gap-1.5 shrink-0"
                  style={{ background: "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)" }}
                >
                  <Sparkles size={13} /> Try Sample PSD
                </button>`;

const newSamplePill = `<button
                  onClick={handleLoadSample}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm active:scale-95 transition-all flex items-center gap-1.5 shrink-0"
                  style={{ background: "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)" }}
                >
                  <Sparkles size={13} /> {isReplace ? "Replace with Sample PSD" : "Try Sample PSD"}
                </button>`;

if (code.includes(targetSamplePill)) {
  code = code.replace(targetSamplePill, newSamplePill);
}

// 2c. Update Parsed File Options in ImportPsdModal
const targetParsedOptions = `              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    const slide = createPsdLayerSlide(parsedPsd);
                    onImportSlide(slide);
                    onClose();
                  }}
                  className="p-4 rounded-2xl border-2 border-[#ED193F] bg-[#FDF2F4] text-left hover:bg-[#FEE2E2] transition-all group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#ED193F] uppercase tracking-wider flex items-center gap-1.5">
                      <Layers size={14} /> Option A (Recommended)
                    </span>
                    <ChevronRight size={15} className="text-[#ED193F] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Import as Layer-by-Layer Slide</h4>
                  <p className="text-xs text-slate-600">Preserves exact coordinates, layer tree, and gives Photopea-style layer inspector with canvas text editing.</p>
                </button>

                <button
                  onClick={() => {
                    const fullDeck = createEtcioCloudSummitDeck(portal);
                    if (parsedPsd.compositeUrl) {
                      fullDeck[0].bgImage = parsedPsd.compositeUrl;
                    }
                    onImportFullDeck(fullDeck);
                    onClose();
                  }}
                  className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-md text-left transition-all group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles size={14} /> Option B
                    </span>
                    <ChevronRight size={15} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Convert to ETCIO Microsite Deck</h4>
                  <p className="text-xs text-slate-600">Maps your PSD banner into a complete 9-slide conference microsite with Partners, Stats, and Speakers.</p>
                </button>
              </div>`;

const newParsedOptions = `              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {isReplace ? (
                  <>
                    <button
                      onClick={() => {
                        const slide = createPsdLayerSlide(parsedPsd);
                        if (onReplaceSlide) {
                          onReplaceSlide(slide);
                        } else if (onImportSlide) {
                          onImportSlide(slide);
                        }
                        onClose();
                      }}
                      className="p-4 rounded-2xl border-2 border-[#C59B27] bg-[#FEF9EE] text-left hover:bg-[#FDF3D8] transition-all group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#C59B27] uppercase tracking-wider flex items-center gap-1.5">
                          <RefreshCcw size={14} /> Option 1 (Replace In-Place)
                        </span>
                        <ChevronRight size={15} className="text-[#C59B27] group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">Replace Active PSD Artboard</h4>
                      <p className="text-xs text-slate-600">Replaces layers, coordinates, and graphics on "{activeSlideName}" in-place while keeping your slide order.</p>
                    </button>

                    <button
                      onClick={() => {
                        const slide = createPsdLayerSlide(parsedPsd);
                        if (onImportSlide) onImportSlide(slide);
                        onClose();
                      }}
                      className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-md text-left transition-all group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                          <Plus size={14} /> Option 2
                        </span>
                        <ChevronRight size={15} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">Add as New Slide Instead</h4>
                      <p className="text-xs text-slate-600">Keeps the active slide unchanged and inserts this PSD artboard as a brand new section.</p>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        const slide = createPsdLayerSlide(parsedPsd);
                        if (onImportSlide) onImportSlide(slide);
                        onClose();
                      }}
                      className="p-4 rounded-2xl border-2 border-[#ED193F] bg-[#FDF2F4] text-left hover:bg-[#FEE2E2] transition-all group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#ED193F] uppercase tracking-wider flex items-center gap-1.5">
                          <Layers size={14} /> Option A (Recommended)
                        </span>
                        <ChevronRight size={15} className="text-[#ED193F] group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">Import as Layer-by-Layer Slide</h4>
                      <p className="text-xs text-slate-600">Preserves exact coordinates, layer tree, and gives Photopea-style layer inspector with canvas text editing.</p>
                    </button>

                    <button
                      onClick={() => {
                        const fullDeck = createEtcioCloudSummitDeck(portal);
                        if (parsedPsd.compositeUrl) {
                          fullDeck[0].bgImage = parsedPsd.compositeUrl;
                        }
                        if (onImportFullDeck) onImportFullDeck(fullDeck);
                        onClose();
                      }}
                      className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-md text-left transition-all group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                          <Sparkles size={14} /> Option B
                        </span>
                        <ChevronRight size={15} className="text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">Convert to ETCIO Microsite Deck</h4>
                      <p className="text-xs text-slate-600">Maps your PSD banner into a complete 9-slide conference microsite with Partners, Stats, and Speakers.</p>
                    </button>
                  </>
                )}
              </div>`;

if (code.includes(targetParsedOptions)) {
  code = code.replace(targetParsedOptions, newParsedOptions);
}

// 3. Add psdModalMode state & delete/replace handlers in EditorScreen
const targetEditorState = `  const [inlineEditMode, setInlineEditMode] = useState(true);
  const [psdModalOpen, setPsdModalOpen] = useState(false);`;

const newEditorState = `  const [inlineEditMode, setInlineEditMode] = useState(true);
  const [psdModalOpen, setPsdModalOpen] = useState(false);
  const [psdModalMode, setPsdModalMode] = useState("import"); // "import" | "replace"`;

if (code.includes(targetEditorState)) {
  code = code.replace(targetEditorState, newEditorState);
}

// 4. Add handleDeletePsdSlide and handleReplacePsdSlide handlers
const targetSlideHandlers = `  const handleDeleteSlide = (idx) => {
    if (deck.length <= 1) return;
    const newDeck = deck.filter((_, i) => i !== idx);
    setDeck(newDeck);
    setActiveSlideIdx(Math.max(0, idx - 1));
  };`;

const newSlideHandlers = `  const handleDeleteSlide = (idx) => {
    if (deck.length <= 1) return;
    const newDeck = deck.filter((_, i) => i !== idx);
    setDeck(newDeck);
    setActiveSlideIdx(Math.max(0, idx - 1));
  };

  // Dedicated PSD Delete & Replace Actions
  const handleDeletePsdSlide = (slideIdx) => {
    const targetSlide = deck[slideIdx];
    if (!targetSlide) return;
    const isPsd = targetSlide.type === "psd-layer-slide" || !!targetSlide.psdData;
    const confirmMsg = isPsd
      ? \`Delete PSD Section "\${targetSlide.name || 'Photoshop Artboard'}"?\\n\\nThis will remove the PSD layers and artboard from your microsite.\\n(You can undo anytime with Ctrl+Z or the Undo button)\`
      : \`Delete Section "\${targetSlide.name || 'Section'}"?\`;

    if (!window.confirm(confirmMsg)) return;

    if (deck.length <= 1) {
      const defaultBanner = createEtcioSection("etcio-banner") || {
        id: \`slide-reset-\${Date.now()}\`,
        name: "Conference Banner",
        type: "etcio-banner",
        title: "The Economic Times Cloud Summit",
        subtitle: "India's Premier Enterprise Cloud & Infrastructure Gathering",
        badge: "#ETCIOCS26"
      };
      setDeck([defaultBanner]);
      setActiveSlideIdx(0);
      setSelectedLayerId(null);
      setHistory((h) => [...h, [defaultBanner]]);
      setHistoryIdx((i) => i + 1);
    } else {
      const nextDeck = deck.filter((_, i) => i !== slideIdx);
      setDeck(nextDeck);
      setActiveSlideIdx((prev) => Math.min(prev, nextDeck.length - 1));
      setSelectedLayerId(null);
      setHistory((h) => [...h, nextDeck]);
      setHistoryIdx((i) => i + 1);
    }
    setSaved(false);
    setTimeout(() => setSaved(true), 600);
  };

  const handleReplacePsdSlide = (newSlide) => {
    setDeck((prev) =>
      prev.map((s, i) =>
        i === activeSlideIdx
          ? {
              ...newSlide,
              id: s.id || newSlide.id,
              name: newSlide.name || s.name || "Photoshop PSD Artboard"
            }
          : s
      )
    );
    setSelectedLayerId(newSlide.psdData?.layers?.[0]?.id || null);
    setRightTab("layers");
    setSaved(false);
    setTimeout(() => setSaved(true), 600);
  };`;

if (code.includes(targetSlideHandlers)) {
  code = code.replace(targetSlideHandlers, newSlideHandlers);
}

// 5. Update top toolbar PSD button with Replace option if on PSD slide
const targetToolbarPsd = `          {/* IMPORT PHOTOSHOP PSD LAYER-BY-LAYER */}
          <button
            onClick={() => setPsdModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FEF9EE] text-[#C59B27] border border-[#E6CA85] hover:bg-[#FDF3D8] transition-all shadow-xs active:scale-95"
            title="Import Photoshop PSD layer-by-layer with Photopea-style layer controls"
          >
            <Layers size={13} className="text-[#C59B27]" /> Import PSD (Layers)
          </button>`;

const newToolbarPsd = `          {/* PHOTOSHOP PSD BUTTON WITH 1-CLICK REPLACE */}
          {activeSlide?.type === "psd-layer-slide" || !!activeSlide?.psdData ? (
            <div className="flex items-center rounded-xl overflow-hidden border border-[#E6CA85] shadow-xs">
              <button
                onClick={() => {
                  setPsdModalMode("replace");
                  setPsdModalOpen(true);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#FEF9EE] text-[#9E0022] hover:bg-[#FDF3D8] transition-all"
                title="Replace current PSD artboard with another file"
              >
                <RefreshCcw size={12} className="text-[#C59B27]" /> Replace PSD
              </button>
              <button
                onClick={() => {
                  setPsdModalMode("import");
                  setPsdModalOpen(true);
                }}
                className="px-2 py-1.5 text-xs font-bold bg-[#FEF9EE] text-[#C59B27] hover:bg-[#FDF3D8] border-l border-[#E6CA85]/60 transition-all"
                title="Import another PSD as a new slide"
              >
                <Plus size={12} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setPsdModalMode("import");
                setPsdModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FEF9EE] text-[#C59B27] border border-[#E6CA85] hover:bg-[#FDF3D8] transition-all shadow-xs active:scale-95"
              title="Import Photoshop PSD layer-by-layer with Photopea-style layer controls"
            >
              <Layers size={13} className="text-[#C59B27]" /> Import PSD (Layers)
            </button>
          )}`;

if (code.includes(targetToolbarPsd)) {
  code = code.replace(targetToolbarPsd, newToolbarPsd);
}

// 6. Update Sticky Section Header with Replace & Delete PSD Buttons
const targetStickyHeaderControls = `                      {/* 1-Click Layout Swapper Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCycleLayoutVariant(idx);
                        }}
                        className="px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow flex items-center gap-1.5 active:scale-95"
                        title="Switch to next layout design for this section"
                      >
                        <RefreshCcw size={11} /> Switch Layout
                      </button>`;

const newStickyHeaderControls = `                      {/* PSD-Specific Replace & Delete Actions */}
                      {(slide.type === "psd-layer-slide" || !!slide.psdData) && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveSlideIdx(idx);
                              setPsdModalMode("replace");
                              setPsdModalOpen(true);
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#C59B27] hover:bg-[#b0881e] text-white transition-all shadow flex items-center gap-1 active:scale-95"
                            title="Replace this PSD artboard with a new Photoshop file"
                          >
                            <RefreshCcw size={11} /> Replace PSD
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeletePsdSlide(idx);
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs font-bold bg-red-600 hover:bg-red-500 text-white transition-all shadow flex items-center gap-1 active:scale-95"
                            title="Delete this PSD artboard section"
                          >
                            <Trash2 size={11} /> Delete PSD
                          </button>
                        </div>
                      )}

                      {/* 1-Click Layout Swapper Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCycleLayoutVariant(idx);
                        }}
                        className="px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow flex items-center gap-1.5 active:scale-95"
                        title="Switch to next layout design for this section"
                      >
                        <RefreshCcw size={11} /> Switch Layout
                      </button>`;

if (code.includes(targetStickyHeaderControls)) {
  code = code.replace(targetStickyHeaderControls, newStickyHeaderControls);
}

// 7. Update Layers (Photopea) Sidebar with Active PSD Card & Replace/Delete Actions
const targetSidebarPsdCard = `                {activeSlide?.type === "psd-layer-slide" ? (
                  <>
                    <p className="text-xs text-slate-500">
                      Layer hierarchy extracted from Photoshop. Select, drag on canvas, nudge, reorder, or double-click to rename.
                    </p>`;

const newSidebarPsdCard = `                {activeSlide?.type === "psd-layer-slide" || !!activeSlide?.psdData ? (
                  <>
                    {/* Active PSD File Card with 1-Click Replace & Delete */}
                    <div className="p-3 rounded-2xl border border-amber-200 bg-amber-50/80 space-y-2.5 shadow-xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-8 h-8 rounded-xl bg-[#0E121A] text-[#E6CA85] flex items-center justify-center shrink-0 shadow-sm">
                            <Layers size={16} />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-slate-900 truncate">
                              {activeSlide.psdData?.fileName || "Photoshop PSD Artboard"}
                            </h4>
                            <p className="text-[10px] text-slate-500 font-mono">
                              {activeSlide.psdData?.width || 1350} × {activeSlide.psdData?.height || 600}px · {(activeSlide.psdData?.layers || []).length} Layers
                            </p>
                          </div>
                        </div>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 uppercase">
                          Active PSD
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1 border-t border-amber-200/70">
                        <button
                          onClick={() => {
                            setPsdModalMode("replace");
                            setPsdModalOpen(true);
                          }}
                          className="py-1.5 px-2.5 rounded-xl bg-white border border-[#C59B27]/40 text-[#9E0022] hover:bg-[#FEF9EE] text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 active:scale-95"
                          title="Replace current PSD with a new Photoshop file or sample"
                        >
                          <RefreshCcw size={12} className="text-[#C59B27]" /> Replace PSD
                        </button>

                        <button
                          onClick={() => handleDeletePsdSlide(activeSlideIdx)}
                          className="py-1.5 px-2.5 rounded-xl bg-white border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 active:scale-95"
                          title="Delete this PSD section"
                        >
                          <Trash2 size={12} /> Delete PSD
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500">
                      Layer hierarchy extracted from Photoshop. Select, drag on canvas, nudge, reorder, or double-click to rename.
                    </p>`;

if (code.includes(targetSidebarPsdCard)) {
  code = code.replace(targetSidebarPsdCard, newSidebarPsdCard);
}

// 8. Update sidebar footer buttons
const targetSidebarFooter = `                    {/* Footer Actions */}
                    <div className="pt-2">
                      <button
                        onClick={() => setPsdModalOpen(true)}
                        className="w-full py-2.5 rounded-xl border border-dashed border-[#C59B27] text-xs font-bold text-[#C59B27] hover:bg-amber-50 transition-all flex items-center justify-center gap-1.5"
                      >
                        <UploadCloud size={14} /> Import Another Photoshop PSD
                      </button>
                    </div>`;

const newSidebarFooter = `                    {/* Footer Actions: Replace, Delete, Import New */}
                    <div className="pt-2 border-t border-slate-200 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => {
                            setPsdModalMode("replace");
                            setPsdModalOpen(true);
                          }}
                          className="py-2 px-2.5 rounded-xl border border-[#C59B27] bg-[#FEF9EE] text-xs font-bold text-[#9E0022] hover:bg-amber-100/60 transition-all flex items-center justify-center gap-1.5 shadow-xs active:scale-95"
                          title="Replace current PSD file"
                        >
                          <RefreshCcw size={12} className="text-[#C59B27]" /> Replace PSD
                        </button>

                        <button
                          onClick={() => handleDeletePsdSlide(activeSlideIdx)}
                          className="py-2 px-2.5 rounded-xl border border-red-300 bg-red-50/50 text-xs font-bold text-red-700 hover:bg-red-100 transition-all flex items-center justify-center gap-1.5 shadow-xs active:scale-95"
                          title="Delete this PSD section"
                        >
                          <Trash2 size={12} /> Delete PSD
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          setPsdModalMode("import");
                          setPsdModalOpen(true);
                        }}
                        className="w-full py-2 rounded-xl border border-dashed border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-all flex items-center justify-center gap-1.5"
                      >
                        <UploadCloud size={13} /> Import Additional PSD as New Section
                      </button>
                    </div>`;

if (code.includes(targetSidebarFooter)) {
  code = code.replace(targetSidebarFooter, newSidebarFooter);
}

// 9. Mount ImportPsdModal in EditorScreen JSX
const targetMountLocation = `      {/* FEATURE 2: 1-CLICK BRAND STYLE & TYPOGRAPHY PRESETS MODAL */}
      <StylePresetsModal
        isOpen={styleModalOpen}
        onClose={() => setStyleModalOpen(false)}
        onApplyPreset={handleApplyDesignPreset}
        currentPresetId={deck[0]?.stylePresetId}
      />`;

const newMountLocation = `      {/* FEATURE 2: 1-CLICK BRAND STYLE & TYPOGRAPHY PRESETS MODAL */}
      <StylePresetsModal
        isOpen={styleModalOpen}
        onClose={() => setStyleModalOpen(false)}
        onApplyPreset={handleApplyDesignPreset}
        currentPresetId={deck[0]?.stylePresetId}
      />

      {/* PHOTOSHOP PSD IMPORT & REPLACE MODAL */}
      <ImportPsdModal
        isOpen={psdModalOpen}
        onClose={() => setPsdModalOpen(false)}
        portal={portal}
        mode={psdModalMode}
        activeSlideName={activeSlide?.name}
        onReplaceSlide={handleReplacePsdSlide}
        onImportSlide={(newSlide) => {
          setDeck((prev) => [...prev, newSlide]);
          setActiveSlideIdx(deck.length);
          setSelectedLayerId(newSlide.psdData?.layers?.[0]?.id || null);
          setRightTab("layers");
          setSaved(false);
          setTimeout(() => setSaved(true), 600);
        }}
        onImportFullDeck={(newDeck) => {
          setDeck(newDeck);
          setActiveSlideIdx(0);
          setSelectedLayerId(newDeck[0]?.psdData?.layers?.[0]?.id || null);
          setRightTab("layers");
          setSaved(false);
          setTimeout(() => setSaved(true), 600);
        }}
      />`;

if (code.includes(targetMountLocation)) {
  code = code.replace(targetMountLocation, newMountLocation);
}

fs.writeFileSync(appPath, code, 'utf8');
console.log("Successfully applied PSD Replace & Delete options in src/App.jsx!");
