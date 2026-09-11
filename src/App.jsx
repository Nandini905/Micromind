import React, { useState, useMemo, useRef, useEffect } from "react";
import { readPsd, getCompositeCanvas } from "ag-psd";
import {
  Search, Plus, Trash2, Copy, Type as TypeIcon, Image as ImageIcon, Square,
  PlayCircle, Star, ChevronRight, ChevronDown, ArrowLeft, Rocket, Globe,
  Eye, EyeOff, Lock, Unlock, Undo2, Redo2, Save, Share2, Monitor, Tablet, Smartphone, Settings,
  BarChart3, Palette, Clock, Users, TrendingUp, LogOut, MoreVertical,
  LayoutGrid, List, Check, X, FileText, Layers, Sparkles, GripVertical,
  ExternalLink, Link2, CalendarClock, FilePlus2, AlignLeft, MousePointer2,
  Minus, Video, FormInput, Grid3x3, ChevronLeft, Bell, Wand2, Upload,
  RefreshCcw, Target, Briefcase, Newspaper, Loader2, FileCheck2, Award,
  RotateCcw, ChevronUp, Figma, UploadCloud, Play, Maximize2, Minimize2,
  Edit3, Sliders, Layout, MessageSquare, ShieldCheck, Zap, HelpCircle,
  CheckCircle2, DollarSign, Calendar, MapPin, Building, Send,
  KeyRound, AlertCircle, Move, AlignCenter, AlignRight, ArrowUp, ArrowDown, ArrowRight
} from "lucide-react";

import {
  SAMPLE_BRIEFS,
  TONE_PRESETS,
  COLOR_SCHEMES,
  generateMicrositeFromBrief,
  autoDetectFromBrief,
  detectColorSchemeFromBrief
} from "./data/aiBriefEngine";

import {
  SAMPLE_DESIGN_LINKS,
  CONVERSION_PIPELINE_STEPS,
  parseDesignUrl,
  convertDesignToMicrosite
} from "./data/figmaLovableEngine";

import {
  REAL_CONVERSION_STEPS,
  convertDesignToMicrositeReal
} from "./data/figmaApiClient";

import {
  createEtcioCloudSummitDeck,
  createEtcioSection,
  ETCIO_DESIGN_SPECS
} from "./data/etcioTemplates";

import {
  parsePsdFile,
  createPsdLayerSlide,
  generateSampleEtcioPsdSlide
} from "./data/psdEngine";
import CustomizationForm from "./components/CustomizationForm";

/* ---------------------------------------------------------------
   SECTION LAYOUT VARIANTS & DESIGN STYLES DICTIONARY
----------------------------------------------------------------- */
export const SECTION_LAYOUT_VARIANTS = {
  "etcio-banner": [
    { id: "etcio-official", name: "Desktop Summit Banner (1350×600)", desc: "Full-bleed desktop hero banner (1350×600px, 767px mobile)" },
    { id: "etcio-branding", name: "Branding Banner (571×340)", desc: "Editorial & partner spotlight banner matching ET CIO specs" },
    { id: "etcio-minimal", name: "Executive Minimalist Banner", desc: "Clean serif title with prominent registration pill" }
  ],
  "etcio-partners": [
    { id: "etcio-tiered", name: "Tiered Sponsor Matrix", desc: "Presenting, Association, Gold, Silver & Supporting blocks" }
  ],
  "etcio-stats": [
    { id: "etcio-4col", name: "Event Prominence 4-Grid", desc: "4-column responsive metrics cards matching #stats-4" }
  ],
  "etcio-pillars": [
    { id: "etcio-cards", name: "Cloud 4.0 Architecture Cards", desc: "Cards with 54px circular badge icons matching #fact-marquee" }
  ],
  "etcio-priorities": [
    { id: "etcio-checklist", name: "Strategic Checklist", desc: "2-column checkmarked discussion priorities" }
  ],
  "etcio-who-attend": [
    { id: "etcio-chips", name: "Executive Role Chips", desc: "Curated C-level & engineering attendee profiles" }
  ],
  "etcio-contact": [
    { id: "etcio-3col", name: "Secretariat Channels", desc: "Speaking, Partnerships & Delegate desks" }
  ],
  "psd-layer-slide": [
    { id: "psd-canvas", name: "Layer-by-Layer Artboard", desc: "Photopea-style multi-layer Photoshop canvas" }
  ],
  "hero": [
    { id: "centered-classic", name: "Centered Banner", desc: "Classic centered headline with dual action buttons" },
    { id: "split-spotlight", name: "Split Spotlight", desc: "Headline on left, event stats card on right" },
    { id: "bento-hero", name: "Bento Grid Hero", desc: "Modern bento cards with countdown & key highlights" },
    { id: "minimal-editorial", name: "ET Editorial Masthead", desc: "Heritage serif headline with executive quote block" },
  ],
  "split-overview": [
    { id: "cards-comparison", name: "Challenge vs Solution", desc: "Red problem card alongside blue strategic solution" },
    { id: "horizontal-split", name: "Sidebar + Checklist", desc: "Left pillar overview with right bulleted roadmap" },
    { id: "bento-overview", name: "Bento Takeaways", desc: "Large hero takeaway card with sub-metric pillars" },
  ],
  "pillars-grid": [
    { id: "grid-2col", name: "2x2 Track Cards", desc: "Balanced 4-track card layout" },
    { id: "numbered-list", name: "Numbered Milestones", desc: "Horizontal sequence with 01-04 milestone tags" },
    { id: "3-column-cards", name: "3-Column Focus", desc: "Trio of vertical feature columns with accent headers" },
  ],
  "metrics-grid": [
    { id: "grid-4", name: "4-Stat Quad Grid", desc: "Evenly balanced 4-metric statistics grid" },
    { id: "hero-metric-strip", name: "Standout Lead Stat", desc: "Giant featured metric on left with supporting metrics" },
    { id: "horizontal-stat-bar", name: "Horizontal Stat Ticker", desc: "Full-width ribbon with glowing badges" },
  ],
  "speakers-grid": [
    { id: "cards-3col", name: "3-Column Cards", desc: "Avatar cards with talk topic pills" },
    { id: "spotlight-keynote", name: "Keynote Spotlight", desc: "Featured keynote lead speaker with panelist cards" },
    { id: "sleek-horizontal-list", name: "Horizontal Roster", desc: "Compact executive speaker row" },
  ],
  "registration-cta": [
    { id: "split-form", name: "Split Pass + Form", desc: "Pricing tiers on left, RSVP form fields on right" },
    { id: "centered-card", name: "VIP Pass Box", desc: "Centered glassmorphic registration card" },
    { id: "minimal-banner", name: "Horizontal Action Bar", desc: "Sleek compact RSVP bar" },
  ],
  "product-highlights": [
    { id: "bento-telemetry", name: "Bento Telemetry Cards", desc: "Feature cards with glowing metric badges & icons" },
    { id: "horizontal-specs", name: "Horizontal Spec List", desc: "Detailed technical specification rows" },
    { id: "grid-4col", name: "4-Column Feature Grid", desc: "Evenly balanced capability matrix" },
  ],
  "testimonials-grid": [
    { id: "quote-cards-3", name: "3-Column Quote Cards", desc: "Executive quote cards with ratings & metric tags" },
    { id: "spotlight-quote", name: "Hero Spotlight Quote", desc: "Large featured client testimonial with supporting quotes" },
    { id: "masonry-social", name: "Masonry Social Proof", desc: "Staggered client feedback tiles" },
  ],
  "agenda-timeline": [
    { id: "cards-vertical", name: "Vertical Cards", desc: "Individual track card items" },
    { id: "timeline-stepper", name: "Connected Stepper", desc: "Linked chronological timeline with step nodes" },
  ],
  "faq-accordion": [
    { id: "cards-stacked", name: "Stacked Cards", desc: "Clean vertical Q&A cards" },
    { id: "2-column-faq", name: "2-Column Grid", desc: "Side-by-side balanced Q&A grid" },
  ]
};

/* ---------------------------------------------------------------
   FEATURE 2: 1-CLICK DESIGN STYLE & FONT PRESETS DICTIONARY
----------------------------------------------------------------- */
export const DESIGN_STYLE_PRESETS = [
  {
    id: "et-editorial",
    name: "The Economic Times Editorial",
    badge: "Official Heritage",
    desc: "Heritage serif typography with iconic ET crimson accents and newsroom authority.",
    fontLabel: "Playfair Display + Inter",
    headingFont: "'Playfair Display', Georgia, serif",
    bodyFont: "'Inter', sans-serif",
    colorScheme: {
      id: "scheme-et-crimson",
      name: "ET Crimson Authority",
      primary: "#DC2626",
      secondary: "#0B1530",
      accent: "#F59E0B",
      gradient: "linear-gradient(135deg, #0B1530 0%, #1E293B 100%)",
      surface: "#F8FAFC",
      cardBg: "#FFFFFF",
      cardBorder: "#E2E8F0",
      accentSoft: "#FEE2E2",
      accentDeep: "#991B1B",
      dark: false
    }
  },
  {
    id: "saas-tech",
    name: "Modern SaaS & Deep Tech",
    badge: "AI Standard",
    desc: "High-contrast geometric sans with glowing electric blue and neon cyan accents.",
    fontLabel: "Plus Jakarta Sans",
    headingFont: "'Plus Jakarta Sans', sans-serif",
    bodyFont: "'Plus Jakarta Sans', sans-serif",
    colorScheme: {
      id: "scheme-saas-blue",
      name: "Electric Blue & Cyan",
      primary: "#2563EB",
      secondary: "#070E24",
      accent: "#00D2FF",
      gradient: "linear-gradient(135deg, #070E24 0%, #0F1D4A 55%, #1E3A8A 100%)",
      surface: "#F0FDF4",
      cardBg: "#FFFFFF",
      cardBorder: "#E2E8F0",
      accentSoft: "#DBEAFE",
      accentDeep: "#1E40AF",
      dark: false
    }
  },
  {
    id: "bfsi-conclave",
    name: "BFSI & Global Leadership",
    badge: "Executive Tier",
    desc: "Structured corporate elevation with emerald green, deep forest navy, and gold tones.",
    fontLabel: "Outfit + Inter",
    headingFont: "'Outfit', sans-serif",
    bodyFont: "'Inter', sans-serif",
    colorScheme: {
      id: "scheme-bfsi-emerald",
      name: "Emerald & Royal Navy",
      primary: "#059669",
      secondary: "#062C24",
      accent: "#D97706",
      gradient: "linear-gradient(135deg, #062C24 0%, #064E3B 60%, #047857 100%)",
      surface: "#ECFDF5",
      cardBg: "#FFFFFF",
      cardBorder: "#D1FAE5",
      accentSoft: "#D1FAE5",
      accentDeep: "#065F46",
      dark: false
    }
  },
  {
    id: "creative-launch",
    name: "Creative Conclave & Brand",
    badge: "Dynamic Bold",
    desc: "Futuristic display typography paired with royal violet and vibrant rose gradients.",
    fontLabel: "Syne + Inter",
    headingFont: "'Syne', sans-serif",
    bodyFont: "'Inter', sans-serif",
    colorScheme: {
      id: "scheme-creative-violet",
      name: "Royal Violet & Rose",
      primary: "#7C3AED",
      secondary: "#1E1B4B",
      accent: "#F43F5E",
      gradient: "linear-gradient(135deg, #1E1B4B 0%, #4C1D95 60%, #7C3AED 100%)",
      surface: "#F5F3FF",
      cardBg: "#FFFFFF",
      cardBorder: "#EDE9FE",
      accentSoft: "#EDE9FE",
      accentDeep: "#5B21B6",
      dark: false
    }
  },
  {
    id: "ai-future",
    name: "AI & Cyber Tech Summit",
    badge: "Cyber Glow",
    desc: "Monospace tech feel with Space Grotesk and electric cyan neon highlights.",
    fontLabel: "Space Grotesk + Inter",
    headingFont: "'Space Grotesk', sans-serif",
    bodyFont: "'Inter', sans-serif",
    colorScheme: {
      id: "scheme-cyber-cyan",
      name: "Cyber Cyan & Neon",
      primary: "#0891B2",
      secondary: "#081326",
      accent: "#A855F7",
      gradient: "linear-gradient(135deg, #081326 0%, #0F2848 60%, #0891B2 100%)",
      surface: "#ECFEFF",
      cardBg: "#FFFFFF",
      cardBorder: "#CFFAFE",
      accentSoft: "#CFFAFE",
      accentDeep: "#0E7490",
      dark: false
    }
  },
  {
    id: "quiet-luxury",
    name: "Quiet Luxury & Minimalist",
    badge: "Monochrome Minimal",
    desc: "Pitch charcoal black with warm champagne gold accents and generous whitespace.",
    fontLabel: "Outfit + Inter Minimal",
    headingFont: "'Outfit', sans-serif",
    bodyFont: "'Inter', sans-serif",
    colorScheme: {
      id: "scheme-minimal-charcoal",
      name: "Charcoal & Champagne",
      primary: "#18181B",
      secondary: "#09090B",
      accent: "#EAB308",
      gradient: "linear-gradient(135deg, #09090B 0%, #18181B 60%, #27272A 100%)",
      surface: "#FAFAFA",
      cardBg: "#FFFFFF",
      cardBorder: "#E4E4E7",
      accentSoft: "#FEF9C3",
      accentDeep: "#854D0E",
      dark: false
    }
  }
];


/* ---------------------------------------------------------------
/* ---------------------------------------------------------------
   DESIGN TOKENS — THE ECONOMIC TIMES DESIGN SYSTEM
   Signature ET Red (#ED193F), Heritage Gold (#C59B27),
   Warm Editorial Paper (#FBF8F5), Executive Slate & Charcoal.
   Plus Jakarta Sans & Playfair Display typography.
----------------------------------------------------------------- */
const C = {
  navy: "#3B2545",
  navy2: "#4D3158",
  navy3: "#684273",
  ink: "#35243D",
  sub: "#725C78",
  faint: "#AA95AE",
  line: "#E8D3E5",
  line2: "#F7EAF4",
  surface: "#FFFFFF",
  bg: "#FFF7FB",
  bgBlue: "#F9EAF5",
  accent: "#C47AB8",
  accentHover: "#AD62A2",
  accentDeep: "#7C3A78",
  accentSoft: "#FCE7F3",
  accentBorder: "rgba(196, 122, 184, 0.3)",
  gold: "#B47A9F",
  goldSoft: "#F9EAF5",
  goldLine: "#E2BBD9",
  success: "#0D824D",
  successSoft: "#EBF7EE",
  warn: "#B45309",
  warnSoft: "#FCE7F3",
  err: "#DC2626",
  errSoft: "#FEE2E2",
};

const FONT = "'Plus Jakarta Sans', 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif";
const FONT_SERIF = "'Playfair Display', Georgia, 'Times New Roman', serif";

function Chip({ children, tone = "default" }) {
  const tones = {
    default: { bg: C.line2, color: C.sub, border: C.line },
    accent: { bg: C.accentSoft, color: C.accentDeep, border: "rgba(237,25,63,0.22)" },
    gold: { bg: C.goldSoft, color: C.gold, border: C.goldLine },
    success: { bg: C.successSoft, color: C.success, border: "rgba(13,130,77,0.2)" },
    warn: { bg: C.warnSoft, color: C.warn, border: "rgba(180,83,9,0.2)" },
    err: { bg: C.errSoft, color: C.err, border: "rgba(220,38,38,0.2)" },
    navy: { bg: C.navy2, color: "#FFE4E8", border: "rgba(255,255,255,0.12)" },
  };
  const t = tones[tone] || tones.default;
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide border transition-all"
      style={{ background: t.bg, color: t.color, borderColor: t.border }}
    >
      {children}
    </span>
  );
}

function BrowserChrome({ url = "economictimes.indiatimes.com/microsites/…", dark = false }) {
  return (
    <div
      className="flex items-center gap-2 px-3 py-2 rounded-t-xl select-none"
      style={{
        background: dark ? C.navy2 : "#F7F3EE",
        borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.08)" : C.line}`
      }}
    >
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#ED193F" }} />
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#C59B27" }} />
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#0D824D" }} />
      <div
        className="ml-2 flex-1 truncate px-3 py-1 rounded-md text-[11px] font-mono flex items-center justify-between"
        style={{
          background: dark ? "#0A0D14" : "#FFFFFF",
          color: dark ? C.faint : C.sub,
          border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : C.line}`,
          boxShadow: "0 1px 2px rgba(0,0,0,0.02)"
        }}
      >
        <span className="truncate">{url}</span>
        <span className="text-[10px] text-emerald-700 font-sans font-semibold flex items-center gap-1.5 shrink-0 bg-emerald-50 px-1.5 py-0.5 rounded">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" /> SSL Secured
        </span>
      </div>
    </div>
  );
}

function Logo({ dark = false, compact = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none group cursor-pointer">
      {/* Official Economic Times Red Monogram Badge with refined gold hairline accent */}
      <div
        className="h-7 px-2 rounded-md flex items-center justify-center font-serif font-black tracking-tight shrink-0 transition-transform group-hover:scale-105 shadow-sm"
        style={{
          background: "linear-gradient(135deg, #D99ACA 0%, #8E568F 100%)",
          color: "#FFFFFF",
          fontSize: 13,
          letterSpacing: "-0.5px",
          border: "1px solid rgba(255, 255, 255, 0.25)",
          boxShadow: "0 2px 8px rgba(196, 122, 184, 0.35)"
        }}
      >
        ET
      </div>
      <div className="flex items-center gap-1.5">
        <span
          className="font-bold tracking-tight transition-colors"
          style={{
            color: dark ? "#FFFFFF" : C.ink,
            fontSize: compact ? 14 : 15.5,
            letterSpacing: "-0.3px"
          }}
        >
          Micromind
        </span>
        <span
          className="text-[9.5px] uppercase font-black tracking-wider px-1.5 py-0.5 rounded shadow-xs"
          style={{
            background: dark ? "rgba(196, 122, 184, 0.25)" : "#FCE7F3",
            color: dark ? "#E8B7DF" : "#7C3A78",
            border: dark ? "1px solid rgba(232, 183, 223, 0.3)" : "1px solid rgba(196, 122, 184, 0.25)"
          }}
        >
          AI
        </span>
      </div>
    </div>
  );
}

function PrimaryButton({ children, onClick, icon: Icon, full, disabled, small, variant = "primary" }) {
  const isAccent = variant === "primary";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-bold transition-all active:scale-[0.98] ${
        full ? "w-full" : ""
      } ${small ? "px-3 py-1.5 text-xs" : "px-4.5 py-2.5 text-sm"}`}
      style={{
        background: disabled
          ? "#D1C7C7"
          : isAccent
          ? "linear-gradient(135deg, #D99ACA 0%, #8E568F 100%)"
          : "linear-gradient(135deg, #0E121A 0%, #1A202C 100%)",
        color: "#fff",
        boxShadow: disabled
          ? "none"
          : isAccent
          ? "0 4px 14px rgba(196, 122, 184, 0.32)"
          : "0 4px 14px rgba(0, 0, 0, 0.25)",
        cursor: disabled ? "not-allowed" : "pointer",
        border: "1px solid rgba(255, 255, 255, 0.15)",
      }}
      onMouseEnter={(e) =>
        !disabled &&
        (e.currentTarget.style.background = isAccent
          ? "linear-gradient(135deg, #C47AB8 0%, #7C3A78 100%)"
          : "linear-gradient(135deg, #1A202C 0%, #2D3748 100%)")
      }
      onMouseLeave={(e) =>
        !disabled &&
        (e.currentTarget.style.background = isAccent
          ? "linear-gradient(135deg, #D99ACA 0%, #8E568F 100%)"
          : "linear-gradient(135deg, #0E121A 0%, #1A202C 100%)")
      }
    >
      {Icon && <Icon size={small ? 13 : 15} className="shrink-0" />}
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, icon: Icon, small, active, full }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl font-semibold transition-all active:scale-[0.98] ${
        full ? "w-full" : ""
      } ${small ? "px-2.5 py-1.5 text-xs" : "px-3.5 py-2 text-sm"}`}
      style={{
        color: active ? C.accent : C.sub,
        background: active ? C.accentSoft : "#FFFFFF",
        border: `1px solid ${active ? "rgba(237, 25, 63, 0.35)" : C.line}`,
        boxShadow: "0 1px 2px rgba(0, 0, 0, 0.03)"
      }}
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.color = C.accent;
          e.currentTarget.style.background = C.accentSoft;
          e.currentTarget.style.borderColor = "rgba(237, 25, 63, 0.3)";
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.color = C.sub;
          e.currentTarget.style.background = "#FFFFFF";
          e.currentTarget.style.borderColor = C.line;
        }
      }}
    >
      {Icon && <Icon size={14} />}
      {children}
    </button>
  );
}

/* ---------------------------------------------------------------
   PORTAL WORDMARK — reproduces the real ET-network logo lockups
----------------------------------------------------------------- */
function PortalWordmark({ p, compact = false }) {
  const nameSize = compact ? "text-[13px]" : "text-[15px]";

  if (p?.badge === "toi") {
    return (
      <div className="flex items-center gap-2">
        <span className="px-2 py-0.5 rounded text-[12px] font-extrabold text-white tracking-wide shadow-xs" style={{ background: "#ED193F" }}>TOI</span>
      </div>
    );
  }
  if (p?.badge === "learn") {
    return (
      <div className="flex items-center gap-1.5">
        <span className={`font-extrabold ${nameSize}`} style={{ color: "#161616" }}>TIMES</span>
        <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold text-white shadow-xs" style={{ background: "#EA5FA0" }}>LEARN</span>
      </div>
    );
  }
  if (p?.badge === "growfast") {
    return (
      <div>
        <span className={`font-bold ${nameSize}`} style={{ color: "#2F5CFF" }}>Grow Fast</span>
      </div>
    );
  }
  if (p?.badge === "techgig") {
    return <span className={`font-extrabold tracking-tight ${nameSize}`} style={{ color: "#111827" }}>TECHGIG</span>;
  }
  if (p?.badge === "brandequity") {
    return (
      <div className="flex items-center gap-1.5">
        <span className="px-1.5 py-0.5 rounded text-[10px] font-black text-white shrink-0 shadow-xs" style={{ background: "#ED193F" }}>ET</span>
        <span className={`italic font-semibold ${nameSize}`} style={{ color: "#D6336C", fontFamily: FONT_SERIF }}>{p.name}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5 min-w-0">
      <span className="px-1.5 py-0.5 rounded text-[10px] font-black text-white shrink-0 shadow-xs" style={{ background: "#ED193F" }}>ET</span>
      <span
        className={`${nameSize} font-bold truncate tracking-tight`}
        style={{ color: "#161616", fontFamily: p?.font === "sans" ? FONT : FONT_SERIF }}
      >
        {p?.name || "The Economic Times"}
      </span>
    </div>
  );
}

/* ---------------------------------------------------------------
   SAMPLE DATA & PORTALS
----------------------------------------------------------------- */
const PORTAL_CATEGORIES = ["All", "Business", "Technology", "Finance", "Education", "Healthcare", "Lifestyle", "News", "B2B"];

function slugifyPortal(name) {
  if (!name) return "portal";
  return name.toLowerCase().replace(/\.(com|in)$/, "").replace(/[^a-z0-9]+/g, "");
}

export function getPortalDisplayName(portal) {
  if (!portal) return "The Economic Times";
  const name = typeof portal === "string" ? portal : (portal.name || "");
  if (!name) return "The Economic Times";
  if (name.startsWith("ET ")) return name;
  if (name.includes("CIO")) return "ET CIO";
  if (name.includes("BFSI")) return "ET BFSI";
  if (name.includes("Healthworld")) return "ET Healthworld";
  if (name.includes("BrandEquity")) return "ET BrandEquity";
  if (name.includes("Auto")) return "ET Auto";
  if (name.includes("HRWorld")) return "ET HRWorld";
  if (name.includes("Telecom")) return "ET Telecom";
  if (name.includes("Energyworld")) return "ET Energyworld";
  if (name.includes("Retail")) return "ET Retail";
  if (name.includes("Realty")) return "ET Realty";
  if (name.includes("CFO")) return "ET CFO";
  if (name.includes("CISO")) return "ET CISO";
  if (name.includes("Government")) return "ET Government";
  if (name.includes("Hospitality")) return "ET Hospitality";
  if (name.includes("Legal")) return "ET Legal";
  return name.replace(/\.(com|in)$/i, "");
}

const PORTALS = [
  { name: "CIO | EMEA", category: "Technology", subtitle: "Europe, Middle East and Africa" },
  { name: "Entrepreneur.com", category: "Business" },
  { name: "ElectronicsWorld", category: "Technology" },
  { name: "SportsWorld.com", category: "Lifestyle" },
  { name: "Facilities", category: "B2B" },
  { name: "WasteManagement", category: "B2B" },
  { name: "Packaging", category: "B2B" },
  { name: "Defence.com", category: "B2B" },
  { name: "Datacenters.com", category: "Technology" },
  { name: "Workplace.com", category: "Business" },
  { name: "Startup.com", category: "Business" },
  { name: "FoodWorld", category: "B2B" },
  { name: "Climate", category: "B2B" },
  { name: "GeoSpatial", category: "Technology" },
  { name: "DronesWorld", category: "Technology" },
  { name: "JewelleryWorld", category: "B2B" },
  { name: "ConstructionWorld", category: "B2B" },
  { name: "MachineTools", category: "B2B" },
  { name: "Retail.com", category: "Business", popular: true },
  { name: "Auto", category: "Business", subtitle: "The Most Trusted News & Knowledge Platform" },
  { name: "Healthworld.com", category: "Healthcare", popular: true },
  { name: "Telecom.com", category: "Technology" },
  { name: "Energyworld.com", category: "Business" },
  { name: "CIO.com", category: "Technology", popular: true },
  { name: "Realty.com", category: "Business" },
  { name: "BrandEquity.com", category: "Business", badge: "brandequity" },
  { name: "CFO.com", category: "Finance", recent: true },
  { name: "CISO.in", category: "Technology" },
  { name: "BFSI", category: "Finance", font: "sans", popular: true },
  { name: "Government", category: "B2B", font: "sans", subtitle: "Your Exclusive e-Governance Source" },
  { name: "HospitalityWorld.com", category: "Business", font: "sans" },
  { name: "Textile", category: "B2B" },
  { name: "Safety.com", category: "B2B" },
  { name: "Salon.com", category: "Lifestyle" },
  { name: "HRWorld", category: "Business", popular: true },
  { name: "LegalWorld.com", category: "B2B" },
  { name: "TravelWorld.com", category: "Lifestyle" },
  { name: "Masterclass", category: "Education" },
  { name: "Infra.com", category: "B2B" },
  { name: "The Economic Times", category: "News", subtitle: "Business Verticals" },
  { name: "CIO | SEA", category: "Technology", subtitle: "Southeast Asia" },
  { name: "HRWorld", category: "Business", subtitle: "Southeast Asia" },
  { name: "HRWorld", category: "Business", subtitle: "Europe, Middle East and Africa" },
  { name: "Education.com", category: "Education", recent: true },
  { name: "TIMES LEARN", category: "Education", badge: "learn", font: "sans" },
  { name: "Energyworld", category: "Business", subtitle: "Middle East and Africa" },
  { name: "Manufacturing", category: "B2B" },
  { name: "TOI", category: "News", badge: "toi", font: "sans" },
  { name: "Pharma.com", category: "Healthcare" },
  { name: "Grow Fast", category: "Business", badge: "growfast", font: "sans", subtitle: "with THE TIMES OF INDIA" },
  { name: "GCCWorld.com", category: "B2B" },
  { name: "EnterpriseAI.com", category: "Technology", recent: true },
  { name: "SupplyChain", category: "B2B", font: "sans" },
  { name: "CryptoWorld.com", category: "Finance" },
  { name: "Chemicals.in", category: "B2B" },
  { name: "Sustainability.com", category: "B2B" },
  { name: "Agriculture.com", category: "B2B" },
  { name: "TECHGIG", category: "Technology", badge: "techgig", font: "sans", subtitle: "Building India's tech AI talent ecosystem" },
].map((p, i) => ({
  id: i,
  badge: "et",
  font: "serif",
  subtitle: "From The Economic Times",
  popular: false,
  recent: false,
  ...p,
}));

const TEMPLATES = [
  { id: 1, name: "Summit Spotlight", type: "Lead Gen", tag: "Recommended", grad: ["#2F5CFF", "#7A4FE0"], briefTemplate: "ai-cloud-summit" },
  { id: 2, name: "Insight Report", type: "IP", tag: "Trending", grad: ["#12946B", "#0E9AA7"], briefTemplate: "healthtech-innovations" },
  { id: 3, name: "Client Showcase", type: "Client", tag: null, grad: ["#B5730A", "#C4372F"], briefTemplate: "saas-growth-playbook" },
  { id: 4, name: "Research Digest", type: "IP", tag: "Trending", grad: ["#1B2A57", "#2F5CFF"], briefTemplate: "bfsi-fintech-forum" },
  { id: 5, name: "Campaign Launch", type: "Client", tag: "Recommended", grad: ["#C4372F", "#7A4FE0"], briefTemplate: "ev-clean-mobility" },
  { id: 6, name: "Webinar Capture", type: "Lead Gen", tag: null, grad: ["#0E9AA7", "#12946B"], briefTemplate: "ai-cloud-summit" },
];

const AI_RECOMMENDED = [
  { id: "ai-r1", name: "Modern Enterprise", match: 98, style: "Corporate", pages: 6, type: "Client", badge: "Best Match", grad: ["#2F5CFF", "#1B2A57"], briefTemplate: "ai-cloud-summit" },
  { id: "ai-r2", name: "Executive Insight", match: 95, style: "Editorial", pages: 6, type: "IP", badge: "Best for Editorial", grad: ["#12946B", "#0E9AA7"], briefTemplate: "healthtech-innovations" },
  { id: "ai-r3", name: "Signal Conversion", match: 93, style: "Bold", pages: 6, type: "Lead Gen", badge: "Best for Conversion", grad: ["#C4372F", "#B5730A"], briefTemplate: "saas-growth-playbook" },
  { id: "ai-r4", name: "Quiet Premium", match: 90, style: "Minimal", pages: 6, type: "Client", badge: "Best Responsive Design", grad: ["#1B2A57", "#7A4FE0"], briefTemplate: "bfsi-fintech-forum" },
  { id: "ai-r5", name: "Data Forward", match: 89, style: "Data-driven", pages: 8, type: "IP", badge: "Trending", grad: ["#0E9AA7", "#2F5CFF"], briefTemplate: "ev-clean-mobility" },
  { id: "ai-r6", name: "Corporate Standard", match: 87, style: "Professional", pages: 6, type: "Client", badge: "Best for Corporate", grad: ["#B5730A", "#C4372F"], briefTemplate: "ai-cloud-summit" },
];

const GEN_AI_STEPS = [
  { label: "Analyzing content brief & strategic narrative", detail: "Extracting title, pillars, stats, and speaker roster" },
  { label: "Harmonizing portal brand tokens & typography", detail: "Applying responsive design grid and color palette" },
  { label: "Composing high-hierarchy PPT presentation slides", detail: "Synthesizing Hero, Overview, Metrics, Pillars & Lead Form" },
  { label: "Generating ready-to-edit interactive components", detail: "Configuring editable cards, stat counters, and RSVP fields" },
  { label: "Optimizing multi-device layouts & visual polish", detail: "Finalizing spacing tokens and packaging for PPT editor" }
];

/* ---------------------------------------------------------------
   INTERACTIVE ECONOMIC TIMES LIVE BACKGROUND
   Particle canvas + Cursor-reactive constellation + Ambient gradient mesh
----------------------------------------------------------------- */
function InteractiveETBackground({ mousePos }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle nodes: financial / telemetry data nodes in ET theme
    const count = Math.min(Math.floor((width * height) / 26000), 52);
    const particles = [];

    const palette = [
      { r: 237, g: 25, b: 63 },   // ET Crimson
      { r: 197, g: 155, b: 39 },  // Markets Gold
      { r: 245, g: 205, b: 120 }, // Soft Gold
      { r: 255, g: 255, b: 255 }, // Crisp White
    ];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1.2,
        color: palette[Math.floor(Math.random() * palette.length)],
        baseAlpha: Math.random() * 0.45 + 0.2,
        pulseSpeed: Math.random() * 0.025 + 0.015,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // Subtle editorial / financial terminal grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 90;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        // Wrap edges
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Gentle interactive mouse repel / nudge
        if (mousePos && mousePos.x >= 0) {
          const dx = p.x - mousePos.x;
          const dy = p.y - mousePos.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130 && dist > 0) {
            const force = (130 - dist) / 130 * 0.6;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }

        const pulse = Math.sin(frame * p.pulseSpeed + p.pulseOffset);
        const alpha = Math.max(0.12, p.baseAlpha + pulse * 0.18);

        // Particle soft radial halo
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.8);
        halo.addColorStop(0, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha})`);
        halo.addColorStop(1, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.8, 0, Math.PI * 2);
        ctx.fill();

        // Particle core
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${Math.min(1, alpha + 0.35)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles with delicate hairlines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);

          if (dist < 115) {
            const lineAlpha = (1 - dist / 115) * 0.16;
            ctx.strokeStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connect particles to mouse cursor with ET Crimson / Gold beam
        if (mousePos && mousePos.x >= 0) {
          const mdist = Math.hypot(p.x - mousePos.x, p.y - mousePos.y);
          if (mdist < 170) {
            const mAlpha = (1 - mdist / 170) * 0.4;
            ctx.strokeStyle = `rgba(237, 25, 63, ${mAlpha})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mousePos.x, mousePos.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [mousePos]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ opacity: 0.95 }}
    />
  );
}

/* ---------------------------------------------------------------
   SCREEN 1: LOGIN — THE ECONOMIC TIMES EXECUTIVE PORTAL
   Live interactive background, market ticker, and glassmorphic SSO
----------------------------------------------------------------- */
function LoginScreen({ onContinue, onAccessRequest, onQuickStart }) {
  const [email, setEmail] = React.useState("");
  const [activeVertical, setActiveVertical] = React.useState("ET Prime");

  const etVerticals = [
    { name: "ET Prime", tag: "Intelligence" },
    { name: "ET Tech", tag: "AI & Startups" },
    { name: "ET BFSI", tag: "Fintech & Banking" },
    { name: "ET CIO", tag: "Enterprise IT" },
    { name: "ET Energy", tag: "Renewables" },
    { name: "ET Auto", tag: "EV & Mobility" },
  ];

  const isETDomain = email.includes("@") && (
    email.toLowerCase().endsWith("@indiatimes.co.in") ||
    email.toLowerCase().endsWith("@indiatimes.com") ||
    email.toLowerCase().endsWith("@economictimes.com") ||
    email.toLowerCase().endsWith("@timesinternet.in") ||
    email.toLowerCase().endsWith("@timesgroup.com")
  );

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col justify-between select-none"
      style={{ fontFamily: FONT, background: C.bg }}
    >
      {/* Subtle warm tinted atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 70% 60% at 15% 50%, rgba(237,25,63,0.042) 0%, transparent 65%),
            radial-gradient(ellipse 55% 45% at 85% 80%, rgba(197,155,39,0.038) 0%, transparent 60%),
            radial-gradient(ellipse 40% 35% at 80% 10%, rgba(237,25,63,0.022) 0%, transparent 55%)
          `,
        }}
      />

      {/* Fine editorial grid */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: "linear-gradient(rgba(17,24,39,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(17,24,39,0.018) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Main two-column layout */}
      <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-6 md:px-10 py-8 md:py-12 flex flex-col md:flex-row items-center justify-between gap-12">

        {/* ── LEFT: EDITORIAL HERO ── */}
        <div className="flex-1 max-w-[580px] flex flex-col gap-7 text-left">

          <Logo />

          {/* Enterprise badge */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase w-fit"
            style={{ background: C.goldSoft, color: C.gold, border: `1px solid ${C.goldLine}` }}
          >
            <Award size={12} style={{ color: C.gold }} />
            The Economic Times Enterprise Suite
          </div>

          {/* Headline */}
          <div>
            <h1
              className="leading-[1.18] mb-4"
              style={{
                fontFamily: FONT_SERIF,
                fontSize: "clamp(1.9rem, 3.8vw, 3rem)",
                fontWeight: 700,
                color: C.ink,
                letterSpacing: "-0.02em",
              }}
            >
              Turn Executive Briefs into{" "}
              <span style={{ color: C.accent }}>Publication-Grade&nbsp;Microsites</span>{" "}
              in Seconds.
            </h1>
            <p
              className="text-sm md:text-[15px] leading-relaxed"
              style={{ color: C.sub, maxWidth: "48ch" }}
            >
              Built exclusively for The Economic Times and Times Internet networks.
              Synthesize summits, conclaves, brand campaigns, and thought-leadership
              whitepapers into interactive slide-structured digital experiences.
            </p>
          </div>

          {/* Vertical pill selector */}
          <div>
            <span
              className="text-[10.5px] font-bold uppercase tracking-widest block mb-2.5"
              style={{ color: C.faint }}
            >
              Select Vertical to Preview Architecture:
            </span>
            <div className="flex flex-wrap gap-2">
              {etVerticals.map((v) => (
                <button
                  key={v.name}
                  onClick={() => setActiveVertical(v.name)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                  style={
                    activeVertical === v.name
                      ? { background: C.accent, color: "#FFF", border: `1px solid ${C.accent}`, boxShadow: "0 2px 8px rgba(237,25,63,0.22)" }
                      : { background: C.surface, color: C.sub, border: `1px solid ${C.line}` }
                  }
                  onMouseEnter={(e) => {
                    if (activeVertical !== v.name) {
                      e.currentTarget.style.borderColor = C.accentBorder;
                      e.currentTarget.style.color = C.accent;
                      e.currentTarget.style.background = C.accentSoft;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeVertical !== v.name) {
                      e.currentTarget.style.borderColor = C.line;
                      e.currentTarget.style.color = C.sub;
                      e.currentTarget.style.background = C.surface;
                    }
                  }}
                >
                  <span>{v.name}</span>
                  <span
                    className="text-[10px] font-normal"
                    style={{ color: activeVertical === v.name ? "rgba(255,255,255,0.72)" : C.faint }}
                  >
                    · {v.tag}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Metrics strip */}
          <div className="grid grid-cols-3 gap-3 pt-5" style={{ borderTop: `1px solid ${C.line}` }}>
            {[
              { val: "50+", label: "ET Portals & Media Hubs", accent: C.ink },
              { val: "< 2s", label: "AI Design Spec Engine", accent: C.accent },
              { val: "100%", label: "Slide-Level PPT Editable", accent: C.gold },
            ].map(({ val, label, accent }) => (
              <div
                key={label}
                className="p-4 rounded-2xl cursor-default transition-all"
                style={{ background: C.surface, border: `1px solid ${C.line}`, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = C.accentBorder;
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(237,25,63,0.07)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = C.line;
                  e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)";
                }}
              >
                <div className="text-2xl lg:text-3xl font-black mb-0.5" style={{ fontFamily: FONT_SERIF, color: accent }}>
                  {val}
                </div>
                <div className="text-[11px] font-medium" style={{ color: C.faint }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: LOGIN CARD ── */}
        <div className="w-full max-w-[420px] shrink-0">
          <div
            className="relative rounded-2xl p-8 overflow-hidden"
            style={{
              background: C.surface,
              border: `1px solid ${C.line}`,
              boxShadow: "0 4px 32px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)",
            }}
          >
            {/* Crimson-to-gold top accent rule */}
            <div
              className="absolute top-0 left-0 right-0"
              style={{ height: "3px", background: `linear-gradient(90deg, ${C.accent} 0%, ${C.accentDeep} 55%, ${C.gold} 100%)` }}
            />

            {/* Header row */}
            <div className="flex items-center justify-between mb-2 mt-1">
              <h2 className="text-[22px] font-bold tracking-tight" style={{ fontFamily: FONT_SERIF, color: C.ink }}>
                Executive Access
              </h2>
              <span
                className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                style={{ background: C.accentSoft, color: C.accentDeep, border: `1px solid ${C.accentBorder}` }}
              >
                ET Internal
              </span>
            </div>

            <p className="text-[13px] mb-6 leading-relaxed" style={{ color: C.sub }}>
              Sign in with your official corporate credentials or launch direct prompt creation.
            </p>

            {/* Quick demo pills */}
            <div className="mb-5">
              <span
                className="text-[10px] uppercase font-bold tracking-widest block mb-2 flex items-center gap-1"
                style={{ color: C.faint }}
              >
                <MousePointer2 size={10} style={{ color: C.accent }} />
                Quick Demo One-Click Fill:
              </span>
              <div className="flex gap-2">
                {[
                  { label: "editor@economictimes.com", val: "editor@economictimes.com", hoverBg: C.accentSoft, hoverBorder: C.accentBorder, hoverColor: C.accent },
                  { label: "cxo@timesinternet.in", val: "cxo@timesinternet.in", hoverBg: C.goldSoft, hoverBorder: C.goldLine, hoverColor: C.gold },
                ].map(({ label, val, hoverBg, hoverBorder, hoverColor }) => (
                  <button
                    key={val}
                    onClick={() => setEmail(val)}
                    className="flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all truncate text-left"
                    style={{ background: C.bg, color: C.sub, border: `1px solid ${C.line}` }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = hoverBg;
                      e.currentTarget.style.borderColor = hoverBorder;
                      e.currentTarget.style.color = hoverColor;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = C.bg;
                      e.currentTarget.style.borderColor = C.line;
                      e.currentTarget.style.color = C.sub;
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Email input */}
            <div className="mb-5">
              <label
                className="text-[11px] font-bold mb-1.5 block uppercase tracking-widest flex items-center justify-between"
                style={{ color: C.ink }}
              >
                <span>Official Corporate Email</span>
                {isETDomain && (
                  <span className="text-[10px] font-medium flex items-center gap-1 normal-case tracking-normal" style={{ color: C.success }}>
                    <CheckCircle2 size={11} /> verified domain
                  </span>
                )}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. editor@indiatimes.co.in"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{
                  background: C.bg,
                  border: `1.5px solid ${C.line}`,
                  color: C.ink,
                  boxShadow: "inset 0 1px 2px rgba(0,0,0,0.03)",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = C.accent;
                  e.target.style.boxShadow = `0 0 0 3px ${C.accentSoft}, inset 0 1px 2px rgba(0,0,0,0.03)`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = C.line;
                  e.target.style.boxShadow = "inset 0 1px 2px rgba(0,0,0,0.03)";
                }}
              />
            </div>

            {/* Primary actions */}
            <div className="space-y-3">
              <PrimaryButton full onClick={onContinue}>
                Continue to Microsite Setup
              </PrimaryButton>

              {onQuickStart && (
                <button
                  onClick={onQuickStart}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all active:scale-[0.98]"
                  style={{ background: C.goldSoft, color: C.gold, border: `1px solid ${C.goldLine}` }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#FEF3CC"; e.currentTarget.style.borderColor = C.gold; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = C.goldSoft; e.currentTarget.style.borderColor = C.goldLine; }}
                >
                  <Sparkles size={13} style={{ color: C.accent }} />
                  Direct Launch: Prompt to Microsite AI
                </button>
              )}
            </div>

            {/* OR divider */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px" style={{ background: C.line }} />
              <span className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: C.faint }}>or</span>
              <div className="flex-1 h-px" style={{ background: C.line }} />
            </div>

            {/* SSO */}
            <button
              onClick={onAccessRequest}
              className="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-xl text-xs font-semibold transition-all active:scale-[0.98]"
              style={{ background: C.surface, color: C.sub, border: `1px solid ${C.line}`, boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.accentBorder; e.currentTarget.style.color = C.accent; e.currentTarget.style.background = C.accentSoft; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.line; e.currentTarget.style.color = C.sub; e.currentTarget.style.background = C.surface; }}
            >
              <Globe size={15} style={{ color: C.accent }} />
              Access request
            </button>

            {/* Security note */}
            <div
              className="mt-6 pt-4 flex items-center justify-center gap-2 text-[11px] text-center"
              style={{ borderTop: `1px solid ${C.line2}`, color: C.faint }}
            >
              <ShieldCheck size={13} style={{ color: C.success }} className="shrink-0" />
              <span>TLS 1.3 encrypted · Restricted to authorized Times Network domains</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        className="relative z-20 px-8 py-3 flex flex-wrap items-center justify-between text-[11px] shrink-0"
        style={{ borderTop: `1px solid ${C.line}`, background: C.surface, color: C.faint }}
      >
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5" style={{ color: C.sub }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: C.success }} />
            ET Design System &amp; CDN: Active
          </span>
          <span className="hidden sm:inline" style={{ color: C.line }}>|</span>
          <span className="hidden sm:inline" style={{ color: C.faint }}>Times Internet Digital Experience Platform</span>
        </div>
        <span
          className="font-mono text-[10px] px-2 py-0.5 rounded"
          style={{ background: C.goldSoft, color: C.gold, border: `1px solid ${C.goldLine}` }}
        >
          v2.5 Production Build
        </span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   ACCESS REQUEST SCREEN — MULTI-PORTAL ACCESS WORKFLOW
----------------------------------------------------------------- */
function AccessRequestScreen({ onBack }) {
  const [query, setQuery] = useState("");
  const [selectedPortals, setSelectedPortals] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const filteredPortals = PORTALS.filter((item) => {
    const searchText = `${item.name} ${item.category} ${item.subtitle || ""}`.toLowerCase();
    return searchText.includes(query.toLowerCase());
  });

  const togglePortal = (portal) => {
    setSelectedPortals((current) => current.some((item) => item.name === portal.name)
      ? current.filter((item) => item.name !== portal.name)
      : [...current, portal]
    );
    setSubmitted(false);
  };

  const submitRequest = () => {
    if (!selectedPortals.length) return;
    const request = {
      id: `access-${Date.now()}`,
      portals: selectedPortals.map((portal) => portal.name),
      status: "Pending",
      requestedAt: new Date().toISOString(),
    };
    try {
      const saved = JSON.parse(localStorage.getItem("et-access-requests") || "[]");
      localStorage.setItem("et-access-requests", JSON.stringify([request, ...saved]));
    } catch (_) {}
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: FONT, background: C.bg }}>
      <header className="flex items-center justify-between px-6 md:px-10 py-4 bg-white border-b" style={{ borderColor: C.line }}>
        <Logo />
        <GhostButton icon={ArrowLeft} onClick={onBack}>Back to Login</GhostButton>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 md:px-10 py-10 md:py-14">
        <div className="max-w-3xl mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest" style={{ color: C.accentDeep, background: C.accentSoft, border: `1px solid ${C.accentBorder}` }}>
            <ShieldCheck size={12} /> Employee access
          </span>
          <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-3" style={{ fontFamily: FONT_SERIF, color: C.ink }}>
            Request portal access
          </h1>
          <p className="text-sm leading-relaxed" style={{ color: C.sub }}>
            Select one or more portals you need access to. Your request will be reviewed by the relevant portal owners.
          </p>
        </div>

        {submitted ? (
          <div className="max-w-2xl rounded-2xl p-8 md:p-10 text-center bg-white border" style={{ borderColor: C.line, boxShadow: "0 8px 30px rgba(0,0,0,0.05)" }}>
            <div className="mx-auto mb-4 w-14 h-14 rounded-full flex items-center justify-center" style={{ background: C.successSoft, color: C.success }}>
              <CheckCircle2 size={28} />
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: C.ink, fontFamily: FONT_SERIF }}>Access request submitted</h2>
            <p className="text-sm leading-relaxed mb-6" style={{ color: C.sub }}>
              Your request for {selectedPortals.length} portal{selectedPortals.length === 1 ? "" : "s"} has been sent for review.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-7">
              {selectedPortals.map((portal) => <span key={portal.name} className="px-3 py-1.5 rounded-full text-xs font-semibold" style={{ color: C.accentDeep, background: C.accentSoft }}>{getPortalDisplayName(portal)}</span>)}
            </div>
            <GhostButton onClick={() => { setSelectedPortals([]); setSubmitted(false); }}>Submit another request</GhostButton>
          </div>
        ) : (
          <div className="rounded-2xl bg-white border overflow-hidden" style={{ borderColor: C.line, boxShadow: "0 8px 30px rgba(0,0,0,0.05)" }}>
            <div className="p-5 md:p-6 border-b" style={{ borderColor: C.line }}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold" style={{ color: C.ink }}>Choose portals</h2>
                  <p className="text-xs mt-1" style={{ color: C.sub }}>You can select multiple portals in one request.</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold" style={{ color: C.accentDeep, background: C.accentSoft }}>
                  <Check size={14} /> {selectedPortals.length} selected
                </div>
              </div>
              <div className="relative mt-5">
                <Search size={15} className="absolute left-3 top-3" style={{ color: C.faint }} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search portals"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg text-sm outline-none"
                  style={{ background: C.bg, color: C.ink, border: `1px solid ${C.line}` }}
                />
              </div>
            </div>

            <div className="p-5 md:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[500px] overflow-y-auto">
              {filteredPortals.map((portal) => {
                const isSelected = selectedPortals.some((item) => item.name === portal.name);
                return (
                  <button
                    key={`${portal.name}-${portal.subtitle || "default"}`}
                    onClick={() => togglePortal(portal)}
                    className="flex items-start gap-3 text-left p-4 rounded-xl transition-all"
                    style={{
                      background: isSelected ? C.accentSoft : C.bg,
                      color: C.ink,
                      border: `1px solid ${isSelected ? C.accent : C.line}`,
                      boxShadow: isSelected ? `0 0 0 2px ${C.accentSoft}` : "none",
                    }}
                  >
                    <span className="mt-0.5 w-5 h-5 shrink-0 rounded-md flex items-center justify-center" style={{ background: isSelected ? C.accent : C.surface, color: isSelected ? "#FFF" : C.faint, border: `1px solid ${isSelected ? C.accent : C.line}` }}>
                      {isSelected && <Check size={13} />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold truncate">{getPortalDisplayName(portal)}</span>
                      <span className="block text-[11px] mt-1 truncate" style={{ color: C.sub }}>{portal.subtitle || portal.category}</span>
                    </span>
                  </button>
                );
              })}
              {!filteredPortals.length && <p className="col-span-full py-8 text-center text-sm" style={{ color: C.sub }}>No portals match your search.</p>}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 md:px-6 py-4 border-t" style={{ borderColor: C.line, background: C.bg }}>
              <span className="text-xs" style={{ color: C.sub }}>{selectedPortals.length ? `${selectedPortals.length} portal${selectedPortals.length === 1 ? "" : "s"} ready to request` : "Select at least one portal to continue"}</span>
              <div className="flex items-center gap-2">
                <GhostButton onClick={onBack}>Cancel</GhostButton>
                <PrimaryButton disabled={!selectedPortals.length} onClick={submitRequest} icon={Send}>Request access</PrimaryButton>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}


/* ---------------------------------------------------------------
   SCREEN 2: MICROSITE TYPE SELECTION — WHITE EXECUTIVE THEME
----------------------------------------------------------------- */
function TypeSelectScreen({ onBack, onContinue, onOpenConvertModal }) {
  const [sel, setSel] = useState("ip");
  const cards = [
    { key: "ip", title: "IP & Thought Leadership", icon: Sparkles, desc: "Showcase intellectual property, research, industry whitepapers, and flagship summit conclaves.", badge: "Most Popular" },
    { key: "client", title: "Client & Brand Campaign", icon: Users, desc: "A branded microsite built for a specific enterprise client, flagship product launch, or sponsorship." },
    { key: "leadgen", title: "Lead Generation & Events", icon: TrendingUp, desc: "A high-conversion microsite designed to capture VIP registrations, demo requests, or attendee RSVPs." },
    { key: "convert", title: "Convert Figma / Lovable Design", icon: Figma, desc: "Import an existing Figma URL or Lovable design link and convert it into 100% editable presentation slides.", badge: "AI Converter" },
  ];

  return (
    <div className="min-h-screen relative flex flex-col justify-between" style={{ fontFamily: FONT, background: "#FFFFFF" }}>

      {/* HEADER — CLEAN WHITE WITH ET BORDER */}
      <header className="flex items-center justify-between px-8 py-4.5 bg-white border-b shrink-0 z-20" style={{ borderColor: C.line }}>
        <Logo />
        <GhostButton icon={ArrowLeft} onClick={onBack}>
          Back to Login
        </GhostButton>
      </header>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-5xl mx-auto px-6 py-12 flex-1 flex flex-col justify-center w-full">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="text-xs font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full"
            style={{ background: C.accentSoft, color: C.accentDeep, border: "1px solid rgba(237,25,63,0.2)" }}
          >
            STEP 1 OF 4
          </span>
          <span className="text-xs text-slate-500 font-medium">Microsite Strategy Archetype</span>
        </div>
        
        <h1 className="text-3xl lg:text-4xl font-bold mb-8 text-slate-900 font-et-serif tracking-tight">
          What type of microsite are you creating?
        </h1>

        {/* 4 STRATEGY CARDS — WHITE CARDS WITH THIN GOLDEN OUTLINE & ET THEME */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((c) => {
            const isSelected = sel === c.key;
            const Icon = c.icon;
            return (
              <button
                key={c.key}
                onClick={() => setSel(c.key)}
                className={`group text-left p-6 rounded-2xl transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#FEF9EE]/30 border-2 border-[#C59B27] ring-2 ring-[#C59B27]/25 shadow-lg -translate-y-1"
                    : "bg-white border border-[#E6CA85]/80 hover:border-[#C59B27] hover:bg-[#FEF9EE]/15 hover:shadow-md hover:-translate-y-0.5"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all ${
                        isSelected
                          ? "bg-[#ED193F] text-white border-[#ED193F] shadow-xs"
                          : "bg-[#FEF2F4] text-[#ED193F] border-[#FCD5DC] group-hover:bg-[#ED193F] group-hover:text-white group-hover:border-[#ED193F]"
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                    {c.badge && (
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shadow-2xs ${
                          c.badge === "Most Popular"
                            ? "bg-[#FEF9EE] text-[#9E0022] border-[#E6CA85]"
                            : "bg-[#FEF2F4] text-[#ED193F] border-[#FCD5DC]"
                        }`}
                      >
                        {c.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`text-base font-bold leading-snug font-et-serif transition-colors ${isSelected ? "text-[#9E0022]" : "text-slate-900 group-hover:text-[#ED193F]"}`}>
                      {c.title}
                    </h3>
                    {isSelected && (
                      <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 ml-2 bg-[#ED193F] text-white shadow-xs">
                        <Check size={12} strokeWidth={3} />
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600 font-normal">{c.desc}</p>
                </div>

                {c.key === "convert" && (
                  <div className="mt-4 pt-3 border-t border-[#EADFD5] flex items-center justify-between text-[11.5px] font-bold text-[#ED193F]">
                    <span className="flex items-center gap-1.5"><UploadCloud size={13} /> Instant Link Parser</span>
                    <span className="underline">Convert URL →</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* BOTTOM ACTION BAR — CLEAR PRIMARY CTA */}
        <div className="mt-10 flex items-center justify-end pt-6 border-t pb-16" style={{ borderColor: C.line }}>
          <PrimaryButton
            disabled={!sel}
            onClick={() => onContinue(sel)}
            icon={ChevronRight}
          >
            Select portal
          </PrimaryButton>
        </div>
      </div>

      {/* FOOTER */}
      <div className="py-4 text-center text-[11px] text-slate-500 border-t bg-[#FBF8F5]" style={{ borderColor: C.line }}>
        ET Micromind Engine · The Economic Times Enterprise Platform
      </div>
    </div>
  );
}


/* ---------------------------------------------------------------
   SCREEN 3: PORTAL SELECTION
----------------------------------------------------------------- */
function PortalSelectScreen({ onBack, onContinue }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [view, setView] = useState("grid");
  const [sel, setSel] = useState(23); // default to CIO.com

  const filtered = PORTALS.filter(
    (p) => (cat === "All" || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase())
  );
  const popular = PORTALS.filter((p) => p.popular);

  const Card = ({ p }) => (
    <button
      onClick={() => setSel(p.id)}
      className="text-left p-4 rounded-xl transition-all flex flex-col justify-between et-card-hover"
      style={{
        background: "#FFFFFF",
        border: `1.5px solid ${sel === p.id ? C.accent : C.line}`,
        boxShadow: sel === p.id ? "0 4px 16px rgba(237,25,63,0.18)" : "0 1px 3px rgba(0,0,0,0.03)",
        minHeight: 100,
      }}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <PortalWordmark p={p} compact />
        {sel === p.id && (
          <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 shadow-xs" style={{ background: C.accent }}>
            <Check size={11} color="#fff" strokeWidth={3} />
          </span>
        )}
      </div>
      {p.subtitle && <p className="text-[11px] leading-snug mb-2" style={{ color: C.faint }}>{p.subtitle}</p>}
      <div className="flex items-center justify-between mt-auto pt-1">
        <Chip>{p.category}</Chip>
        {p.popular && (
          <span className="text-[10px] font-bold text-[#C59B27] bg-[#FEF9EE] border border-[#E6CA85] px-2 py-0.5 rounded-full">
            Featured
          </span>
        )}
      </div>
    </button>
  );

  const selectedPortal = PORTALS.find((p) => p.id === sel) || PORTALS[0];

  return (
    <div className="min-h-screen flex flex-col justify-between" style={{ fontFamily: FONT, background: C.bg }}>
      <header className="flex items-center justify-between px-8 py-4 bg-white border-b shrink-0 z-20" style={{ borderColor: C.line }}>
        <Logo />
        <GhostButton icon={ArrowLeft} onClick={onBack}>Back to Type</GhostButton>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-10 flex-1 w-full">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full" style={{ background: C.accentSoft, color: C.accentDeep, border: "1px solid rgba(237,25,63,0.2)" }}>
            STEP 2 OF 4
          </span>
          <span className="text-xs text-slate-400 font-medium">Portal Network Brand Alignment</span>
        </div>
        <h1 className="text-3xl font-bold mb-2 font-et-serif" style={{ color: C.ink }}>Select a Portal Network</h1>
        <p className="text-sm mb-7" style={{ color: C.sub }}>
          Choose from 50 enterprise editorial verticals. The engine dynamically maps typography, color schemes, and header lockups.
        </p>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl flex-1 min-w-[240px] bg-white transition-all shadow-xs" style={{ border: `1px solid ${C.line}` }}>
            <Search size={16} style={{ color: C.faint }} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search portal network (e.g. CIO, BFSI, Auto, Healthworld)…"
              className="outline-none text-sm w-full bg-transparent placeholder-slate-400"
            />
          </div>
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="px-4 py-2.5 rounded-xl text-sm outline-none bg-white font-medium cursor-pointer shadow-xs"
            style={{ border: `1px solid ${C.line}`, color: C.ink }}
          >
            {PORTAL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <div className="flex rounded-xl overflow-hidden bg-white shadow-xs" style={{ border: `1px solid ${C.line}` }}>
            <button onClick={() => setView("grid")} className="p-2.5 transition-colors" style={{ background: view === "grid" ? C.accentSoft : "#fff" }}>
              <LayoutGrid size={16} style={{ color: view === "grid" ? C.accent : C.faint }} />
            </button>
            <button onClick={() => setView("list")} className="p-2.5 transition-colors" style={{ background: view === "list" ? C.accentSoft : "#fff" }}>
              <List size={16} style={{ color: view === "list" ? C.accent : C.faint }} />
            </button>
          </div>
        </div>

        {q === "" && cat === "All" && (
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5" style={{ color: C.ink }}>
              <Star size={13} className="text-[#C59B27] fill-[#C59B27]" /> Featured Flagship Portals
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {popular.map((p) => <Card key={p.id} p={p} />)}
            </div>
          </div>
        )}

        <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: C.ink }}>
          All Portals <span style={{ color: C.faint, fontWeight: 500 }}>({filtered.length})</span>
        </p>
        <div className={view === "grid" ? "grid grid-cols-2 md:grid-cols-4 gap-3" : "flex flex-col gap-2"}>
          {filtered.map((p) => <Card key={p.id} p={p} />)}
        </div>

        <div className="mt-10 p-4 rounded-2xl flex items-center justify-between sticky bottom-6 shadow-2xl z-30 border border-white/10" style={{ background: C.navy, color: "#fff" }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#ED193F]/20 flex items-center justify-center border border-[#ED193F]/30">
              <Globe size={20} className="text-[#FF8599]" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Selected Editorial Portal:</p>
              <p className="text-sm font-bold text-white flex items-center gap-1.5">
                {selectedPortal.name}
                <span className="text-[10px] font-semibold text-[#C59B27] bg-[#FEF9EE] px-1.5 py-0.2 rounded text-slate-900">
                  {selectedPortal.category}
                </span>
              </p>
            </div>
          </div>
          <PrimaryButton onClick={() => onContinue(selectedPortal)} icon={ChevronRight}>
            Continue to AI Generator & Templates
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   MICROSITES LISTING SCREEN (Positioned after Portal, before Template)
----------------------------------------------------------------- */
const INITIAL_MICROSITES_LIST = [
  {
    id: "ms-1",
    title: "ET CIO AI & Cloud Leadership Summit 2026",
    subtitle: "Navigating Enterprise Intelligence & Hybrid Infrastructure",
    portal: "ET CIO",
    portalId: "cio",
    status: "Active",
    date: "Sep 04, 2026",
    views: "14.2K",
    slidesCount: 6,
    colorScheme: { primary: "#ED193F", secondary: "#0B1530", gradient: "linear-gradient(135deg, #0B1530 0%, #1E3A8A 100%)" },
    badge: "ET CIO FLAGSHIP",
    promptBrief: "Create a flagship ET CIO AI & Cloud Summit microsite with executive speakers, agenda timeline, and VIP registration."
  },
  {
    id: "ms-2",
    title: "ET BFSI Digital Banking & Fintech Conclave 2026",
    subtitle: "The Next Era of Open Banking, UPI & Core Transformation",
    portal: "ET BFSI",
    portalId: "bfsi",
    status: "Upcoming",
    date: "Sep 12, 2026",
    views: "8.7K",
    slidesCount: 8,
    colorScheme: { primary: "#1E3A8A", secondary: "#0F172A", gradient: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)" },
    badge: "BFSI CONCLAVE",
    promptBrief: "Build an ET BFSI Digital Banking conclave microsite highlighting fintech innovations, keynote roster, and registration options."
  },
  {
    id: "ms-3",
    title: "ET Healthworld India Healthcare Leadership Awards",
    subtitle: "Celebrating Excellence in Digital Health, MedTech & Clinical Care",
    portal: "ET Healthworld",
    portalId: "healthworld",
    status: "Completed",
    date: "Aug 28, 2026",
    views: "22.5K",
    slidesCount: 5,
    colorScheme: { primary: "#059669", secondary: "#064E3B", gradient: "linear-gradient(135deg, #064E3B 0%, #047857 100%)" },
    badge: "AWARDS NIGHT",
    promptBrief: "Design an ET Healthworld Leadership Awards microsite showcase for award categories, winner spotlights, and gala pass RSVP."
  },
  {
    id: "ms-4",
    title: "ET BrandEquity MarTech & Content Summit",
    subtitle: "Mastering GenAI Hyper-Personalization & Omnichannel Growth",
    portal: "ET BrandEquity",
    portalId: "brandequity",
    status: "Active",
    date: "Sep 01, 2026",
    views: "11.9K",
    slidesCount: 6,
    colorScheme: { primary: "#D97706", secondary: "#78350F", gradient: "linear-gradient(135deg, #78350F 0%, #B45309 100%)" },
    badge: "MARTECH 2026",
    promptBrief: "Develop an ET BrandEquity MarTech summit microsite featuring CMO roundtables, track agendas, and ticket pricing tiers."
  },
  {
    id: "ms-5",
    title: "ET Auto EV Infrastructure & Battery Technology Forum",
    subtitle: "Accelerating Zero-Emission Mobility & Giga-Factory Scaling",
    portal: "ET Auto",
    portalId: "auto",
    status: "Drafts",
    date: "Sep 05, 2026",
    views: "1.4K",
    slidesCount: 4,
    colorScheme: { primary: "#2563EB", secondary: "#1E3A8A", gradient: "linear-gradient(135deg, #172554 0%, #1E40AF 100%)" },
    badge: "AUTO TECH DRAFT",
    promptBrief: "Create an ET Auto EV Forum microsite with clean battery telemetry stats, OEM speaker highlights, and venue details."
  },
  {
    id: "ms-6",
    title: "ET HRWorld Future of Work & Talent Transformation Conclave",
    subtitle: "Empowering Hybrid Workforce Culture & Employee Experience",
    portal: "ET HRWorld",
    portalId: "hrworld",
    status: "Upcoming",
    date: "Sep 20, 2026",
    views: "5.1K",
    slidesCount: 6,
    colorScheme: { primary: "#7C3AED", secondary: "#4C1D95", gradient: "linear-gradient(135deg, #4C1D95 0%, #6D28D9 100%)" },
    badge: "FUTURE WORK",
    promptBrief: "Build an ET HRWorld Future of Work conclave microsite detailing CHRO panels, talent workshops, and registration pass options."
  }
];

function MicrositesListingScreen({
  portal,
  micrositeList = INITIAL_MICROSITES_LIST,
  onBack,
  onContinue,
  onOpenMicrosite,
  onEditMicrosite,
  onDuplicateMicrosite,
  onDeleteMicrosite
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatusTab, setSelectedStatusTab] = useState("All");
  const [selectedPortalFilter, setSelectedPortalFilter] = useState("All Portals");
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [list, setList] = useState(micrositeList);

  useEffect(() => {
    if (micrositeList) {
      setList(micrositeList);
    }
  }, [micrositeList]);

  const PORTAL_FILTER_OPTIONS = useMemo(() => {
    const defaults = [
      "All Portals",
      "ET CIO",
      "ET BFSI",
      "ET Healthworld",
      "ET BrandEquity",
      "ET Auto",
      "ET HRWorld"
    ];
    const activeName = portal ? getPortalDisplayName(portal) : null;
    const dynamicNames = (list || []).map((m) => m.portal).filter(Boolean);
    return Array.from(new Set([...defaults, ...(activeName ? [activeName] : []), ...dynamicNames]));
  }, [list, portal]);

  const STATUS_TABS = [
    { key: "All", label: "All Microsites" },
    { key: "Active", label: "Active" },
    { key: "Upcoming", label: "Upcoming" },
    { key: "Drafts", label: "Drafts" },
    { key: "Completed", label: "Completed" }
  ];

  // Calculate status counts
  const statusCounts = useMemo(() => {
    const counts = { All: list.length, Active: 0, Upcoming: 0, Drafts: 0, Completed: 0 };
    list.forEach((item) => {
      if (counts[item.status] !== undefined) {
        counts[item.status]++;
      }
    });
    return counts;
  }, [list]);

  // Filtered microsites
  const filteredMicrosites = useMemo(() => {
    return list.filter((item) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.portal.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        selectedStatusTab === "All" || item.status === selectedStatusTab;

      const matchesPortal =
        selectedPortalFilter === "All Portals" || item.portal === selectedPortalFilter;

      return matchesSearch && matchesStatus && matchesPortal;
    });
  }, [list, searchQuery, selectedStatusTab, selectedPortalFilter]);

  const handleDuplicate = (item, e) => {
    e?.stopPropagation();
    setActiveMenuId(null);
    const newItem = {
      ...item,
      id: "ms-" + Date.now(),
      title: `${item.title} (Copy)`,
      status: "Drafts",
      date: "Just Now",
      views: "0",
      savedDeck: item.savedDeck ? JSON.parse(JSON.stringify(item.savedDeck)) : null
    };
    setList((prev) => [newItem, ...prev]);
    if (onDuplicateMicrosite) {
      onDuplicateMicrosite(newItem);
    }
  };

  const handleDelete = (id, e) => {
    e?.stopPropagation();
    setActiveMenuId(null);
    setList((prev) => prev.filter((m) => m.id !== id));
    if (onDeleteMicrosite) onDeleteMicrosite(id);
  };

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case "Active":
        return { bg: "#ECFDF5", text: "#047857", border: "#A7F3D0", dot: "#10B981" };
      case "Upcoming":
        return { bg: "#EFF6FF", text: "#1D4ED8", border: "#BFDBFE", dot: "#3B82F6" };
      case "Drafts":
        return { bg: "#FFFBEB", text: "#B45309", border: "#FDE68A", dot: "#F59E0B" };
      case "Completed":
        return { bg: "#F8FAFC", text: "#475569", border: "#E2E8F0", dot: "#94A3B8" };
      default:
        return { bg: "#F1F5F9", text: "#334155", border: "#CBD5E1", dot: "#64748B" };
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between" style={{ fontFamily: FONT, background: C.bg }}>
      {/* Header Bar */}
      <header className="flex items-center justify-between px-8 py-4 bg-white border-b shrink-0 z-20" style={{ borderColor: C.line }}>
        <Logo />
        <div className="flex items-center gap-3">
          <GhostButton icon={ArrowLeft} onClick={onBack}>
            Back to Portal Select
          </GhostButton>
          <PrimaryButton icon={Plus} onClick={onContinue}>
            Create New Microsite
          </PrimaryButton>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex-1 w-full">
        {/* Step Indicator & Title */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full"
                style={{ background: C.accentSoft, color: C.accentDeep, border: "1px solid rgba(237,25,63,0.2)" }}
              >
                STEP 3 OF 5
              </span>
              <span className="text-xs text-slate-400 font-medium">Microsites Management Dashboard</span>
            </div>
            <h1 className="text-3xl font-bold font-et-serif flex items-center gap-3" style={{ color: C.ink }}>
              Microsites Directory
              {portal && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#C59B27] bg-[#FEF9EE] border border-[#E6CA85] px-3 py-1 rounded-full font-sans">
                    Active Brand: {getPortalDisplayName(portal)}
                  </span>
                  {selectedPortalFilter !== getPortalDisplayName(portal) && (
                    <button
                      onClick={() => setSelectedPortalFilter(getPortalDisplayName(portal))}
                      className="text-[11px] font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                    >
                      Filter to {getPortalDisplayName(portal)}
                    </button>
                  )}
                </div>
              )}
            </h1>
            <p className="text-sm mt-1" style={{ color: C.sub }}>
              Manage, preview, edit, and launch Economic Times digital publication microsites across portals.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3 bg-white p-2.5 rounded-2xl border shadow-xs" style={{ borderColor: C.line }}>
            <div className="text-right px-3 border-r" style={{ borderColor: C.line }}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Active</p>
              <p className="text-lg font-bold text-[#ED193F]">{statusCounts.Active}</p>
            </div>
            <div className="text-right px-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Managed</p>
              <p className="text-lg font-bold" style={{ color: C.ink }}>{list.length}</p>
            </div>
          </div>
        </div>

        {/* Controls Ribbon: Search + Quick Filter Portal Dropdown */}
        <div className="bg-white p-4 rounded-2xl border shadow-sm mb-6" style={{ borderColor: C.line }}>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl flex-1 bg-slate-50 border transition-all focus-within:bg-white focus-within:border-[#ED193F]/50" style={{ borderColor: C.line }}>
              <Search size={18} style={{ color: C.faint }} />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search microsites by title, description, or portal network…"
                className="outline-none text-sm w-full bg-transparent placeholder-slate-400 text-slate-800"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="text-slate-400 hover:text-slate-600">
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Quick Filter: Select Portal Dropdown */}
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap flex items-center gap-1.5">
                <Globe size={14} className="text-[#ED193F]" /> Quick Filter:
              </span>
              <select
                value={selectedPortalFilter}
                onChange={(e) => setSelectedPortalFilter(e.target.value)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold outline-none bg-slate-50 hover:bg-slate-100 border text-slate-800 cursor-pointer shadow-2xs transition-all focus:border-[#ED193F] focus:bg-white min-w-[180px]"
                style={{ borderColor: C.line }}
              >
                {PORTAL_FILTER_OPTIONS.map((p) => (
                  <option key={p} value={p}>
                    {p === "All Portals" ? "All Portals" : p}
                  </option>
                ))}
              </select>
              {selectedPortalFilter !== "All Portals" && (
                <button
                  onClick={() => setSelectedPortalFilter("All Portals")}
                  className="p-2 rounded-xl text-xs text-slate-500 hover:text-[#ED193F] hover:bg-slate-100 transition-colors"
                  title="Reset Portal Filter"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Status Tabs Bar */}
        <div className="flex items-center justify-between mb-6 border-b pb-1" style={{ borderColor: C.line }}>
          <div className="flex items-center gap-2 overflow-x-auto">
            {STATUS_TABS.map((tab) => {
              const isSelected = selectedStatusTab === tab.key;
              const count = statusCounts[tab.key] || 0;
              return (
                <button
                  key={tab.key}
                  onClick={() => setSelectedStatusTab(tab.key)}
                  className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
                    isSelected
                      ? "border-[#ED193F] text-[#ED193F]"
                      : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
                  }`}
                >
                  {tab.label}
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                      isSelected
                        ? "bg-[#ED193F]/10 text-[#ED193F]"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-400 font-medium hidden sm:block">
            Showing <span className="font-bold text-slate-700">{filteredMicrosites.length}</span> of {list.length} microsites
          </p>
        </div>

        {/* Cards Grid */}
        {filteredMicrosites.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border shadow-xs max-w-lg mx-auto my-12" style={{ borderColor: C.line }}>
            <div className="w-16 h-16 rounded-2xl bg-amber-50 text-[#C59B27] flex items-center justify-center mx-auto mb-4 border border-[#E6CA85]">
              <Search size={28} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">No Microsites Found</h3>
            <p className="text-sm text-slate-500 mb-6">
              No microsites match your active portal or status criteria. Try clearing search filters or create a new microsite.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedStatusTab("All");
                  setSelectedPortalFilter("All Portals");
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 hover:bg-slate-50 text-slate-700"
              >
                Reset All Filters
              </button>
              <PrimaryButton icon={Plus} onClick={onContinue}>
                Create New Microsite
              </PrimaryButton>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredMicrosites.map((item) => {
              const statusStyle = getStatusBadgeStyle(item.status);
              const isMenuOpen = activeMenuId === item.id;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between overflow-hidden group relative"
                  style={{ borderColor: "#EADFD5" }}
                >
                  {/* Top Thumbnail Chrome Preview */}
                  <div
                    className="h-44 relative p-4 flex flex-col justify-between overflow-hidden cursor-pointer"
                    style={{ background: item.colorScheme?.gradient || "linear-gradient(135deg, #0E121A, #1E293B)" }}
                    onClick={() => onOpenMicrosite && onOpenMicrosite(item)}
                  >
                    {/* Grid Pattern Overlay */}
                    <div
                      className="absolute inset-0 opacity-10 pointer-events-none"
                      style={{
                        backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                        backgroundSize: "24px 24px"
                      }}
                    />

                    {/* Top Bar Chrome */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded text-white bg-black/40 backdrop-blur-xs border border-white/20">
                        {item.badge}
                      </span>
                      <span className="text-[10px] font-semibold text-[#E6CA85] bg-black/60 px-2 py-0.5 rounded-full border border-[#C59B27]/40 flex items-center gap-1">
                        <Layers size={10} /> {item.slidesCount} Slides
                      </span>
                    </div>

                    {/* Thumbnail Headline Preview */}
                    <div className="relative z-10">
                      <p className="text-xs font-bold text-[#E6CA85] uppercase tracking-wider mb-0.5">{item.portal}</p>
                      <h4 className="text-base font-bold text-white leading-tight line-clamp-2 drop-shadow-xs font-et-serif">
                        {item.title}
                      </h4>
                    </div>

                    {/* Hover Overlay Button */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20 backdrop-blur-xs">
                      <span className="px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5 transform scale-95 group-hover:scale-100 transition-transform">
                        <Eye size={14} className="text-[#ED193F]" /> Quick Preview
                      </span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Status + Portal Badge Row */}
                      <div className="flex items-center justify-between mb-3">
                        <div
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border"
                          style={{ background: statusStyle.bg, color: statusStyle.text, borderColor: statusStyle.border }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: statusStyle.dot }} />
                          {item.status}
                        </div>

                        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                          {item.portal}
                        </span>
                      </div>

                      {/* Main Title & Subtitle */}
                      <h3 className="text-base font-bold text-slate-900 mb-1.5 line-clamp-2 leading-snug hover:text-[#ED193F] transition-colors cursor-pointer"
                        onClick={() => onOpenMicrosite && onOpenMicrosite(item)}>
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Footer Meta Row */}
                    <div className="pt-3 border-t flex items-center justify-between text-xs text-slate-400 font-medium" style={{ borderColor: C.line }}>
                      <span className="flex items-center gap-1">
                        <Calendar size={13} className="text-slate-400" /> {item.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye size={13} className="text-slate-400" /> {item.views} views
                      </span>
                    </div>
                  </div>

                  {/* Card Actions Bottom Ribbon */}
                  <div className="px-5 py-3.5 bg-slate-50/80 border-t flex items-center justify-between gap-2" style={{ borderColor: C.line }}>
                    {/* Primary Actions: Open & Edit */}
                    <div className="flex items-center gap-1.5 flex-1">
                      <button
                        onClick={() => onOpenMicrosite && onOpenMicrosite(item)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-800 border border-slate-300 hover:border-[#ED193F] hover:text-[#ED193F] transition-all flex items-center gap-1 shadow-2xs"
                      >
                        <Eye size={13} /> Open
                      </button>

                      <button
                        onClick={() => onEditMicrosite && onEditMicrosite(item)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#ED193F] hover:bg-[#9E0022] transition-all flex items-center gap-1 shadow-2xs"
                      >
                        <Edit3 size={13} /> Edit
                      </button>

                      <button
                        onClick={(e) => handleDuplicate(item, e)}
                        title="Duplicate microsite"
                        className="p-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 transition-all"
                      >
                        <Copy size={14} />
                      </button>
                    </div>

                    {/* More Dropdown Menu */}
                    <div className="relative">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenuId(isMenuOpen ? null : item.id);
                        }}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors"
                      >
                        <MoreVertical size={16} />
                      </button>

                      {isMenuOpen && (
                        <div className="absolute right-0 bottom-full mb-2 w-48 bg-white rounded-xl shadow-2xl border p-1.5 z-30 animate-in fade-in zoom-in-95 duration-150" style={{ borderColor: C.line }}>
                          <button
                            onClick={() => {
                              setActiveMenuId(null);
                              if (onOpenMicrosite) onOpenMicrosite(item);
                            }}
                            className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg flex items-center gap-2"
                          >
                            <Eye size={14} className="text-slate-500" /> Preview Microsite
                          </button>
                          <button
                            onClick={() => {
                              setActiveMenuId(null);
                              if (onEditMicrosite) onEditMicrosite(item);
                            }}
                            className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg flex items-center gap-2"
                          >
                            <Edit3 size={14} className="text-slate-500" /> Launch Slide Editor
                          </button>
                          <button
                            onClick={(e) => handleDuplicate(item, e)}
                            className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg flex items-center gap-2"
                          >
                            <Copy size={14} className="text-slate-500" /> Duplicate Microsite
                          </button>
                          <div className="my-1 border-t" style={{ borderColor: C.line }} />
                          <button
                            onClick={(e) => handleDelete(item.id, e)}
                            className="w-full text-left px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2"
                          >
                            <Trash2 size={14} className="text-red-500" /> Delete Microsite
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Navigation & CTA Banner */}
        <div className="p-5 rounded-2xl flex items-center justify-between sticky bottom-6 shadow-2xl z-30 border border-white/10" style={{ background: C.navy, color: "#fff" }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#ED193F]/20 flex items-center justify-center border border-[#ED193F]/30">
              <Sparkles size={20} className="text-[#FF8599]" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Ready to build something new?</p>
              <p className="text-sm font-bold text-white flex items-center gap-1.5">
                Economic Times Template Gallery & AI Generator
              </p>
            </div>
          </div>
          <PrimaryButton onClick={onContinue} icon={ChevronRight}>
            Continue to Template Gallery & AI Generator
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   GEMINI API HELPER — tries v1beta then v1, multiple models
----------------------------------------------------------------- */
const GEMINI_ATTEMPTS = [
  // Newest / currently recommended models first (per Google AI)
  { version: "v1beta", model: "gemini-3.6-flash" },
  { version: "v1beta", model: "gemini-2.5-flash" },
  { version: "v1beta", model: "gemini-2.5-pro" },
  { version: "v1beta", model: "gemini-2.0-flash-001" },
  { version: "v1beta", model: "gemini-1.5-flash" },
  { version: "v1beta", model: "gemini-1.5-pro" },
  // v1 stable fallbacks
  { version: "v1", model: "gemini-1.5-flash" },
  { version: "v1", model: "gemini-1.5-pro" },
];

async function callGeminiAPI(apiKey, prompt) {
  let firstError = null;
  for (const { version, model } of GEMINI_ATTEMPTS) {
    try {
      const url = `https://generativelanguage.googleapis.com/${version}/models/${model}:generateContent?key=${apiKey}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.85, maxOutputTokens: 2048 }
        })
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text;
      }
      const errData = await res.json().catch(() => ({}));
      const msg = errData?.error?.message || `HTTP ${res.status}`;
      // 403/401 = bad API key → stop immediately
      if (res.status === 403 || res.status === 401) {
        throw new Error(`Invalid API key or permission denied: ${msg}`);
      }
      // 400/404 = model not found / deprecated → try next model
      if (!firstError) firstError = new Error(msg);
    } catch (e) {
      if (e.message.includes("Invalid API key") || e.message.includes("permission denied")) throw e;
      if (!firstError) firstError = e;
    }
  }
  throw firstError || new Error("No Gemini model responded. Check your API key at aistudio.google.com.");
}

// Quick ping to validate key — tries all models until one works
async function testGeminiKey(apiKey) {
  let lastError = null;
  for (const { version, model } of GEMINI_ATTEMPTS) {
    try {
      const url = `https://generativelanguage.googleapis.com/${version}/models/${model}:generateContent?key=${apiKey}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "Say OK" }] }],
          generationConfig: { maxOutputTokens: 5 }
        })
      });
      if (res.status === 403 || res.status === 401) {
        throw new Error("Invalid API key. Please check and try again.");
      }
      if (res.ok) return true; // key works on this model
      const d = await res.json().catch(() => ({}));
      lastError = new Error(d?.error?.message || `HTTP ${res.status}`);
      // 400/404 means model deprecated — try next
    } catch (e) {
      if (e.message.includes("Invalid API key")) throw e;
      lastError = e;
    }
  }
  throw lastError || new Error("No available model found for this API key.");
}

/* ---------------------------------------------------------------
   SCREEN 4: STEP 4 - TRENDING TEMPLATES & AI CONTENT BRIEF GENERATOR

----------------------------------------------------------------- */
function AIBriefGeneratorModal({ portal, initialBriefId, onClose, onGenerated }) {
  const [briefText, setBriefText] = useState("");
  const [tone, setTone] = useState("executive");
  const [pageCount, setPageCount] = useState(6);
  const [colorSchemeId, setColorSchemeId] = useState("portal-navy");
  const [customTitle, setCustomTitle] = useState("");

  // API Key state — persisted in localStorage
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("gemini_api_key") || "");
  const [showApiKey, setShowApiKey] = useState(false);
  const [apiKeyError, setApiKeyError] = useState("");
  const [apiKeyOk, setApiKeyOk] = useState(false);
  const [testingKey, setTestingKey] = useState(false);

  const handleSaveApiKey = (key) => {
    setApiKey(key);
    setApiKeyError("");
    setApiKeyOk(false);
    if (key.trim()) {
      localStorage.setItem("gemini_api_key", key.trim());
    } else {
      localStorage.removeItem("gemini_api_key");
    }
  };

  const handleTestKey = async () => {
    if (!apiKey.trim()) return;
    setTestingKey(true);
    setApiKeyError("");
    setApiKeyOk(false);
    try {
      await testGeminiKey(apiKey.trim());
      setApiKeyOk(true);
    } catch (e) {
      setApiKeyError(e.message);
    } finally {
      setTestingKey(false);
    }
  };

  const [generating, setGenerating] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [generatedResult, setGeneratedResult] = useState(null);
  const [previewSlideIdx, setPreviewSlideIdx] = useState(0);

  // Load sample brief if initialBriefId provided
  useEffect(() => {
    if (initialBriefId) {
      const found = SAMPLE_BRIEFS.find((b) => b.id === initialBriefId);
      if (found) {
        setBriefText(found.brief);
        setCustomTitle(found.title);
      }
    } else {
      // Default to the first sample brief for convenience
      setBriefText(SAMPLE_BRIEFS[0].brief);
      setCustomTitle(SAMPLE_BRIEFS[0].title);
    }
  }, [initialBriefId]);

  const handleSelectSample = (sample) => {
    setBriefText(sample.brief);
    setCustomTitle(sample.title);
  };

  const handleStartGeneration = async () => {
    if (!briefText.trim()) return;
    setGenerating(true);
    setStepIdx(0);
    setApiKeyError("");

    // Animate progress steps
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep += 1;
      setStepIdx(currentStep);
      if (currentStep >= GEN_AI_STEPS.length) clearInterval(interval);
    }, 450);

    try {
      let result;

      if (apiKey.trim()) {
        // === REAL GEMINI API CALL ===
        const selectedScheme = COLOR_SCHEMES.find((c) => c.id === colorSchemeId) || COLOR_SCHEMES[0];
        const prompt = [
          `You are an expert AI Microsite Architect for the portal "${portal?.name || "Enterprise Portal"}" in the ${portal?.category || "Technology"} sector.`,
          `Generate a structured JSON microsite deck from the following natural-language content brief.`,
          `Requirements:`,
          `- Tone: ${tone}`,
          `- Slides: exactly ${pageCount} slides`,
          `- Color theme: ${selectedScheme.name} (${selectedScheme.dark ? "Dark theme" : "Light theme"})`,
          `- Custom title override (if non-empty): "${customTitle}"`,
          `- Supported Slide Types: "hero" | "product-highlights" | "split-overview" | "pillars-grid" | "metrics-grid" | "testimonials-grid" | "speakers-grid" | "registration-cta" | "agenda-timeline" | "faq-accordion"`,
          ``,
          `Content Brief:`,
          briefText,
          ``,
          `Output ONLY a valid JSON object with this schema (no markdown, no explanation):`,
          `{`,
          `  "meta": { "title": string, "subtitle": string, "portal": string, "category": string },`,
          `  "slides": [`,
          `    {`,
          `      "id": string,`,
          `      "type": "hero" | "product-highlights" | "split-overview" | "pillars-grid" | "metrics-grid" | "testimonials-grid" | "speakers-grid" | "registration-cta" | "agenda-timeline" | "faq-accordion",`,
          `      "name": string,`,
          `      "badge": string,`,
          `      "title": string,`,
          `      "subtitle": string,`,
          `      "bgStyle": "gradient-portal" | "clean-light" | "subtle-blue" | "navy-accent",`,
          `      "items": [{ "tag": string, "title": string, "desc": string, "metric": string }],`,
          `      "stats": [{ "value": string, "label": string, "change": string, "desc": string }],`,
          `      "testimonials": [{ "quote": string, "author": string, "title": string, "company": string, "rating": 5, "metricHighlight": string }],`,
          `      "speakers": [{ "name": string, "role": string, "topic": string }],`,
          `      "leftCol": { "heading": string, "points": [string] },`,
          `      "rightCol": { "heading": string, "points": [string] },`,
          `      "tiers": [{ "name": string, "price": string, "tag": string, "perks": [string] }],`,
          `      "formFields": [{ "label": string, "placeholder": string, "type": string }],`,
          `      "submitBtnText": string`,
          `    }`,
          `  ]`,
          `}`,
        ].join("\n");

        const raw = await callGeminiAPI(apiKey.trim(), prompt);

        // Robustly extract JSON from response
        // Try: code fence block → bare JSON object → fallback to local engine
        let parsed = null;
        try {
          // 1. Try to extract from ```json ... ``` fences
          const fenceMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
          if (fenceMatch) {
            parsed = JSON.parse(fenceMatch[1].trim());
          } else {
            // 2. Try to find raw JSON object in the response
            const objMatch = raw.match(/\{[\s\S]*"slides"[\s\S]*\}/);
            if (objMatch) {
              parsed = JSON.parse(objMatch[0]);
            }
          }
        } catch (_) {
          parsed = null; // will fall through to local engine
        }

        if (parsed && parsed.slides && parsed.slides.length > 0) {
          // Attach colorScheme to every slide
          result = {
            ...parsed,
            slides: parsed.slides.map((s) => ({ ...s, colorScheme: selectedScheme }))
          };
        } else {
          // Gemini responded but didn't return valid JSON — fall back to local engine
          console.warn("Gemini response was not valid JSON, using local engine.", raw.slice(0, 200));
          result = generateMicrositeFromBrief(briefText, {
            portal: portal || { name: "CIO.com", category: "Technology" },
            tone, pageCount, colorSchemeId, customTitle
          });
        }
      } else {
        // === LOCAL FALLBACK ENGINE ===
        await new Promise((r) => setTimeout(r, GEN_AI_STEPS.length * 450 + 400));
        result = generateMicrositeFromBrief(briefText, {
          portal: portal || { name: "CIO.com", category: "Technology" },
          tone,
          pageCount,
          colorSchemeId,
          customTitle
        });
      }

      clearInterval(interval);
      setStepIdx(GEN_AI_STEPS.length);
      setGeneratedResult(result);
    } catch (err) {
      clearInterval(interval);
      setApiKeyError(err.message || "Generation failed. Check your API key and try again.");
    } finally {
      setGenerating(false);
    }
  };

  const handleOpenInEditor = () => {
    if (generatedResult) {
      onGenerated(generatedResult);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm" style={{ fontFamily: FONT }}>
      <div className="w-full max-w-5xl rounded-2xl overflow-hidden bg-white shadow-2xl flex flex-col" style={{ maxHeight: "92vh" }}>
        
        {/* MODAL HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b shrink-0" style={{ background: generatedResult ? C.navy : "#fff", borderColor: C.line }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: generatedResult ? "rgba(255,255,255,0.15)" : C.accentSoft }}>
              <Wand2 size={18} style={{ color: generatedResult ? "#fff" : C.accentDeep }} />
            </div>
            <div>
              <h2 className="text-base font-semibold" style={{ color: generatedResult ? "#fff" : C.ink }}>
                {generating ? "AI Layout Engine Processing Brief…" : generatedResult ? "Ready-to-Edit Microsite Generated" : "Generate Microsite from Content Brief"}
              </h2>
              <p className="text-xs" style={{ color: generatedResult ? "#93A0CC" : C.sub }}>
                {portal?.name} · {portal?.category} network alignment
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <X size={18} style={{ color: generatedResult ? "#B9C6EA" : C.faint }} />
          </button>
        </div>

        {/* MODAL BODY */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* STATE 1: BRIEF INPUT & CUSTOMIZATION */}
          {!generating && !generatedResult && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Brief Textarea & Samples */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                      <FileText size={15} className="text-blue-600" /> Paste Your Plain-Text Content Brief
                    </label>
                    <span className="text-xs text-slate-400">{briefText.length} characters</span>
                  </div>
                  <textarea
                    value={briefText}
                    onChange={(e) => setBriefText(e.target.value)}
                    rows={11}
                    placeholder="Enter any unstructured text brief: e.g. event name, objectives, key themes, metrics, speaker bios, dates, target audience, registration tiers..."
                    className="w-full p-3.5 rounded-xl text-[13px] leading-relaxed border outline-none font-mono focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                    style={{ borderColor: C.line, background: "#FCFDFF" }}
                  />
                </div>

                {/* Quick Sample Briefs */}
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    Or select a ready-made sample brief for 1-click test:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SAMPLE_BRIEFS.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => handleSelectSample(s)}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 transition-all text-left flex items-center gap-1.5"
                      >
                        <FilePlus2 size={12} className="text-blue-500 shrink-0" />
                        <span className="truncate max-w-[200px]">{s.title.split(":")[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: AI Parameters */}
              <div className="lg:col-span-5 flex flex-col gap-5 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                  <Sliders size={16} className="text-blue-600" /> Layout Parameters
                </h3>

                {/* API KEY INPUT */}
                <div className="p-3 rounded-xl border bg-white" style={{ borderColor: apiKeyOk ? "#10b981" : apiKeyError ? "#ef4444" : apiKey.trim() ? "#93C5FD" : "#E4E8F1" }}>
                  <label className="text-xs font-semibold text-slate-700 flex items-center justify-between mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck size={13} className={apiKeyOk ? "text-emerald-500" : apiKey.trim() ? "text-blue-500" : "text-slate-400"} />
                      Gemini API Key
                    </span>
                    {apiKeyOk && (
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Check size={10} /> Verified
                      </span>
                    )}
                    {!apiKeyOk && apiKey.trim() && (
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                        AI Powered
                      </span>
                    )}
                  </label>

                  <div className="relative">
                    <input
                      type={showApiKey ? "text" : "password"}
                      value={apiKey}
                      onChange={(e) => handleSaveApiKey(e.target.value)}
                      placeholder="AIzaSy... paste your Gemini API key here"
                      className="w-full pr-8 pl-3 py-2 rounded-lg text-xs border outline-none focus:border-blue-500 bg-slate-50 font-mono"
                      style={{ borderColor: apiKeyError ? "#ef4444" : "#E4E8F1" }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowApiKey((v) => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      <Eye size={13} className={showApiKey ? "" : "opacity-50"} />
                    </button>
                  </div>

                  {/* Test Key button */}
                  {apiKey.trim() && !apiKeyOk && (
                    <button
                      onClick={handleTestKey}
                      disabled={testingKey}
                      className="mt-2 w-full py-1.5 rounded-lg text-[11px] font-semibold border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-all flex items-center justify-center gap-1.5 disabled:opacity-60"
                    >
                      {testingKey ? <Loader2 size={11} className="animate-spin" /> : <ShieldCheck size={11} />}
                      {testingKey ? "Testing connection…" : "Test API Key"}
                    </button>
                  )}

                  {apiKeyError && !apiKeyOk && (
                    <p className="text-[11px] text-red-600 mt-1.5 leading-snug">{apiKeyError}</p>
                  )}
                  {apiKeyOk && (
                    <p className="text-[11px] text-emerald-600 mt-1.5 leading-snug font-medium">Key verified! Real Gemini AI will be used for generation.</p>
                  )}
                  {!apiKey.trim() && (
                    <p className="text-[10px] text-slate-400 mt-1 leading-snug">
                      Optional — leave blank to use local engine. Get a free key at{" "}
                      <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-blue-500 underline font-medium">aistudio.google.com</a>
                    </p>
                  )}
                </div>

                {/* Custom Title override */}
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Microsite / Summit Title</label>
                  <input
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="Auto-extracted from brief if left empty"
                    className="w-full px-3 py-2 rounded-lg text-xs border bg-white outline-none focus:border-blue-500"
                    style={{ borderColor: C.line }}
                  />
                </div>

                {/* Tone of Voice */}
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1.5">Narrative & Tone of Voice</label>
                  <div className="grid grid-cols-2 gap-2">
                    {TONE_PRESETS.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTone(t.id)}
                        className={`p-2.5 rounded-xl text-left border transition-all ${
                          tone === t.id ? "bg-blue-50/80 border-blue-500 text-blue-900 shadow-sm" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <p className="text-xs font-semibold">{t.name}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">{t.tag}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Slide Count */}
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1.5">Slide Deck Size</label>
                  <div className="flex gap-2">
                    {[
                      { count: 4, label: "4 Slides (Compact)", desc: "Hero, Overview, Pillars, CTA" },
                      { count: 6, label: "6 Slides (Recommended)", desc: "+ Metrics & Speakers" },
                      { count: 8, label: "8 Slides (Full Deck)", desc: "+ Agenda & FAQ" },
                    ].map((p) => (
                      <button
                        key={p.count}
                        onClick={() => setPageCount(p.count)}
                        className={`flex-1 p-2 rounded-xl text-center border transition-all ${
                          pageCount === p.count ? "bg-blue-600 text-white border-blue-600 font-semibold" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <p className="text-xs">{p.count} Slides</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Palette */}
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1.5">Color Scheme & Theme</label>
                  <div className="grid grid-cols-1 gap-1.5">
                    {COLOR_SCHEMES.map((cs) => (
                      <button
                        key={cs.id}
                        onClick={() => setColorSchemeId(cs.id)}
                        className={`flex items-center justify-between p-2 rounded-lg border transition-all ${
                          colorSchemeId === cs.id ? "border-blue-500 bg-blue-50/50" : "border-slate-200 bg-white"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            <span className="w-3.5 h-3.5 rounded-full" style={{ background: cs.primary }} />
                            <span className="w-3.5 h-3.5 rounded-full" style={{ background: cs.secondary }} />
                            <span className="w-3.5 h-3.5 rounded-full" style={{ background: cs.accent }} />
                          </div>
                          <span className="text-xs font-medium text-slate-800">{cs.name}</span>
                        </div>
                        {colorSchemeId === cs.id && <Check size={14} className="text-blue-600" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <PrimaryButton
                    full
                    icon={Wand2}
                    onClick={handleStartGeneration}
                    disabled={!briefText.trim()}
                  >
                    Generate Ready-to-Edit Microsite
                  </PrimaryButton>
                </div>
              </div>
            </div>
          )}

          {/* STATE 2: GENERATION IN PROGRESS */}
          {generating && (
            <div className="py-12 px-4 max-w-md mx-auto flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 relative">
                <Loader2 size={32} className="animate-spin text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Designing Your Microsite Slides</h3>
              <p className="text-xs text-slate-500 mb-8">
                Structuring content hierarchy, metrics, speaker cards, and responsive tokens.
              </p>

              <div className="w-full flex flex-col gap-3 text-left">
                {GEN_AI_STEPS.map((s, i) => (
                  <div
                    key={s.label}
                    className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                      i < stepIdx
                        ? "bg-emerald-50/70 border-emerald-200 text-slate-800"
                        : i === stepIdx
                        ? "bg-blue-50 border-blue-300 text-blue-900 shadow-sm"
                        : "bg-slate-50/50 border-slate-100 text-slate-400"
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {i < stepIdx ? (
                        <CheckCircle2 size={16} className="text-emerald-600" />
                      ) : i === stepIdx ? (
                        <Loader2 size={16} className="animate-spin text-blue-600" />
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-slate-300 inline-block" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-semibold">{s.label}</p>
                      <p className="text-[11px] text-slate-500">{s.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STATE 3: GENERATION COMPLETE & REVIEW */}
          {generatedResult && (
            <div className="flex flex-col gap-6">
              {/* Summary Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-900 text-white flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500 text-white">Generation Success</span>
                    <span className="text-xs text-blue-200">6 Slides Synthesized · Fully Editable in PPT Editor</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{generatedResult.meta.title}</h3>
                  <p className="text-xs text-blue-200 max-w-2xl truncate">{generatedResult.meta.subtitle}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => { setGeneratedResult(null); }}
                    className="px-3 py-2 rounded-lg text-xs font-medium text-blue-200 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1.5"
                  >
                    <RotateCcw size={13} /> Edit Brief
                  </button>
                  <PrimaryButton
                    onClick={handleOpenInEditor}
                  >
                    Open in PPT Editor
                  </PrimaryButton>
                </div>
              </div>

              {/* Generated Slides Grid Preview */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Preview Generated Slides ({generatedResult.slides.length} Ready-to-Edit PPT Slides)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {generatedResult.slides.map((s, idx) => (
                    <div
                      key={s.id}
                      onClick={() => setPreviewSlideIdx(idx)}
                      className={`p-4 rounded-xl border text-left cursor-pointer transition-all hover:shadow-md ${
                        previewSlideIdx === idx ? "border-blue-500 ring-2 ring-blue-200 bg-white" : "border-slate-200 bg-slate-50/60"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-slate-400">SLIDE 0{idx + 1}</span>
                        <Chip tone={idx === 0 ? "accent" : idx === generatedResult.slides.length - 1 ? "success" : "default"}>
                          {s.name}
                        </Chip>
                      </div>
                      <h4 className="text-sm font-semibold text-slate-900 mb-1 line-clamp-1">{s.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2 mb-3">{s.subtitle}</p>
                      
                      {/* Mini Visual Preview Pill */}
                      <div className="h-14 rounded-lg bg-slate-100 border border-slate-200 p-2 flex flex-col justify-between">
                        <div className="h-1.5 w-1/3 bg-blue-500/60 rounded" />
                        <div className="flex gap-2">
                          <div className="h-4 flex-1 bg-white rounded border border-slate-200" />
                          <div className="h-4 flex-1 bg-white rounded border border-slate-200" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <p className="text-xs text-blue-900">
                    <strong>Notice:</strong> All titles, metrics, speaker profiles, and forms load into the editor as live editable slide components.
                  </p>
                </div>
                <PrimaryButton icon={ChevronRight} onClick={handleOpenInEditor}>
                  Load Into Editor
                </PrimaryButton>
              </div>
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        {!generating && !generatedResult && (
          <div className="px-6 py-4 bg-slate-50 border-t flex items-center justify-between shrink-0" style={{ borderColor: C.line }}>
            <span className="text-xs text-slate-500">Synthesizes structured PPT components in &lt; 2 seconds.</span>
            <div className="flex gap-2">
              <GhostButton onClick={onClose}>Cancel</GhostButton>
              <PrimaryButton icon={Wand2} onClick={handleStartGeneration} disabled={!briefText.trim()}>
                Generate Microsite
              </PrimaryButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   FIGMA & LOVABLE DESIGN TO EDITABLE MICROSITE CONVERTER MODAL
----------------------------------------------------------------- */
function FigmaLovableConvertModal({ portal, initialUrl = "", onClose, onConverted }) {
  const [platformTab, setPlatformTab] = useState("all"); // all | figma | lovable
  const [designUrl, setDesignUrl] = useState(initialUrl || SAMPLE_DESIGN_LINKS[0].url);
  const [customTitle, setCustomTitle] = useState("");
  const [colorSchemeId, setColorSchemeId] = useState("figma-cloud-navy");

  // Extraction options
  const [autoLayoutFrames, setAutoLayoutFrames] = useState(true);
  const [extractTokens, setExtractTokens] = useState(true);
  const [responsiveBreakpoints, setResponsiveBreakpoints] = useState(true);
  const [extractLeadForms, setExtractLeadForms] = useState(true);

  const [converting, setConverting] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [convertedResult, setConvertedResult] = useState(null);
  const [previewSlideIdx, setPreviewSlideIdx] = useState(0);
  // Figma PAT state — loaded from localStorage on first render
  const [figmaToken, setFigmaToken] = useState(() => localStorage.getItem("figma_pat") || "");
  const [saveToken, setSaveToken] = useState(() => !!localStorage.getItem("figma_pat"));
  const [apiError, setApiError] = useState(null);
  const [figmaUserName, setFigmaUserName] = useState(null);
  const [psdFileName, setPsdFileName] = useState("");
  const [psdError, setPsdError] = useState("");

  const validation = useMemo(() => parseDesignUrl(designUrl), [designUrl]);

  // Persist or clear Figma token in localStorage whenever token / saveToken changes
  useEffect(() => {
    if (saveToken && figmaToken) {
      localStorage.setItem("figma_pat", figmaToken);
    } else if (!saveToken) {
      localStorage.removeItem("figma_pat");
    }
  }, [figmaToken, saveToken]);

  // Use real API step labels for Figma URLs, simulated labels for everything else
  const activeSteps = validation.platform === "figma" ? REAL_CONVERSION_STEPS : CONVERSION_PIPELINE_STEPS;

  const handleSelectSample = (sample) => {
    setDesignUrl(sample.url);
    setCustomTitle(sample.title.replace(/^(Figma:\s*|Lovable:\s*)/, ""));
    setPlatformTab(sample.platform);
  };

  const handleStartConversion = async () => {
    if (!designUrl.trim()) return;
    setConverting(true);
    setApiError(null);
    setStepIdx(0);

    try {
      let result;
      if (validation.platform === "figma") {
        // Real Figma REST API call — steps driven by onStep callback
        result = await convertDesignToMicrositeReal(designUrl, figmaToken, {
          portal: portal || { name: "CIO.com", category: "Technology" },
          customTitle,
          colorSchemeId,
          onStep: (stepIndex) => setStepIdx(stepIndex + 1)
        });
      } else {
        // Simulated async pipeline for Lovable / generic URLs
        for (let i = 0; i < CONVERSION_PIPELINE_STEPS.length; i++) {
          setStepIdx(i + 1);
          await new Promise((r) => setTimeout(r, 480));
        }
        result = convertDesignToMicrosite(designUrl, {
          portal: portal || { name: "CIO.com", category: "Technology" },
          customTitle,
          colorSchemeId,
          sourcePlatform: validation.platform
        });
      }
      setConvertedResult(result);
    } catch (err) {
      setApiError(
        err.message || "Conversion failed. Please check your Figma token and try again."
      );
    }
    setConverting(false);
  };

  const handleOpenInEditor = () => {
    if (convertedResult) {
      onConverted(convertedResult);
    }
  };

  const handlePsdImport = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setPsdError("");
    setPsdFileName(file.name);
    try {
      const parsed = await parsePsdFile(file);
      const title = file.name.replace(/\.psd$/i, "").replace(/[-_]/g, " ");
      const psdSlide = createPsdLayerSlide(parsed, title);
      const imported = createEtcioCloudSummitDeck(portal);
      // Place the layered Photoshop slide as slide 0
      imported[0] = psdSlide;

      onConverted({
        meta: { title, sourceUrl: file.name, platform: "psd" },
        slides: imported
      });
    } catch (error) {
      console.error("PSD import failed in ConvertModal:", error);
      setPsdError(error.message || "Unable to read this PSD file.");
    } finally {
      event.target.value = "";
    }
  };

  const filteredSamples = platformTab === "all"
    ? SAMPLE_DESIGN_LINKS
    : SAMPLE_DESIGN_LINKS.filter((s) => s.platform === platformTab);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm" style={{ fontFamily: FONT }}>
      <div className="w-full max-w-5xl rounded-2xl overflow-hidden bg-white shadow-2xl flex flex-col" style={{ maxHeight: "94vh" }}>
        
        {/* MODAL HEADER */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b shrink-0 transition-colors"
          style={{
            background: convertedResult ? C.navy : "#fff",
            borderColor: C.line
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm"
              style={{
                background: convertedResult
                  ? "rgba(255,255,255,0.15)"
                  : validation.platform === "lovable"
                  ? "#FFEAE8"
                  : "#EDF2FF"
              }}
            >
              {validation.platform === "lovable" ? (
                <Sparkles size={19} className="text-rose-600" />
              ) : (
                <Figma size={19} style={{ color: convertedResult ? "#fff" : C.accent }} />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold" style={{ color: convertedResult ? "#fff" : C.ink }}>
                  {converting
                    ? "Converting Design Graph into Live Microsite…"
                    : convertedResult
                    ? "Design Successfully Converted to Editable PPT Microsite"
                    : "Convert Figma / Lovable Design to Editable Microsite"}
                </h2>
                {!converting && !convertedResult && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-100 text-blue-800">
                    Live Parser
                  </span>
                )}
              </div>
              <p className="text-xs" style={{ color: convertedResult ? "#93A0CC" : C.sub }}>
                {portal?.name || "Network"} · Converts design artboard frames into 100% editable PowerPoint-style slide layers
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={18} style={{ color: convertedResult ? "#B9C6EA" : C.faint }} />
          </button>
        </div>

        {/* MODAL BODY */}
        <div className="flex-1 overflow-y-auto p-6">
          
          {/* STATE 1: URL INPUT & CONVERSION SETTINGS */}
          {!converting && !convertedResult && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Link Input, Platform Selector & 1-Click Samples */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                
                {/* Platform Filter Tabs */}
                <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-xl w-fit">
                  {[
                    ["all", "All Sources"],
                    ["figma", "Figma Design File"],
                    ["lovable", "Lovable Project"],
                  ].map(([k, label]) => (
                    <button
                      key={k}
                      onClick={() => setPlatformTab(k)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        platformTab === k ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <label className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                      <Upload size={15} className="text-blue-600" /> Import Photoshop PSD
                    </label>
                    <span className="text-[11px] text-slate-400">Composite preview</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">Upload a PSD to use its composite artwork as the microsite top banner.</p>
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 cursor-pointer transition-colors">
                    <UploadCloud size={14} /> Choose PSD file
                    <input type="file" accept=".psd,.PSD,image/vnd.adobe.photoshop,application/x-photoshop,application/octet-stream,*/*" onChange={handlePsdImport} className="hidden" />
                  </label>
                  {psdFileName && !psdError && <span className="ml-3 text-xs text-emerald-600">{psdFileName} loaded</span>}
                  {psdError && <p className="mt-2 text-xs text-red-600">{psdError}</p>}
                </div>

                {/* URL Input Box */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                      <Link2 size={15} className="text-blue-600" />
                      Paste Your Figma or Lovable URL
                    </label>
                    <span className="text-[11px] text-slate-400">REST API & Node Graph</span>
                  </div>

                  <div className="relative">
                    <input
                      type="url"
                      value={designUrl}
                      onChange={(e) => setDesignUrl(e.target.value)}
                      placeholder="e.g. https://www.figma.com/design/4x82KlmPq8N19/Enterprise-Summit-2026 or https://lovable.dev/projects/..."
                      className="w-full pl-3.5 pr-28 py-3 rounded-xl text-xs font-mono border outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                      style={{ borderColor: validation.isValid ? "#12946B" : C.line, background: "#FCFDFF" }}
                    />
                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                      {validation.isValid ? (
                        <span className="px-2 py-1 rounded-md text-[10.5px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                          <CheckCircle2 size={11} className="text-emerald-600" /> {validation.platformName?.split(" ")[0]}
                        </span>
                      ) : (
                        <span className="px-2 py-1 rounded-md text-[10.5px] text-slate-400 bg-slate-100">
                          URL Link
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Real-time Link Validation Status Banner */}
                  <div className="mt-2 flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                    <div className="flex items-center gap-2 truncate">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${validation.isValid ? "bg-emerald-500" : "bg-amber-400"}`} />
                      <span className="text-slate-600 truncate">
                        {validation.isValid
                          ? `Ready: ${validation.platformName} detected · ~6 Artboard Frames & Component Sets`
                          : "Enter a valid Figma URL or Lovable Project Link to parse"}
                      </span>
                    </div>
                    {validation.badge && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 shrink-0">
                        {validation.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* 1-Click Ready Sample Designs */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-bold text-slate-700">
                      Or select a sample design to test conversion instantly:
                    </p>
                    <span className="text-[11px] text-slate-400">Sample Templates</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredSamples.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => handleSelectSample(s)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          designUrl === s.url
                            ? "border-blue-500 bg-blue-50/70 shadow-sm ring-1 ring-blue-200"
                            : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            s.platform === "figma" ? "bg-purple-100 text-purple-700" : "bg-rose-100 text-rose-700"
                          }`}>
                            {s.platform === "figma" ? "Figma" : "Lovable"}
                          </span>
                          <span className="text-[10px] text-slate-400">{s.framesCount} Frames</span>
                        </div>
                        <p className="text-xs font-bold text-slate-900 leading-snug truncate mb-1">
                          {s.title.replace(/^(Figma:\s*|Lovable:\s*)/, "")}
                        </p>
                        <p className="text-[10.5px] text-slate-500 line-clamp-2">
                          {s.briefSummary}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Conversion Parameters & Auto-Extract Options */}
              <div className="lg:col-span-5 flex flex-col gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Sliders size={16} className="text-blue-600" /> Conversion Settings
                </h3>

                {/* ── Figma Personal Access Token ── */}
                {validation.platform === "figma" && (
                  <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/40 flex flex-col gap-2">
                    <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <KeyRound size={13} className="text-purple-600" />
                      Figma Personal Access Token
                      {figmaUserName && (
                        <span className="ml-auto text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                          <CheckCircle2 size={11} /> {figmaUserName}
                        </span>
                      )}
                    </label>
                    <input
                      type="password"
                      value={figmaToken}
                      onChange={(e) => setFigmaToken(e.target.value)}
                      placeholder="figd_xxxxxxxxxxxxxxxxxxxx..."
                      autoComplete="off"
                      className="w-full px-3 py-2 rounded-lg text-xs border bg-white outline-none focus:border-purple-400 font-mono transition-all"
                      style={{ borderColor: figmaToken ? "#12946B" : "#D8B4FE" }}
                    />
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={saveToken}
                          onChange={(e) => setSaveToken(e.target.checked)}
                          className="rounded accent-purple-600"
                        />
                        Remember token
                      </label>
                      <a
                        href="https://www.figma.com/developers/api#access-tokens"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-purple-600 hover:underline flex items-center gap-1"
                      >
                        Get token <ExternalLink size={10} />
                      </a>
                    </div>
                    {!figmaToken && (
                      <p className="text-[11px] text-amber-700 bg-amber-50 px-2.5 py-1.5 rounded-lg border border-amber-200">
                        ⚠️ A Figma PAT is required to call the REST API and read your file data.
                      </p>
                    )}
                  </div>
                )}

                {/* Custom Title Override */}
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Microsite Title Override
                  </label>
                  <input
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder="Auto-extracted from design title if empty"
                    className="w-full px-3 py-2 rounded-lg text-xs border bg-white outline-none focus:border-blue-500"
                    style={{ borderColor: C.line }}
                  />
                </div>

                {/* Extraction Feature Toggles */}
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-2">
                    Automated Extraction Pipelines
                  </label>
                  <div className="flex flex-col gap-2">
                    <label className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 text-xs cursor-pointer hover:bg-slate-50">
                      <span className="font-medium text-slate-700">Auto-Detect Frame Hierarchy (6 Slides)</span>
                      <input
                        type="checkbox"
                        checked={autoLayoutFrames}
                        onChange={(e) => setAutoLayoutFrames(e.target.checked)}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                    </label>
                    <label className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 text-xs cursor-pointer hover:bg-slate-50">
                      <span className="font-medium text-slate-700">Extract Colors & Gradients</span>
                      <input
                        type="checkbox"
                        checked={extractTokens}
                        onChange={(e) => setExtractTokens(e.target.checked)}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                    </label>
                    <label className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 text-xs cursor-pointer hover:bg-slate-50">
                      <span className="font-medium text-slate-700">Generate Responsive Breakpoint Tokens</span>
                      <input
                        type="checkbox"
                        checked={responsiveBreakpoints}
                        onChange={(e) => setResponsiveBreakpoints(e.target.checked)}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                    </label>
                    <label className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200 text-xs cursor-pointer hover:bg-slate-50">
                      <span className="font-medium text-slate-700">Synthesize Interactive Lead & Pass Forms</span>
                      <input
                        type="checkbox"
                        checked={extractLeadForms}
                        onChange={(e) => setExtractLeadForms(e.target.checked)}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                    </label>
                  </div>
                </div>

                {/* Target Portal Badge */}
                <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-xs text-blue-900">
                  <p className="font-bold flex items-center gap-1.5 mb-0.5">
                    <Globe size={13} className="text-blue-600" /> Active Destination Portal:
                  </p>
                  <p className="text-blue-700">
                    {portal?.name || "CIO.com"} · The design will inherit portal typography tokens and responsive container chrome.
                  </p>
                </div>

                <div className="pt-2">
                  <PrimaryButton
                    full
                    onClick={handleStartConversion}
                    disabled={!designUrl.trim() || (validation.platform === "figma" && !figmaToken.trim())}
                  >
                    {validation.platform === "figma" && !figmaToken.trim()
                      ? "Enter Figma Token Above to Convert"
                      : "Convert Design into Editable Slides"}
                  </PrimaryButton>
                </div>
              </div>
            </div>
          )}

          {/* STATE 2: CONVERSION PIPELINE IN PROGRESS */}
          {converting && (
            <div className="py-12 px-4 max-w-md mx-auto flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 relative shadow-inner">
                <Loader2 size={32} className="animate-spin text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Parsing Design Node Tree</h3>
              <p className="text-xs text-slate-500 mb-8">
                Reading vector artboard frames, font weights, color tokens, and compiling into PowerPoint-style editable slides.
              </p>

              <div className="w-full flex flex-col gap-3 text-left">
                {activeSteps.map((s, i) => (
                  <div
                    key={s.step}
                    className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                      i < stepIdx
                        ? "bg-emerald-50/80 border-emerald-200 text-slate-800"
                        : i === stepIdx
                        ? "bg-blue-50 border-blue-300 text-blue-900 shadow-sm"
                        : "bg-slate-50/50 border-slate-100 text-slate-400"
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {i < stepIdx ? (
                        <CheckCircle2 size={16} className="text-emerald-600" />
                      ) : i === stepIdx ? (
                        <Loader2 size={16} className="animate-spin text-blue-600" />
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-slate-300 inline-block" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-bold">{s.title}</p>
                      <p className="text-[11px] text-slate-500">{s.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* API Error Panel — shown when a real-API conversion fails */}
              {apiError && (
                <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-left w-full">
                  <div className="flex items-start gap-3">
                    <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-red-900 mb-1">Conversion Failed</p>
                      <p className="text-xs text-red-700 mb-3">{apiError}</p>
                      <button
                        onClick={() => { setApiError(null); setConverting(false); }}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-100 text-red-800 hover:bg-red-200 transition-colors flex items-center gap-1.5"
                      >
                        <RotateCcw size={12} /> Try Again
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STATE 3: CONVERSION COMPLETE & REVIEW */}
          {convertedResult && (
            <div className="flex flex-col gap-6">
              
              {/* Summary Banner */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white flex flex-wrap items-center justify-between gap-4 shadow-xl border border-blue-900/50">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500 text-white flex items-center gap-1">
                      <Check size={11} strokeWidth={3} /> Conversion Complete
                    </span>
                    <span className="text-xs text-blue-200">
                      {convertedResult.meta.slidesCount} Frames Converted · 100% Live Editable Elements
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{convertedResult.meta.title}</h3>
                  <p className="text-xs text-blue-200 max-w-2xl truncate">
                    Source: {convertedResult.meta.sourceUrl}
                  </p>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => { setConvertedResult(null); }}
                    className="px-3 py-2 rounded-lg text-xs font-medium text-blue-200 hover:text-white hover:bg-white/10 transition-all flex items-center gap-1.5"
                  >
                    <RotateCcw size={13} /> Convert Another URL
                  </button>
                  <PrimaryButton
                    onClick={handleOpenInEditor}
                  >
                    Open in Slide Editor
                  </PrimaryButton>
                </div>
              </div>

              {/* Design Token Swatches */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Palette size={13} className="text-blue-600" /> Extracted Tokens:
                  </span>
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <span className="px-2 py-0.5 rounded bg-white border font-mono text-[11px]">
                      Font: {convertedResult.meta.colorScheme?.fontFamily || "Inter"}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white border text-[11px]">
                      {convertedResult.meta.extractedTokens?.componentsDetected || 36} Vector Components
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white border text-[11px]">
                      {convertedResult.meta.extractedTokens?.vectorAssetsExtracted || 18} Assets
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-slate-500 mr-1">Palette:</span>
                  <span className="w-4 h-4 rounded-full border shadow-sm" style={{ background: convertedResult.meta.colorScheme?.primary }} title="Primary" />
                  <span className="w-4 h-4 rounded-full border shadow-sm" style={{ background: convertedResult.meta.colorScheme?.secondary }} title="Secondary" />
                  <span className="w-4 h-4 rounded-full border shadow-sm" style={{ background: convertedResult.meta.colorScheme?.accent }} title="Accent" />
                  <span className="w-4 h-4 rounded-full border shadow-sm" style={{ background: "#FFFFFF" }} title="White" />
                </div>
              </div>

              {/* Converted Slide Grid */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Converted Slides ({convertedResult.slides.length} Ready-to-Edit PPT Slides)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {convertedResult.slides.map((s, idx) => (
                    <div
                      key={s.id}
                      onClick={() => setPreviewSlideIdx(idx)}
                      className={`p-4 rounded-xl border text-left cursor-pointer transition-all hover:shadow-md ${
                        previewSlideIdx === idx ? "border-blue-500 ring-2 ring-blue-200 bg-white" : "border-slate-200 bg-slate-50/60"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-slate-400">SLIDE 0{idx + 1}</span>
                        <Chip tone={idx === 0 ? "accent" : idx === convertedResult.slides.length - 1 ? "success" : "default"}>
                          {s.name}
                        </Chip>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1 line-clamp-1">{s.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2 mb-3">{s.subtitle}</p>

                      {/* Source Frame Badge */}
                      <div className="mb-2">
                        <span className="text-[10px] font-mono text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200 block truncate">
                          {s.sourceFrame || `Frame: #0${idx + 1}-Section`}
                        </span>
                      </div>

                      {/* Visual Preview Box */}
                      <div className="h-14 rounded-lg bg-slate-100 border border-slate-200 p-2 flex flex-col justify-between" style={{ background: s.theme === "dark" ? "#0B1530" : "#FFFFFF" }}>
                        <div className="h-1.5 w-1/3 bg-blue-500/60 rounded" />
                        <div className="flex gap-2">
                          <div className="h-4 flex-1 bg-slate-200/50 rounded border border-slate-300/30" />
                          <div className="h-4 flex-1 bg-slate-200/50 rounded border border-slate-300/30" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <p className="text-xs text-blue-900">
                    <strong>Editable Guarantee:</strong> Static vector layers from Figma/Lovable have been mapped to live editable headings, paragraphs, metric counters, speaker faculty cards, and registration inputs.
                  </p>
                </div>
                <PrimaryButton icon={ChevronRight} onClick={handleOpenInEditor}>
                  Load Into Slide Editor
                </PrimaryButton>
              </div>
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        {!converting && !convertedResult && (
          <div className="px-6 py-4 bg-slate-50 border-t flex items-center justify-between shrink-0" style={{ borderColor: C.line }}>
            <span className="text-xs text-slate-500">
              {validation.platform === "figma"
                ? "Calls the Figma REST API to read your live file and convert artboard frames into editable slides."
                : "AI-synthesizes frames from design metadata into editable microsite slide components."}
            </span>
            <div className="flex gap-2">
              <GhostButton onClick={onClose}>Cancel</GhostButton>
              <PrimaryButton
                onClick={handleStartConversion}
                disabled={!designUrl.trim() || (validation.platform === "figma" && !figmaToken.trim())}
              >
                Convert to Editable Microsite
              </PrimaryButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TemplateGalleryScreen({ portal, onBack, onSelect, onGenerateBrief, onOpenConvertModal, onOpenCreator }) {
  const [tab, setTab] = useState("ai");
  const [briefModalOpen, setBriefModalOpen] = useState(false);
  const [selectedBriefId, setSelectedBriefId] = useState(null);
  const [templateQuery, setTemplateQuery] = useState("");
  const [templateCategory, setTemplateCategory] = useState("All");

  const templateCategories = ["All", "Lead Gen", "IP", "Client"];
  const filteredTemplates = TEMPLATES.filter((item) => {
    const matchesCategory = templateCategory === "All" || item.type === templateCategory;
    const matchesQuery = item.name.toLowerCase().includes(templateQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const handleUseTemplate = (t) => {
    // Generate tailored deck matching the template's theme & style
    const sampleBrief = SAMPLE_BRIEFS.find((b) => b.id === t.briefTemplate) || 
      SAMPLE_BRIEFS.find((b) => b.title.toLowerCase().includes(t.name.toLowerCase().split(" ")[0])) ||
      SAMPLE_BRIEFS[0];
      
    const full = generateMicrositeFromBrief(sampleBrief.brief, {
      portal: portal || { name: "CIO.com", category: "Technology" },
      customTitle: t.name
    });
    onSelect(t, full);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between" style={{ fontFamily: FONT, background: C.bg }}>
      <header className="flex items-center justify-between px-8 py-4 bg-white border-b shrink-0 z-20" style={{ borderColor: C.line }}>
        <Logo />
        <div className="flex items-center gap-2 text-xs font-medium" style={{ color: C.sub }}>
          <span>Active Portal:</span>
          <Chip tone="accent">{portal?.name || "The Economic Times"}</Chip>
        </div>
        <GhostButton icon={ArrowLeft} onClick={onBack}>Back to Portals</GhostButton>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-10 flex-1 w-full">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full" style={{ background: C.accentSoft, color: C.accentDeep, border: "1px solid rgba(237,25,63,0.2)" }}>
            STEP 3 OF 4
          </span>
          <span className="text-xs text-slate-400 font-medium">Design Archetypes & AI Synthesis</span>
        </div>
        <h1 className="text-3xl font-bold mb-2 font-et-serif" style={{ color: C.ink }}>Trending Templates & AI Prompt Engine</h1>
        <p className="text-sm mb-8" style={{ color: C.sub }}>
          Launch with a pre-built editorial blueprint or provide a natural-language brief to synthesize a fully structured microsite.
        </p>

        {/* PROMINENT AI BRIEF GENERATION HERO CARD */}
        <div
          className="rounded-3xl p-8 mb-10 text-white relative overflow-hidden shadow-2xl border border-white/10"
          style={{ background: `linear-gradient(135deg, #0E121A 0%, #1A070B 55%, #30060E 100%)` }}
        >
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase mb-3 text-[#C59B27] bg-[#FEF9EE] border border-[#E6CA85]/60 shadow-xs">
                <Sparkles size={12} className="text-[#C59B27]" /> FAST TRACK ENGINE
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold mb-2 font-et-serif text-white">Prompt to Microsite</h2>
              <p className="text-sm text-slate-200 leading-relaxed font-medium">
                Create your custom microsite — simply describe your theme, audience, and key goals. The AI designs all slides in seconds.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              {/* START BUTTON */}
              <button
                onClick={() => {
                  if (onOpenCreator) onOpenCreator();
                  else { setSelectedBriefId(null); setBriefModalOpen(true); }
                }}
                className="flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl text-sm font-bold transition-all text-white shadow-xl active:scale-95"
                style={{
                  background: "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)",
                  boxShadow: "0 4px 20px rgba(237, 25, 63, 0.4)",
                  border: "1px solid rgba(255, 255, 255, 0.2)"
                }}
              >
                <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                <span>Start Briefing</span>
              </button>
            </div>
          </div>

          {/* Sample Brief Pill Buttons */}
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#C59B27] font-semibold mr-1 flex items-center gap-1">
              <Star size={11} className="fill-[#C59B27]" /> 1-Click Executive Starters:
            </span>
            {SAMPLE_BRIEFS.slice(0, 3).map((sb) => (
              <button
                key={sb.id}
                onClick={() => {
                  if (onOpenCreator) onOpenCreator(sb.brief);
                  else { setSelectedBriefId(sb.id); setBriefModalOpen(true); }
                }}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#ED193F]/25 hover:border-[#ED193F]/40 text-white transition-all text-xs font-semibold border border-white/15 active:scale-95"
              >
                {sb.title.split(":")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* AI RECOMMENDED SECTION */}
        <div className="mb-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
            <Sparkles size={13} className="text-[#ED193F]" /> Recommended Directions for {portal?.name || "Your Portal"}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">Pre-composed multi-slide decks with Economic Times typography hierarchy.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {AI_RECOMMENDED.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl overflow-hidden group bg-white border transition-all et-card-hover flex flex-col justify-between shadow-xs"
              style={{ borderColor: C.line }}
            >
              <div>
                <div className="relative">
                  <BrowserChrome url={`${slugifyPortal(portal?.name)}.com/…`} />
                  <div
                    className="h-36 p-4 flex flex-col justify-between text-white"
                    style={{ background: `linear-gradient(135deg, ${t.grad[0]}, ${t.grad[1]})` }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/35 backdrop-blur-sm text-white">
                        {t.pages} PPT Slides
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-slate-900 shadow-xs">
                        {t.match}% AI Match
                      </span>
                    </div>
                    <div>
                      <div className="h-2 w-3/4 rounded bg-white/80 mb-1.5" />
                      <div className="h-2 w-1/2 rounded bg-white/50" />
                    </div>
                  </div>
                  {t.badge && (
                    <div className="absolute bottom-2 right-2">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#FEF9EE] text-[#C59B27] border border-[#E6CA85] shadow-xs">
                        {t.badge}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-900 mb-1">{t.name}</h3>
                  <p className="text-xs text-slate-500 mb-3">{t.style} Strategy · Multi-section responsive spec</p>
                </div>
              </div>
              <div className="p-4 pt-0">
                <button
                  onClick={() => handleUseTemplate(t)}
                  className="w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 border active:scale-95"
                  style={{ background: C.accentSoft, color: C.accentDeep, borderColor: "rgba(237, 25, 63, 0.25)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)";
                    e.currentTarget.style.color = "#FFFFFF";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = C.accentSoft;
                    e.currentTarget.style.color = C.accentDeep;
                  }}
                >
                  Use Template
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* TRENDING TEMPLATES */}
        <div className="mb-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-900">Trending Templates Gallery</p>
          <p className="text-xs text-slate-500 mt-0.5">Popular starter blueprints across enterprise editorial portals.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={templateQuery}
              onChange={(event) => setTemplateQuery(event.target.value)}
              placeholder="Search starter templates by topic…"
              aria-label="Search starter templates"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white text-sm outline-none transition-all shadow-xs placeholder-slate-400"
              style={{ borderColor: C.line }}
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto">
            {templateCategories.map((category) => (
              <button
                key={category}
                onClick={() => setTemplateCategory(category)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all active:scale-95 shadow-xs ${
                  templateCategory === category
                    ? "bg-[#FDF2F4] text-[#ED193F] border-[#ED193F]/40 ring-1 ring-[#ED193F]/20"
                    : "bg-white text-slate-600 border-[#EADFD5] hover:border-[#ED193F]/30 hover:text-[#ED193F]"
                }`}
              >
                {category === "All" ? "All Templates" : category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl overflow-hidden group bg-white border transition-all et-card-hover flex flex-col justify-between shadow-xs"
              style={{ borderColor: C.line }}
            >
              <div>
                <div className="relative">
                  <BrowserChrome url={`${slugifyPortal(portal?.name)}.com/…`} />
                  <div
                    className="h-32 p-4 flex flex-col justify-between text-white"
                    style={{ background: `linear-gradient(135deg, ${t.grad[0]}, ${t.grad[1]})` }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/35 backdrop-blur-sm text-white">
                        6 PPT Slides
                      </span>
                      {t.tag && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FEF9EE] text-[#C59B27] border border-[#E6CA85]">
                          {t.tag}
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="h-2 w-3/5 rounded bg-white/80 mb-1" />
                      <div className="h-2 w-2/5 rounded bg-white/50" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-900 mb-1">{t.name}</h3>
                  <p className="text-xs text-slate-500 mb-3">{t.type} template structure</p>
                </div>
              </div>
              <div className="p-4 pt-0">
                <button
                  onClick={() => handleUseTemplate(t)}
                  className="w-full py-2.5 rounded-xl text-xs font-bold transition-all border active:scale-95"
                  style={{ background: C.accentSoft, color: C.accentDeep, borderColor: "rgba(237, 25, 63, 0.25)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)";
                    e.currentTarget.style.color = "#FFFFFF";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = C.accentSoft;
                    e.currentTarget.style.color = C.accentDeep;
                  }}
                >
                  Use Template
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="py-12 text-center rounded-2xl border border-dashed border-slate-300 bg-white">
            <Search size={22} className="mx-auto text-slate-400 mb-2" />
            <p className="text-sm font-semibold text-slate-700">No templates found</p>
            <button onClick={() => { setTemplateQuery(""); setTemplateCategory("All"); }} className="mt-2 text-xs font-semibold text-[#ED193F] hover:underline">Clear filters</button>
          </div>
        )}
      </div>

      {/* AI CONTENT BRIEF MODAL */}
      {briefModalOpen && (
        <AIBriefGeneratorModal
          portal={portal}
          initialBriefId={selectedBriefId}
          onClose={() => setBriefModalOpen(false)}
          onGenerated={(generatedDeck) => {
            setBriefModalOpen(false);
            onGenerateBrief(generatedDeck);
          }}
        />
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   INLINE EDITABLE TEXT & COMPONENT HELPERS
----------------------------------------------------------------- */
function EditableText({
  tag: Tag = "span",
  value = "",
  onSave,
  className = "",
  style = {},
  placeholder = "Click to edit…",
  isEditable = true
}) {
  return (
    <Tag
      contentEditable={isEditable}
      suppressContentEditableWarning
      onBlur={(e) => {
        const text = e.currentTarget.innerText;
        if (onSave) onSave(text);
      }}
      className={`${className} ${
        isEditable
          ? "cursor-text hover:outline-dashed hover:outline-1 hover:outline-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-1 transition-all inline-block"
          : ""
      }`}
      style={style}
    >
      {value !== undefined && value !== null && value !== "" ? value : placeholder}
    </Tag>
  );
}

/* ---------------------------------------------------------------
   SECTION HEADING RENDERER — Applies globalTheme heading layout
   Style 1: Centered + bottom accent bar
   Style 2: Left vertical bar + text
   Style 3: Supertitle chip + main heading
----------------------------------------------------------------- */
function SectionHeadingRenderer({ title, badge, subtitle, headingFont, globalTheme, scheme, updateField, isEditable, isDark }) {
  const layoutStyle = globalTheme?.heading?.layoutStyle || "Style 1";
  const hColor = globalTheme?.heading?.color
    ? globalTheme.heading.color
    : (isDark ? "#FFFFFF" : "#111827");
  const hFont = headingFont;
  const hWeight = globalTheme?.heading?.fontWeight || "700";
  const hTextTransform = globalTheme?.heading?.capitalization && globalTheme.heading.capitalization !== "Initial"
    ? globalTheme.heading.capitalization.toLowerCase()
    : "none";
  const hSize = globalTheme?.typography?.headingSize
    ? `${globalTheme.typography.headingSize}px`
    : undefined;
  const subSize = globalTheme?.typography?.subheadingSize
    ? `${globalTheme.typography.subheadingSize}px`
    : undefined;
  const paraSize = globalTheme?.typography?.paragraphSize
    ? `${globalTheme.typography.paragraphSize}px`
    : undefined;

  if (layoutStyle === "Style 2") {
    return (
      <div className="mb-6">
        <div className="flex items-start gap-3">
          <div className="w-1 rounded-full mt-1 shrink-0" style={{ background: scheme.primary, height: hSize ? parseInt(hSize) * 1.2 : 28, minHeight: 20, maxHeight: 56 }} />
          <div className="flex-1">
            {badge && (
              <div className="mb-1">
                <EditableText tag="span" value={badge} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider" style={{ color: scheme.primary }} />
              </div>
            )}
            <EditableText
              tag="h2"
              value={title}
              onSave={(v) => updateField("title", v)}
              isEditable={isEditable}
              className="font-bold mb-2 block leading-tight"
              style={{ fontFamily: hFont, color: hColor, fontWeight: hWeight, textTransform: hTextTransform, fontSize: hSize }}
            />
            {subtitle && (
              <EditableText tag="p" value={subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs text-slate-500 max-w-2xl block" style={{ fontSize: paraSize }} />
            )}
          </div>
        </div>
      </div>
    );
  }

  if (layoutStyle === "Style 3") {
    return (
      <div className="mb-6 text-center">
        {badge && (
          <div className="mb-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider" style={{ background: scheme.accentSoft, color: scheme.primary }}>
              {badge}
            </span>
          </div>
        )}
        <EditableText
          tag="h2"
          value={title}
          onSave={(v) => updateField("title", v)}
          isEditable={isEditable}
          className="font-bold mb-2 block leading-tight"
          style={{ fontFamily: hFont, color: hColor, fontWeight: hWeight, textTransform: hTextTransform, fontSize: hSize }}
        />
        {subtitle && (
          <EditableText tag="p" value={subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs text-slate-500 max-w-2xl mx-auto block" style={{ fontSize: paraSize }} />
        )}
        <div className="flex justify-center mt-3">
          <div className="h-0.5 w-16 rounded-full" style={{ background: scheme.primary }} />
        </div>
      </div>
    );
  }

  // Style 1 (default): Standard with bottom accent bar
  return (
    <div className="mb-6">
      {badge && (
        <div className="mb-1">
          <EditableText tag="span" value={badge} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider" style={{ color: scheme.primary }} />
        </div>
      )}
      <EditableText
        tag="h2"
        value={title}
        onSave={(v) => updateField("title", v)}
        isEditable={isEditable}
        className="font-bold mb-1 block leading-tight"
        style={{ fontFamily: hFont, color: hColor, fontWeight: hWeight, textTransform: hTextTransform, fontSize: hSize }}
      />
      <div className="h-0.5 w-10 rounded-full mb-3" style={{ background: scheme.accent || scheme.primary }} />
      {subtitle && (
        <EditableText tag="p" value={subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs text-slate-500 max-w-2xl block" style={{ fontSize: paraSize }} />
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   SCREEN 6: STEP 6 - FULLY EDITABLE SLIDE CANVAS RENDERER
----------------------------------------------------------------- */
function SlideCanvasRenderer({ slide, portal, onUpdateField, isEditable = true, device = "desktop", selectedLayerId = null, onSelectLayer = null, globalTheme = null }) {
  if (!slide) return null;

  const [viewMode, setViewMode] = useState("editable"); // "editable" | "split" | "figma"

  const scheme = slide.colorScheme || {
    primary: "#ED193F",
    secondary: "#0B1530",
    accent: "#C59B27",
    gradient: "linear-gradient(135deg, #070E24 0%, #0F1D4A 55%, #1E3A8A 100%)",
    surface: "#F8FAFC",
    cardBg: "#FFFFFF",
    cardBorder: "#E2E8F0",
    accentSoft: "#DBEAFE",
    accentDeep: "#1E40AF",
    dark: false
  };

  const bgStyles = {
    "gradient-portal": scheme.gradient || `linear-gradient(135deg, ${scheme.secondary} 0%, ${scheme.primary} 100%)`,
    "clean-light": "#FFFFFF",
    "subtle-blue": scheme.surface || "#F8FAFC",
    "navy-accent": scheme.secondary || "#0B1530",
  };

  const currentBg = slide.customBg || bgStyles[slide.bgStyle] || (slide.theme === "dark" || scheme.dark ? scheme.secondary : "#FFFFFF");
  const isDark = slide.theme === "dark" || scheme.dark || (typeof currentBg === "string" && (currentBg.includes("linear-gradient") || currentBg.includes("#0") || currentBg.includes("#1") || currentBg.includes("rgba(11,") || currentBg.includes("rgba(15,")));
  const variant = slide.layoutVariant || (SECTION_LAYOUT_VARIANTS[slide.type]?.[0]?.id) || "default";
  const isEdgeToEdge = slide.type === "psd-layer-slide" || slide.type === "etcio-banner";

  // Dynamic Typography Presets — globalTheme takes highest priority
  const headingFont = globalTheme?.heading?.fontFamily
    ? globalTheme.heading.fontFamily.replace(/\s*\(Sans\)|\s*\(Serif\)/gi, "")
    : (slide.headingFont || scheme.fontFamily || (slide.stylePreset?.headingFont) || (slide.stylePresetId === "et-editorial" ? "'Playfair Display', Georgia, serif" : slide.stylePresetId === "creative-launch" ? "'Syne', sans-serif" : slide.stylePresetId === "ai-future" ? "'Space Grotesk', sans-serif" : slide.stylePresetId === "bfsi-conclave" ? "'Outfit', sans-serif" : slide.stylePresetId === "saas-tech" ? "'Plus Jakarta Sans', sans-serif" : FONT));
  const bodyFont = globalTheme?.typography?.fontFamily
    ? globalTheme.typography.fontFamily.replace(/\s*\(Sans\)|\s*\(Serif\)/gi, "")
    : (slide.bodyFont || scheme.fontFamily || (slide.stylePreset?.bodyFont) || FONT);

  // Resolve global theme overrides
  const globalBgColor = globalTheme?.body?.bgColor;
  const globalTextColor = globalTheme?.body?.textColor;
  const globalBgImage = globalTheme?.body?.bgImage;
  const globalThemeColor = globalTheme?.body?.themeColor;
  const globalHeadingColor = globalTheme?.heading?.color;
  const headingFontWeight = globalTheme?.heading?.fontWeight || "700";
  const headingTextTransform = globalTheme?.heading?.capitalization && globalTheme.heading.capitalization !== "Initial"
    ? globalTheme.heading.capitalization.toLowerCase()
    : "none";
  const headingSizeVal = globalTheme?.typography?.headingSize ? `${globalTheme.typography.headingSize}px` : undefined;
  const subheadingSizeVal = globalTheme?.typography?.subheadingSize ? `${globalTheme.typography.subheadingSize}px` : undefined;
  const paragraphSizeVal = globalTheme?.typography?.paragraphSize ? `${globalTheme.typography.paragraphSize}px` : undefined;
  // Merge scheme primary with globalThemeColor if set
  const effectivePrimary = globalThemeColor ? globalThemeColor : scheme.primary;

  // Generic Field & Array Updaters
  const updateField = (key, val) => {
    if (onUpdateField) onUpdateField(key, val);
  };

  const handleUpdateArrayItem = (arrayField, index, itemKey, newContent) => {
    if (!onUpdateField) return;
    const currentArray = slide[arrayField] || [];
    const updatedArray = currentArray.map((item, i) => {
      if (i !== index) return item;
      if (typeof item === "string") return newContent;
      return { ...item, [itemKey]: newContent };
    });
    onUpdateField(arrayField, updatedArray);
  };

  const handleAddItem = (arrayField, defaultObj) => {
    if (!onUpdateField) return;
    const currentArray = slide[arrayField] || [];
    onUpdateField(arrayField, [...currentArray, defaultObj]);
  };

  const handleRemoveItem = (arrayField, index) => {
    if (!onUpdateField) return;
    const currentArray = slide[arrayField] || [];
    onUpdateField(arrayField, currentArray.filter((_, i) => i !== index));
  };

  const handleEditImagePrompt = (label, currentVal, onSave) => {
    if (!isEditable) return;
    const res = window.prompt(`Enter image URL for ${label}:`, currentVal || "");
    if (res !== null) {
      onSave(res.trim());
    }
  };

  // Photopea-style Canvas Drag-to-Move Engine
  const psdCanvasRef = useRef(null);
  const psdDragRef = useRef(null);

  const handlePsdLayerMouseDown = (e, layer) => {
    if (!isEditable || layer.locked) return;
    if (onSelectLayer) onSelectLayer(layer.id);
    if (e.button !== 0) return; // Only primary mouse button

    const canvasEl = psdCanvasRef.current;
    if (!canvasEl) return;
    const canvasRect = canvasEl.getBoundingClientRect();

    psdDragRef.current = {
      layerId: layer.id,
      startX: e.clientX,
      startY: e.clientY,
      startLeftPct: typeof layer.leftPct === "number" ? layer.leftPct : 0,
      startTopPct: typeof layer.topPct === "number" ? layer.topPct : 0,
      canvasWidth: canvasRect.width,
      canvasHeight: canvasRect.height,
    };

    const handleMouseMove = (moveEvent) => {
      if (!psdDragRef.current) return;
      const { layerId, startX, startY, startLeftPct, startTopPct, canvasWidth, canvasHeight } = psdDragRef.current;
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      const dLeftPct = (dx / canvasWidth) * 100;
      const dTopPct = (dy / canvasHeight) * 100;

      const newLeftPct = Math.round(Math.max(-20, Math.min(100, startLeftPct + dLeftPct)) * 10) / 10;
      const newTopPct = Math.round(Math.max(-20, Math.min(100, startTopPct + dTopPct)) * 10) / 10;

      const updatedLayers = (slide.psdData?.layers || []).map((l) =>
        l.id === layerId ? { ...l, leftPct: newLeftPct, topPct: newTopPct } : l
      );
      if (onUpdateField) onUpdateField("psdData", { ...slide.psdData, layers: updatedLayers });
    };

    const handleMouseUp = () => {
      psdDragRef.current = null;
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  // Compute effective background taking into account global theme overrides
  const effectiveBg = globalBgColor && !isEdgeToEdge ? globalBgColor : currentBg;
  const effectiveTextColor = globalTextColor ? globalTextColor : (isDark ? "#FFFFFF" : C.ink);

  return (
    <div
      className="transition-all relative"
      style={{
        background: effectiveBg,
        color: effectiveTextColor,
        fontFamily: bodyFont,
        minHeight: isEdgeToEdge ? "auto" : 520,
        ...(globalBgImage && !isEdgeToEdge ? {
          backgroundImage: `url(${globalBgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        } : {}),
        "--heading-size": headingSizeVal || "24px",
        "--subheading-size": subheadingSizeVal || "16px",
        "--paragraph-size": paragraphSizeVal || "15px",
        "--heading-color": globalHeadingColor || (isDark ? "#FFFFFF" : C.ink),
        "--heading-weight": headingFontWeight,
        "--heading-transform": headingTextTransform,
        "--effective-primary": effectivePrimary,
      }}
    >
      {/* FIGMA LIVE DESIGN & FIDELITY CONTROLS */}
      {slide.figmaPreviewUrl && (
        <div className="px-6 py-2 bg-slate-900 text-white flex items-center justify-between border-b border-purple-500/30 text-xs">
          <div className="flex items-center gap-2">
            <Figma size={13} className="text-purple-400" />
            <span className="font-bold text-[11px] text-purple-200">Figma Live Design Sync</span>
            <span className="text-[10px] text-slate-400 font-mono">• {slide.sourceFrame || "Artboard"}</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-lg border border-slate-700">
            <button
              onClick={() => setViewMode("editable")}
              className={`px-2.5 py-1 rounded text-[10.5px] font-semibold transition-all ${
                viewMode === "editable" ? "bg-blue-600 text-white shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              ✏️ Live Editable Slide
            </button>
            <button
              onClick={() => setViewMode("split")}
              className={`px-2.5 py-1 rounded text-[10.5px] font-semibold transition-all ${
                viewMode === "split" ? "bg-purple-600 text-white shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              ⚡ Split Compare
            </button>
            <button
              onClick={() => setViewMode("figma")}
              className={`px-2.5 py-1 rounded text-[10.5px] font-semibold transition-all ${
                viewMode === "figma" ? "bg-purple-600 text-white shadow" : "text-slate-400 hover:text-white"
              }`}
            >
              🎨 Figma Artboard
            </button>
          </div>
        </div>
      )}

      {/* VIEW MODE 1: FULL FIGMA ARTBOARD VIEW */}
      {viewMode === "figma" && slide.figmaPreviewUrl && (
        <div className="p-6 bg-slate-950 flex flex-col items-center justify-center">
          <div className="max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl border border-purple-500/40 relative group">
            <img
              src={slide.figmaPreviewUrl}
              alt={slide.name}
              className="w-full h-auto object-contain bg-slate-900"
            />
            <div className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md text-white text-xs font-mono border border-white/20">
              Figma Native Pixel-Perfect Render (2x)
            </div>
          </div>
        </div>
      )}

      {/* VIEW MODE 2 & 3: EDITABLE SLIDE CANVAS OR SPLIT VIEW */}
      {viewMode !== "figma" && (
        <div className={isEdgeToEdge ? "w-full p-0" : `p-8 sm:p-12 ${viewMode === "split" ? "grid grid-cols-1 lg:grid-cols-2 gap-8 items-start" : ""}`}>
          
          {/* Split Mode Left Column: Figma Render */}
          {viewMode === "split" && slide.figmaPreviewUrl && (
            <div className="rounded-2xl overflow-hidden border border-purple-400/40 bg-slate-950 p-2 shadow-xl sticky top-20">
              <div className="px-3 py-1.5 mb-2 bg-purple-950/80 rounded-lg text-purple-200 text-[11px] font-bold flex items-center justify-between">
                <span>Figma Original Artboard Render</span>
                <span className="font-mono text-[10px] text-purple-400">100% Visual Fidelity</span>
              </div>
              <img
                src={slide.figmaPreviewUrl}
                alt="Figma Original"
                className="w-full h-auto rounded-lg object-contain"
              />
            </div>
          )}

          {/* Editable Live Microsite Column */}
          <div className="w-full">
            {!isEdgeToEdge && slide.psdImageUrl && (
              <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-2 shadow-sm">
                <div className="flex items-center justify-between px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <span>Top banner from Photoshop</span>
                  <span>Composite preview</span>
                </div>
                <img src={slide.psdImageUrl} alt="Imported Photoshop design" className="w-full h-auto rounded-lg object-contain" />
              </div>
            )}

            {/* Optional Section Hero / Media Banner Image */}
            {!isEdgeToEdge && slide.heroImage && (
              <div className="mb-6 rounded-2xl overflow-hidden relative group border border-slate-200 shadow-md">
                <img src={slide.heroImage} alt="Section Media" className="w-full h-56 sm:h-72 object-cover" />
                {isEditable && (
                  <div className="absolute top-3 right-3 flex items-center gap-2 bg-black/70 backdrop-blur-sm p-1.5 rounded-xl border border-white/20">
                    <button
                      onClick={() => handleEditImagePrompt("Hero Image", slide.heroImage, (url) => updateField("heroImage", url))}
                      className="px-2.5 py-1 rounded text-xs font-semibold text-white hover:bg-white/20 flex items-center gap-1"
                    >
                      <ImageIcon size={12} /> Change Image
                    </button>
                    <button
                      onClick={() => updateField("heroImage", "")}
                      className="px-2 py-1 rounded text-xs font-semibold text-red-300 hover:bg-red-500/30 flex items-center gap-1"
                    >
                      <Trash2 size={12} /> Remove
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* SLIDE HEADER LOCKUP (Only for standard non-banner sections) */}
            {!isEdgeToEdge && (
              <div className="flex items-center justify-between pb-6 mb-8 border-b" style={{ borderColor: isDark ? "rgba(255,255,255,0.12)" : C.line }}>
                <div className="flex items-center gap-2">
                  <div className="h-6 px-1.5 rounded flex items-center justify-center font-serif font-black text-xs" style={{ background: "linear-gradient(135deg, #DC2626, #991B1B)", color: "#fff" }}>
                    ET
                  </div>
                  <EditableText
                    tag="span"
                    value={slide.portalTitle || portal?.name || "The Economic Times"}
                    onSave={(v) => updateField("portalTitle", v)}
                    isEditable={isEditable}
                    className="text-xs font-bold tracking-tight"
                    style={{ color: isDark ? "#fff" : C.ink }}
                  />
                </div>

                <div className="flex items-center gap-3 text-xs" style={{ color: isDark ? "#93A0CC" : C.sub }}>
                  <EditableText tag="span" value={slide.navLink1 || "Overview"} onSave={(v) => updateField("navLink1", v)} isEditable={isEditable} />
                  <EditableText tag="span" value={slide.navLink2 || "Pillars"} onSave={(v) => updateField("navLink2", v)} isEditable={isEditable} />
                  <EditableText tag="span" value={slide.navLink3 || "Speakers"} onSave={(v) => updateField("navLink3", v)} isEditable={isEditable} />
                  <span className="px-2.5 py-1 rounded text-white font-medium text-[11px] shadow-sm flex items-center gap-1 cursor-pointer" style={{ background: scheme.primary }}>
                    <EditableText tag="span" value={slide.navLinkCta || "Register Now"} onSave={(v) => updateField("navLinkCta", v)} isEditable={isEditable} />
                  </span>

                  {isEditable && !slide.heroImage && (
                    <button
                      onClick={() => handleEditImagePrompt("Hero Media Image", "", (url) => updateField("heroImage", url))}
                      className="p-1 rounded text-slate-400 hover:text-blue-500 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                      title="Add Hero / Banner Image to this Section"
                    >
                      <ImageIcon size={14} />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* =========================================================
                SLIDE TYPE 1: HERO / TITLE SLIDE
                Variants: centered-classic | split-spotlight | bento-hero | minimal-editorial
               ========================================================= */}
            {slide.type === "hero" && (
              <>
                {/* VARIANT 1A: Centered Banner (Default) */}
                {(!variant || variant === "centered-classic") && (
                  <div className="text-center max-w-3xl mx-auto py-6">
                    <div className="mb-4">
                      <EditableText
                        tag="span"
                        value={slide.badge || "FEATURED CONCLAVE"}
                        onSave={(v) => updateField("badge", v)}
                        isEditable={isEditable}
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase"
                        style={{
                          background: isDark ? "rgba(255,255,255,0.15)" : scheme.accentSoft,
                          color: isDark ? "#FFFFFF" : scheme.accentDeep
                        }}
                      />
                    </div>

                    <EditableText
                      tag="h1"
                      value={slide.title}
                      onSave={(v) => updateField("title", v)}
                      isEditable={isEditable}
                      className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 leading-tight block"
                      style={{ fontFamily: headingFont }}
                    />

                    <EditableText
                      tag="p"
                      value={slide.subtitle}
                      onSave={(v) => updateField("subtitle", v)}
                      isEditable={isEditable}
                      className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-6 block"
                      style={{ color: isDark ? "#CBD5E1" : C.sub }}
                    />

                    <div className="mb-6">
                      <EditableText
                        tag="span"
                        value={slide.dateBadge || "October 2026 · Hybrid Conclave"}
                        onSave={(v) => updateField("dateBadge", v)}
                        isEditable={isEditable}
                        className="inline-block px-3 py-1 rounded-md text-xs font-mono"
                        style={{ background: isDark ? "rgba(255,255,255,0.10)" : "#F1F5F9", color: isDark ? "#E2E8F0" : C.sub }}
                      />
                    </div>

                    <div className="flex flex-wrap gap-3 justify-center items-center">
                      <button className="px-5 py-2.5 rounded-lg text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105" style={{ background: scheme.primary }}>
                        <EditableText
                          tag="span"
                          value={slide.primaryCta || "Reserve Seat"}
                          onSave={(v) => updateField("primaryCta", v)}
                          isEditable={isEditable}
                        />
                      </button>
                      <button className="px-5 py-2.5 rounded-lg text-xs font-semibold border transition-all" style={{ borderColor: isDark ? "rgba(255,255,255,0.25)" : C.line, color: isDark ? "#fff" : C.ink }}>
                        <EditableText
                          tag="span"
                          value={slide.secondaryCta || "Download Brief"}
                          onSave={(v) => updateField("secondaryCta", v)}
                          isEditable={isEditable}
                        />
                      </button>
                    </div>

                    <div className="mt-8 p-4 rounded-xl border flex items-center justify-around gap-4" style={{ background: isDark ? "rgba(255,255,255,0.04)" : scheme.surface, borderColor: isDark ? "rgba(255,255,255,0.12)" : scheme.cardBorder }}>
                      <div className="text-left">
                        <EditableText tag="p" value={slide.metaLabel1 || "Verified Platform"} onSave={(v) => updateField("metaLabel1", v)} isEditable={isEditable} className="text-[10px] uppercase font-bold text-slate-400 block" />
                        <EditableText tag="p" value={slide.metaVal1 || "The Economic Times Network"} onSave={(v) => updateField("metaVal1", v)} isEditable={isEditable} className="text-xs font-semibold block" />
                      </div>
                      <div className="h-6 w-px bg-slate-300 dark:bg-slate-700" />
                      <div className="text-left">
                        <EditableText tag="p" value={slide.metaLabel2 || "Accreditation"} onSave={(v) => updateField("metaLabel2", v)} isEditable={isEditable} className="text-[10px] uppercase font-bold text-slate-400 block" />
                        <EditableText tag="p" value={slide.metaVal2 || "Executive CPD Certified"} onSave={(v) => updateField("metaVal2", v)} isEditable={isEditable} className="text-xs font-semibold block" />
                      </div>
                      <div className="h-6 w-px bg-slate-300 dark:bg-slate-700" />
                      <div className="text-left">
                        <EditableText tag="p" value={slide.metaLabel3 || "Format"} onSave={(v) => updateField("metaLabel3", v)} isEditable={isEditable} className="text-[10px] uppercase font-bold text-slate-400 block" />
                        <EditableText tag="p" value={slide.metaVal3 || "Hybrid Global Conclave"} onSave={(v) => updateField("metaVal3", v)} isEditable={isEditable} className="text-xs font-semibold block" />
                      </div>
                    </div>
                  </div>
                )}

                {/* VARIANT 1B: Split Spotlight */}
                {variant === "split-spotlight" && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-4">
                    <div className="lg:col-span-7 text-left">
                      <div className="mb-3">
                        <EditableText
                          tag="span"
                          value={slide.badge || "LIVE SUMMIT"}
                          onSave={(v) => updateField("badge", v)}
                          isEditable={isEditable}
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase"
                          style={{ background: isDark ? "rgba(255,255,255,0.15)" : scheme.accentSoft, color: isDark ? "#FFFFFF" : scheme.accentDeep }}
                        />
                      </div>
                      <EditableText
                        tag="h1"
                        value={slide.title}
                        onSave={(v) => updateField("title", v)}
                        isEditable={isEditable}
                        className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 leading-tight block"
                        style={{ fontFamily: headingFont }}
                      />
                      <EditableText
                        tag="p"
                        value={slide.subtitle}
                        onSave={(v) => updateField("subtitle", v)}
                        isEditable={isEditable}
                        className="text-sm leading-relaxed mb-6 block"
                        style={{ color: isDark ? "#CBD5E1" : C.sub }}
                      />
                      <div className="flex flex-wrap gap-3 items-center">
                        <button className="px-5 py-2.5 rounded-lg text-xs font-semibold text-white shadow-lg" style={{ background: scheme.primary }}>
                          <EditableText tag="span" value={slide.primaryCta || "Reserve Seat"} onSave={(v) => updateField("primaryCta", v)} isEditable={isEditable} />
                        </button>
                        <button className="px-5 py-2.5 rounded-lg text-xs font-semibold border" style={{ borderColor: isDark ? "rgba(255,255,255,0.25)" : C.line, color: isDark ? "#fff" : C.ink }}>
                          <EditableText tag="span" value={slide.secondaryCta || "Download Brief"} onSave={(v) => updateField("secondaryCta", v)} isEditable={isEditable} />
                        </button>
                      </div>
                    </div>

                    {/* Right Spotlight Card */}
                    <div className="lg:col-span-5 p-6 rounded-2xl border shadow-xl backdrop-blur-md" style={{ background: isDark ? "rgba(255,255,255,0.06)" : "#FFFFFF", borderColor: isDark ? "rgba(255,255,255,0.15)" : scheme.cardBorder }}>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <EditableText tag="span" value={slide.spotlightBadge || "Live Executive Registration"} onSave={(v) => updateField("spotlightBadge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider text-emerald-500" />
                      </div>
                      <div className="space-y-3 mb-5">
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between text-xs">
                          <span className="text-slate-500">Date & Schedule</span>
                          <EditableText tag="span" value={slide.dateBadge || "October 2026"} onSave={(v) => updateField("dateBadge", v)} isEditable={isEditable} className="font-semibold" />
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between text-xs">
                          <span className="text-slate-500">Format</span>
                          <EditableText tag="span" value={slide.formatDesc || "Hybrid Leadership Conclave"} onSave={(v) => updateField("formatDesc", v)} isEditable={isEditable} className="font-semibold" />
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between text-xs">
                          <span className="text-slate-500">Certification</span>
                          <EditableText tag="span" value={slide.certDesc || "Executive CPD Accredited"} onSave={(v) => updateField("certDesc", v)} isEditable={isEditable} className="font-semibold" />
                        </div>
                      </div>
                      <div className="p-3 rounded-xl text-center text-xs font-semibold" style={{ background: scheme.primary + "15", color: scheme.primary }}>
                        <EditableText tag="span" value={slide.attendeeText || "✓ 450+ Enterprise Leaders Attending"} onSave={(v) => updateField("attendeeText", v)} isEditable={isEditable} />
                      </div>
                    </div>
                  </div>
                )}

                {/* VARIANT 1C: Bento Grid Hero */}
                {variant === "bento-hero" && (
                  <div className="py-4">
                    <div className="text-center max-w-2xl mx-auto mb-8">
                      <div className="mb-3">
                        <EditableText
                          tag="span"
                          value={slide.badge || "KEYNOTE FOCUS"}
                          onSave={(v) => updateField("badge", v)}
                          isEditable={isEditable}
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase"
                          style={{ background: scheme.accentSoft, color: scheme.accentDeep }}
                        />
                      </div>
                      <EditableText
                        tag="h1"
                        value={slide.title}
                        onSave={(v) => updateField("title", v)}
                        isEditable={isEditable}
                        className="text-3xl sm:text-4xl font-bold tracking-tight mb-2 block"
                        style={{ fontFamily: headingFont }}
                      />
                      <EditableText
                        tag="p"
                        value={slide.subtitle}
                        onSave={(v) => updateField("subtitle", v)}
                        isEditable={isEditable}
                        className="text-xs sm:text-sm text-slate-400 block"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2 p-5 rounded-2xl border text-left flex flex-col justify-between" style={{ background: isDark ? "rgba(255,255,255,0.05)" : "#FFFFFF", borderColor: isDark ? "rgba(255,255,255,0.12)" : scheme.cardBorder }}>
                        <div>
                          <EditableText tag="span" value={slide.focusTag || "Strategic Focus"} onSave={(v) => updateField("focusTag", v)} isEditable={isEditable} className="text-[10px] font-bold uppercase tracking-wider text-blue-400 block mb-1" />
                          <EditableText tag="h3" value={slide.focusTitle || "Flagship Industry Conclave"} onSave={(v) => updateField("focusTitle", v)} isEditable={isEditable} className="text-base font-bold mb-2 block" />
                          <EditableText tag="p" value={slide.focusDesc || "Bringing together top C-Suite executives, architects, and founders for high-impact keynotes."} onSave={(v) => updateField("focusDesc", v)} isEditable={isEditable} className="text-xs text-slate-500 leading-relaxed block" />
                        </div>
                        <div className="flex gap-2 mt-4">
                          <span className="text-[11px] px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-400 font-semibold">Keynotes</span>
                          <span className="text-[11px] px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-400 font-semibold">Roundtables</span>
                          <span className="text-[11px] px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 font-semibold">Networking</span>
                        </div>
                      </div>

                      <div className="p-5 rounded-2xl border text-center flex flex-col justify-between" style={{ background: isDark ? "rgba(255,255,255,0.05)" : scheme.surface, borderColor: isDark ? "rgba(255,255,255,0.12)" : scheme.cardBorder }}>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Schedule</span>
                          <EditableText tag="p" value={slide.dateBadge || "October 2026"} onSave={(v) => updateField("dateBadge", v)} isEditable={isEditable} className="text-sm font-bold mb-2 block" />
                          <p className="text-[11px] text-slate-500">Live Webcast & In-Person</p>
                        </div>
                        <button className="mt-4 w-full py-2.5 rounded-xl text-xs font-bold text-white shadow-md" style={{ background: scheme.primary }}>
                          <EditableText tag="span" value={slide.primaryCta || "Reserve Seat"} onSave={(v) => updateField("primaryCta", v)} isEditable={isEditable} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* VARIANT 1D: Minimal Editorial Masthead */}
                {variant === "minimal-editorial" && (
                  <div className="py-6 text-left max-w-3xl mx-auto">
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b" style={{ borderColor: isDark ? "rgba(255,255,255,0.15)" : C.line }}>
                      <EditableText tag="span" value={slide.badge || "The Economic Times · Executive Conclave Series"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-serif font-bold uppercase tracking-widest text-red-600" />
                    </div>
                    <div className="border-l-4 pl-5 my-4" style={{ borderColor: "#DC2626" }}>
                      <EditableText
                        tag="h1"
                        value={slide.title}
                        onSave={(v) => updateField("title", v)}
                        isEditable={isEditable}
                        className="text-3xl sm:text-4xl font-serif font-bold tracking-tight leading-tight block"
                        style={{ fontFamily: headingFont }}
                      />
                    </div>
                    <EditableText
                      tag="p"
                      value={slide.subtitle}
                      onSave={(v) => updateField("subtitle", v)}
                      isEditable={isEditable}
                      className="text-sm sm:text-base leading-relaxed text-slate-500 mb-6 italic block"
                    />
                    <div className="flex items-center gap-3">
                      <button className="px-5 py-2.5 rounded-lg text-xs font-bold text-white shadow" style={{ background: "#DC2626" }}>
                        <EditableText tag="span" value={slide.primaryCta || "Register for Briefing"} onSave={(v) => updateField("primaryCta", v)} isEditable={isEditable} />
                      </button>
                      <button className="px-5 py-2.5 rounded-lg text-xs font-semibold border" style={{ borderColor: C.line }}>
                        <EditableText tag="span" value={slide.secondaryCta || "View Agenda"} onSave={(v) => updateField("secondaryCta", v)} isEditable={isEditable} />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* =========================================================
                SLIDE TYPE 2: SPLIT OVERVIEW / PROBLEM & SOLUTION
                Variants: cards-comparison | horizontal-split | bento-overview
               ========================================================= */}
            {slide.type === "split-overview" && (
              <div>
                <div className="mb-6">
                  <div className="mb-1">
                    <EditableText tag="span" value={slide.badge || "STRATEGIC OVERVIEW"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider" style={{ color: scheme.primary }} />
                  </div>
                  <EditableText tag="h2" value={slide.title} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-2xl font-bold mb-2 block" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs text-slate-500 max-w-2xl block" />
                </div>

                {/* VARIANT 2A: Cards Comparison (Default) */}
                {(!variant || variant === "cards-comparison") && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-5 rounded-xl border bg-white shadow-sm relative group" style={{ borderColor: scheme.cardBorder }}>
                      <div className="flex items-center justify-between mb-3 text-red-600">
                        <div className="flex items-center gap-2">
                          <Minus size={16} />
                          <EditableText tag="h3" value={slide.leftCol?.heading || "The Industry Challenge"} onSave={(v) => updateField("leftCol", { ...(slide.leftCol || {}), heading: v })} isEditable={isEditable} className="text-sm font-bold" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2.5">
                        {(slide.leftCol?.points || []).map((pt, i) => (
                          <div key={i} className="flex items-start justify-between gap-2 text-xs text-slate-600 group/pt">
                            <div className="flex items-start gap-2 flex-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                              <EditableText tag="span" value={pt} onSave={(newPt) => {
                                const pts = [...(slide.leftCol?.points || [])];
                                pts[i] = newPt;
                                updateField("leftCol", { ...(slide.leftCol || {}), points: pts });
                              }} isEditable={isEditable} className="flex-1" />
                            </div>
                            {isEditable && (
                              <button onClick={() => {
                                const pts = (slide.leftCol?.points || []).filter((_, idx) => idx !== i);
                                updateField("leftCol", { ...(slide.leftCol || {}), points: pts });
                              }} className="opacity-0 group-hover/pt:opacity-100 text-slate-400 hover:text-red-600 p-0.5" title="Remove point">
                                <X size={12} />
                              </button>
                            )}
                          </div>
                        ))}
                        {isEditable && (
                          <button onClick={() => {
                            const pts = [...(slide.leftCol?.points || []), "New challenge point description"];
                            updateField("leftCol", { ...(slide.leftCol || {}), points: pts });
                          }} className="mt-2 text-[11px] font-semibold text-red-600 hover:underline flex items-center gap-1">
                            <Plus size={12} /> Add Challenge Point
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="p-5 rounded-xl border bg-white shadow-sm relative group" style={{ borderColor: scheme.cardBorder }}>
                      <div className="flex items-center justify-between mb-3" style={{ color: scheme.primary }}>
                        <div className="flex items-center gap-2">
                          <Plus size={16} />
                          <EditableText tag="h3" value={slide.rightCol?.heading || "The Strategic Solution"} onSave={(v) => updateField("rightCol", { ...(slide.rightCol || {}), heading: v })} isEditable={isEditable} className="text-sm font-bold" />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2.5">
                        {(slide.rightCol?.points || []).map((pt, i) => (
                          <div key={i} className="flex items-start justify-between gap-2 text-xs text-slate-600 group/pt">
                            <div className="flex items-start gap-2 flex-1">
                              <CheckCircle2 size={13} style={{ color: scheme.primary }} className="mt-0.5 shrink-0" />
                              <EditableText tag="span" value={pt} onSave={(newPt) => {
                                const pts = [...(slide.rightCol?.points || [])];
                                pts[i] = newPt;
                                updateField("rightCol", { ...(slide.rightCol || {}), points: pts });
                              }} isEditable={isEditable} className="flex-1" />
                            </div>
                            {isEditable && (
                              <button onClick={() => {
                                const pts = (slide.rightCol?.points || []).filter((_, idx) => idx !== i);
                                updateField("rightCol", { ...(slide.rightCol || {}), points: pts });
                              }} className="opacity-0 group-hover/pt:opacity-100 text-slate-400 hover:text-red-600 p-0.5" title="Remove point">
                                <X size={12} />
                              </button>
                            )}
                          </div>
                        ))}
                        {isEditable && (
                          <button onClick={() => {
                            const pts = [...(slide.rightCol?.points || []), "New solution takeaway point"];
                            updateField("rightCol", { ...(slide.rightCol || {}), points: pts });
                          }} className="mt-2 text-[11px] font-semibold hover:underline flex items-center gap-1" style={{ color: scheme.primary }}>
                            <Plus size={12} /> Add Solution Point
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* VARIANT 2B: Horizontal Split Sidebar */}
                {variant === "horizontal-split" && (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-4 p-5 rounded-xl border flex flex-col justify-between" style={{ background: scheme.primary + "10", borderColor: scheme.primary + "30" }}>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">Strategic Thesis</span>
                        <EditableText tag="h3" value={slide.thesisTitle || "Modern Framework"} onSave={(v) => updateField("thesisTitle", v)} isEditable={isEditable} className="text-base font-bold mt-1 mb-2 block" />
                        <EditableText tag="p" value={slide.thesisDesc || "Addressing critical bottleneck vectors with enterprise-grade resilience."} onSave={(v) => updateField("thesisDesc", v)} isEditable={isEditable} className="text-xs text-slate-600 leading-relaxed block" />
                      </div>
                      {slide.highlightMetric && (
                        <div className="mt-4 pt-3 border-t border-blue-200">
                          <EditableText tag="p" value={slide.highlightMetric.value} onSave={(v) => updateField("highlightMetric", { ...(slide.highlightMetric || {}), value: v })} isEditable={isEditable} className="text-2xl font-black text-blue-700 block" />
                          <EditableText tag="p" value={slide.highlightMetric.label} onSave={(v) => updateField("highlightMetric", { ...(slide.highlightMetric || {}), label: v })} isEditable={isEditable} className="text-[10px] font-semibold text-slate-600 block" />
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-8 p-5 rounded-xl border bg-white" style={{ borderColor: scheme.cardBorder }}>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Key Action Points & Pillars</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[...(slide.leftCol?.points || []), ...(slide.rightCol?.points || [])].slice(0, 6).map((pt, i) => (
                          <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-100 flex items-start gap-2 text-xs">
                            <CheckCircle2 size={13} className="text-blue-600 shrink-0 mt-0.5" />
                            <EditableText tag="span" value={pt} onSave={(v) => {
                              const pts = [...(slide.rightCol?.points || [])];
                              pts[i] = v;
                              updateField("rightCol", { ...(slide.rightCol || {}), points: pts });
                            }} isEditable={isEditable} className="text-slate-700 flex-1" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* VARIANT 2C: Bento Overview */}
                {variant === "bento-overview" && (
                  <div className="space-y-4">
                    <div className="p-5 rounded-xl border bg-white flex items-center justify-between" style={{ borderColor: scheme.cardBorder }}>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">Executive Takeaway</span>
                        <EditableText tag="h3" value={slide.rightCol?.heading || "The Strategic Solution"} onSave={(v) => updateField("rightCol", { ...(slide.rightCol || {}), heading: v })} isEditable={isEditable} className="text-base font-bold text-slate-900 mt-0.5 block" />
                        <EditableText tag="p" value={(slide.rightCol?.points || [])[0] || "Structured architectural clarity for high-scale environments."} onSave={(v) => {
                          const pts = [...(slide.rightCol?.points || [])];
                          pts[0] = v;
                          updateField("rightCol", { ...(slide.rightCol || {}), points: pts });
                        }} isEditable={isEditable} className="text-xs text-slate-500 mt-1 max-w-xl block" />
                      </div>
                      {slide.highlightMetric && (
                        <div className="text-right shrink-0 pl-4">
                          <EditableText tag="span" value={slide.highlightMetric.value} onSave={(v) => updateField("highlightMetric", { ...(slide.highlightMetric || {}), value: v })} isEditable={isEditable} className="text-2xl font-black block" style={{ color: scheme.primary }} />
                          <EditableText tag="p" value={slide.highlightMetric.label} onSave={(v) => updateField("highlightMetric", { ...(slide.highlightMetric || {}), label: v })} isEditable={isEditable} className="text-[10px] text-slate-500 block" />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {(!variant || variant === "cards-comparison") && slide.highlightMetric && (
                  <div className="mt-6 p-4 rounded-xl border flex items-center justify-between" style={{ background: scheme.surface, borderColor: scheme.cardBorder }}>
                    <div>
                      <EditableText tag="p" value={slide.highlightMetric.label} onSave={(v) => updateField("highlightMetric", { ...(slide.highlightMetric || {}), label: v })} isEditable={isEditable} className="text-xs font-bold block" style={{ color: scheme.secondary }} />
                      <p className="text-[11px] text-slate-500">Measured across participating global enterprise cohorts</p>
                    </div>
                    <EditableText tag="span" value={slide.highlightMetric.value} onSave={(v) => updateField("highlightMetric", { ...(slide.highlightMetric || {}), value: v })} isEditable={isEditable} className="text-2xl font-black block" style={{ color: scheme.primary }} />
                  </div>
                )}
              </div>
            )}

            {/* =========================================================
                SLIDE TYPE 3: PILLARS GRID
                Variants: grid-2col | numbered-list | 3-column-cards
               ========================================================= */}
            {slide.type === "pillars-grid" && (
              <div>
                <div className="mb-6">
                  <div className="mb-1">
                    <EditableText tag="span" value={slide.badge || "TRACK PILLARS"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider" style={{ color: scheme.primary }} />
                  </div>
                  <EditableText tag="h2" value={slide.title} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-2xl font-bold mb-2 block" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs text-slate-500 max-w-2xl block" />
                </div>

                {/* VARIANT 3A: 2x2 Grid (Default) */}
                {(!variant || variant === "grid-2col") && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(slide.items || []).map((pillar, i) => (
                      <div key={i} className="p-4 rounded-xl border bg-white shadow-sm hover:shadow-md transition-all relative group" style={{ borderColor: scheme.cardBorder }}>
                        <div className="flex items-center justify-between mb-2">
                          <EditableText
                            tag="span"
                            value={pillar.tag || `Track 0${i + 1}`}
                            onSave={(v) => handleUpdateArrayItem("items", i, "tag", v)}
                            isEditable={isEditable}
                            className="px-2 py-0.5 rounded text-[10px] font-bold uppercase"
                            style={{ background: scheme.accentSoft, color: scheme.accentDeep }}
                          />
                          <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full" style={{ background: scheme.primary }} />
                            {isEditable && (
                              <button onClick={() => handleRemoveItem("items", i)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-600 rounded transition-all" title="Delete card">
                                <Trash2 size={12} />
                              </button>
                            )}
                          </div>
                        </div>
                        <EditableText tag="h3" value={pillar.title} onSave={(v) => handleUpdateArrayItem("items", i, "title", v)} isEditable={isEditable} className="text-sm font-bold text-slate-900 mb-1.5 block" />
                        <EditableText tag="p" value={pillar.desc} onSave={(v) => handleUpdateArrayItem("items", i, "desc", v)} isEditable={isEditable} className="text-xs text-slate-600 leading-relaxed block" />
                      </div>
                    ))}
                    {isEditable && (
                      <div className="col-span-full flex justify-center mt-2">
                        <button onClick={() => handleAddItem("items", { title: "New Strategic Track", desc: "Detailed takeaway describing this program track.", tag: `Track 0${(slide.items || []).length + 1}` })} className="px-3.5 py-1.5 rounded-lg border border-dashed border-blue-300 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-all flex items-center gap-1.5 shadow-2xs">
                          <Plus size={13} /> Add Pillar Track
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* VARIANT 3B: Numbered Milestones List */}
                {variant === "numbered-list" && (
                  <div className="flex flex-col gap-3">
                    {(slide.items || []).map((pillar, i) => (
                      <div key={i} className="p-4 rounded-xl border bg-white shadow-sm flex items-start gap-4 relative group" style={{ borderColor: scheme.cardBorder }}>
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm text-white shrink-0 shadow" style={{ background: scheme.primary }}>
                          0{i + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <EditableText tag="h3" value={pillar.title} onSave={(v) => handleUpdateArrayItem("items", i, "title", v)} isEditable={isEditable} className="text-sm font-bold text-slate-900" />
                              <EditableText tag="span" value={pillar.tag || `Pillar 0${i + 1}`} onSave={(v) => handleUpdateArrayItem("items", i, "tag", v)} isEditable={isEditable} className="px-2 py-0.5 rounded text-[9px] font-bold uppercase" style={{ background: scheme.surface, color: scheme.primary }} />
                            </div>
                            {isEditable && (
                              <button onClick={() => handleRemoveItem("items", i)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-600" title="Delete">
                                <Trash2 size={12} />
                              </button>
                            )}
                          </div>
                          <EditableText tag="p" value={pillar.desc} onSave={(v) => handleUpdateArrayItem("items", i, "desc", v)} isEditable={isEditable} className="text-xs text-slate-600 leading-relaxed block" />
                        </div>
                      </div>
                    ))}
                    {isEditable && (
                      <div className="flex justify-center mt-2">
                        <button onClick={() => handleAddItem("items", { title: "New Milestone", desc: "Key operational deliverable or framework focus.", tag: `Pillar 0${(slide.items || []).length + 1}` })} className="px-3.5 py-1.5 rounded-lg border border-dashed border-blue-300 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-all flex items-center gap-1.5">
                          <Plus size={13} /> Add Milestone Item
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* VARIANT 3C: 3-Column Focus Cards */}
                {variant === "3-column-cards" && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {(slide.items || []).map((pillar, i) => (
                      <div key={i} className="rounded-xl border bg-white overflow-hidden shadow-sm flex flex-col justify-between relative group" style={{ borderColor: scheme.cardBorder }}>
                        <div className="h-1.5 w-full" style={{ background: i === 0 ? scheme.primary : i === 1 ? scheme.accent || "#7A4FE0" : "#10B981" }} />
                        <div className="p-4 flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <EditableText tag="span" value={pillar.tag || `Feature 0${i + 1}`} onSave={(v) => handleUpdateArrayItem("items", i, "tag", v)} isEditable={isEditable} className="px-2 py-0.5 rounded text-[10px] font-bold uppercase inline-block" style={{ background: scheme.surface, color: scheme.primary }} />
                            {isEditable && (
                              <button onClick={() => handleRemoveItem("items", i)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-600" title="Delete">
                                <Trash2 size={12} />
                              </button>
                            )}
                          </div>
                          <EditableText tag="h3" value={pillar.title} onSave={(v) => handleUpdateArrayItem("items", i, "title", v)} isEditable={isEditable} className="text-sm font-bold text-slate-900 mb-1.5 block" />
                          <EditableText tag="p" value={pillar.desc} onSave={(v) => handleUpdateArrayItem("items", i, "desc", v)} isEditable={isEditable} className="text-xs text-slate-600 leading-relaxed block" />
                        </div>
                      </div>
                    ))}
                    {isEditable && (
                      <div className="col-span-full flex justify-center mt-2">
                        <button onClick={() => handleAddItem("items", { title: "New Feature Focus", desc: "Core architectural capability or strategic roadmap pillar.", tag: `Feature 0${(slide.items || []).length + 1}` })} className="px-3.5 py-1.5 rounded-lg border border-dashed border-blue-300 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-all flex items-center gap-1.5">
                          <Plus size={13} /> Add Feature Column
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* =========================================================
                SLIDE TYPE: PRODUCT HIGHLIGHTS & CAPABILITIES
                Variants: bento-telemetry | horizontal-specs | grid-4col
               ========================================================= */}
            {slide.type === "product-highlights" && (
              <div>
                <div className="mb-6">
                  <div className="mb-1">
                    <EditableText tag="span" value={slide.badge || "CORE CAPABILITIES"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider" style={{ color: scheme.accent || scheme.primary }} />
                  </div>
                  <EditableText tag="h2" value={slide.title} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-2xl sm:text-3xl font-bold mb-2 block" style={{ color: isDark ? "#FFFFFF" : C.ink, fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs sm:text-sm max-w-2xl block" style={{ color: isDark ? "#94A3B8" : C.sub }} />
                </div>

                {/* VARIANT A: Bento Telemetry Cards (Default) */}
                {(!variant || variant === "bento-telemetry") && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(slide.items || []).map((feat, i) => (
                      <div key={i} className="p-5 rounded-2xl border transition-all hover:-translate-y-0.5 relative group" style={{ background: isDark ? "rgba(255,255,255,0.05)" : "#FFFFFF", borderColor: isDark ? "rgba(255,255,255,0.12)" : scheme.cardBorder }}>
                        <div className="flex items-center justify-between mb-3">
                          <EditableText tag="span" value={feat.tag || `Feature 0${i + 1}`} onSave={(v) => handleUpdateArrayItem("items", i, "tag", v)} isEditable={isEditable} className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider" style={{ background: isDark ? "rgba(16,185,129,0.15)" : scheme.accentSoft, color: isDark ? "#34D399" : scheme.accentDeep }} />
                          <div className="flex items-center gap-2">
                            <EditableText tag="span" value={feat.metric || "+40% Gain"} onSave={(v) => handleUpdateArrayItem("items", i, "metric", v)} isEditable={isEditable} className="text-xs font-mono font-bold px-2 py-0.5 rounded" style={{ background: isDark ? "rgba(255,255,255,0.1)" : "#F1F5F9", color: isDark ? "#60A5FA" : scheme.primary }} />
                            {isEditable && (
                              <button onClick={() => handleRemoveItem("items", i)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500" title="Delete">
                                <Trash2 size={12} />
                              </button>
                            )}
                          </div>
                        </div>
                        <EditableText tag="h3" value={feat.title} onSave={(v) => handleUpdateArrayItem("items", i, "title", v)} isEditable={isEditable} className="text-base font-bold mb-1.5 block" style={{ color: isDark ? "#FFFFFF" : "#0F172A" }} />
                        <EditableText tag="p" value={feat.desc} onSave={(v) => handleUpdateArrayItem("items", i, "desc", v)} isEditable={isEditable} className="text-xs leading-relaxed block" style={{ color: isDark ? "#94A3B8" : "#475569" }} />
                      </div>
                    ))}
                    {isEditable && (
                      <div className="col-span-full flex justify-center mt-2">
                        <button onClick={() => handleAddItem("items", { title: "New Enterprise Capability", desc: "Engineered for autonomous throughput and policy enforcement.", tag: "Capability", metric: "99.9%" })} className="px-3.5 py-1.5 rounded-lg border border-dashed border-blue-300 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-all flex items-center gap-1.5">
                          <Plus size={13} /> Add Feature Card
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* =========================================================
                SLIDE TYPE 4: METRICS & IMPACT
                Variants: grid-4 | hero-metric-strip | horizontal-stat-bar
               ========================================================= */}
            {slide.type === "metrics-grid" && (
              <div>
                <div className="mb-6">
                  <div className="mb-1">
                    <EditableText tag="span" value={slide.badge || "PROVEN BENCHMARKS"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider" style={{ color: scheme.accent || "#38BDF8" }} />
                  </div>
                  <EditableText tag="h2" value={slide.title} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-2xl font-bold mb-2 text-white block" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs text-slate-300 max-w-2xl block" />
                </div>

                {/* VARIANT 4A: 4-Stat Quad Grid (Default) */}
                {(!variant || variant === "grid-4") && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {(slide.stats || []).map((st, i) => (
                      <div key={i} className="p-4 rounded-xl border bg-white/5 border-white/10 text-white backdrop-blur-sm relative group">
                        <div className="flex items-center justify-between mb-2">
                          <EditableText tag="span" value={st.change || "Audited"} onSave={(v) => handleUpdateArrayItem("stats", i, "change", v)} isEditable={isEditable} className="text-[10px] font-bold px-2 py-0.5 rounded-full inline-block" style={{ background: scheme.primary + "30", color: scheme.accent || "#38BDF8" }} />
                          {isEditable && (
                            <button onClick={() => handleRemoveItem("stats", i)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-400" title="Delete">
                              <Trash2 size={12} />
                            </button>
                          )}
                        </div>
                        <EditableText tag="p" value={st.value} onSave={(v) => handleUpdateArrayItem("stats", i, "value", v)} isEditable={isEditable} className="text-2xl font-black mb-1 block" style={{ color: scheme.accent || "#FFFFFF" }} />
                        <EditableText tag="p" value={st.label} onSave={(v) => handleUpdateArrayItem("stats", i, "label", v)} isEditable={isEditable} className="text-xs font-semibold text-slate-200 mb-1 block" />
                        <EditableText tag="p" value={st.desc} onSave={(v) => handleUpdateArrayItem("stats", i, "desc", v)} isEditable={isEditable} className="text-[10px] text-slate-400 block" />
                      </div>
                    ))}
                    {isEditable && (
                      <div className="col-span-full flex justify-center mt-2">
                        <button onClick={() => handleAddItem("stats", { value: "98.4%", label: "SLA Adherence", desc: "Verified enterprise uptime", change: "+15% YoY" })} className="px-3.5 py-1.5 rounded-lg border border-dashed border-blue-400/50 text-xs font-bold text-blue-300 hover:bg-white/10 transition-all flex items-center gap-1.5">
                          <Plus size={13} /> Add Metric Stat
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* =========================================================
                SLIDE TYPE 5: SPEAKERS GRID
                Variants: cards-3col | spotlight-keynote | sleek-horizontal-list
               ========================================================= */}
            {slide.type === "speakers-grid" && (
              <div>
                <div className="mb-6">
                  <div className="mb-1">
                    <EditableText tag="span" value={slide.badge || "FACULTY & LEADERSHIP"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider" style={{ color: scheme.primary }} />
                  </div>
                  <EditableText tag="h2" value={slide.title} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-2xl font-bold mb-2 block" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs text-slate-500 max-w-2xl block" />
                </div>

                {/* VARIANT 5A: 3-Column Cards (Default) */}
                {(!variant || variant === "cards-3col") && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {(slide.speakers || []).map((spk, i) => (
                      <div key={i} className="p-4 rounded-xl border bg-white shadow-sm text-center relative group" style={{ borderColor: scheme.cardBorder }}>
                        {isEditable && (
                          <button onClick={() => handleRemoveItem("speakers", i)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 absolute top-2 right-2 transition-all" title="Delete speaker">
                            <Trash2 size={13} />
                          </button>
                        )}
                        {/* Speaker Avatar — Clickable & Editable Image URL */}
                        <div
                          onClick={() => handleEditImagePrompt(`Speaker Photo for ${spk.name}`, spk.avatar, (url) => handleUpdateArrayItem("speakers", i, "avatar", url))}
                          className="w-16 h-16 rounded-full mx-auto mb-3 relative group/avatar cursor-pointer overflow-hidden flex items-center justify-center font-bold text-base text-white shadow"
                          style={{ background: `linear-gradient(135deg, ${scheme.primary}, ${scheme.secondary})` }}
                          title={isEditable ? "Click to change photo URL" : ""}
                        >
                          {spk.avatar ? (
                            <img src={spk.avatar} alt={spk.name} className="w-full h-full object-cover" />
                          ) : (
                            <span>{(spk.name || "S").split(" ").map((n) => n[0]).join("")}</span>
                          )}
                          {isEditable && (
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/avatar:opacity-100 transition-opacity flex items-center justify-center text-white">
                              <ImageIcon size={14} />
                            </div>
                          )}
                        </div>

                        <EditableText tag="h3" value={spk.name} onSave={(v) => handleUpdateArrayItem("speakers", i, "name", v)} isEditable={isEditable} className="text-sm font-bold text-slate-900 mb-0.5 block" />
                        <EditableText tag="p" value={spk.role} onSave={(v) => handleUpdateArrayItem("speakers", i, "role", v)} isEditable={isEditable} className="text-xs font-medium mb-2 block" style={{ color: scheme.primary }} />
                        <div className="p-2 rounded-lg border text-[11px] text-slate-600" style={{ background: scheme.surface, borderColor: scheme.cardBorder }}>
                          <EditableText tag="span" value={spk.topic} onSave={(v) => handleUpdateArrayItem("speakers", i, "topic", v)} isEditable={isEditable} className="block" />
                        </div>
                      </div>
                    ))}
                    {isEditable && (
                      <div className="col-span-full flex justify-center mt-2">
                        <button onClick={() => handleAddItem("speakers", { name: "Distinguished Leader", role: "Chief Information Officer", topic: "Keynote: Next-Gen Enterprise Compute & AI Integration" })} className="px-3.5 py-1.5 rounded-lg border border-dashed border-blue-300 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-all flex items-center gap-1.5 shadow-2xs">
                          <Plus size={13} /> Add Speaker Card
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* =========================================================
                SLIDE TYPE: TESTIMONIALS & SOCIAL PROOF
                Variants: quote-cards-3 | spotlight-quote | masonry-social
               ========================================================= */}
            {slide.type === "testimonials-grid" && (
              <div>
                <div className="mb-6">
                  <div className="mb-1">
                    <EditableText tag="span" value={slide.badge || "EXECUTIVE ENDORSEMENTS"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider" style={{ color: scheme.accent || scheme.primary }} />
                  </div>
                  <EditableText tag="h2" value={slide.title} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-2xl sm:text-3xl font-bold mb-2 block" style={{ color: isDark ? "#FFFFFF" : C.ink, fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs sm:text-sm max-w-2xl block" style={{ color: isDark ? "#94A3B8" : C.sub }} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {(slide.testimonials || []).map((t, i) => (
                    <div key={i} className="p-5 rounded-2xl border flex flex-col justify-between relative group" style={{ background: isDark ? "rgba(255,255,255,0.05)" : "#FFFFFF", borderColor: isDark ? "rgba(255,255,255,0.12)" : scheme.cardBorder }}>
                      {isEditable && (
                        <button onClick={() => handleRemoveItem("testimonials", i)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 absolute top-3 right-3" title="Delete">
                          <Trash2 size={13} />
                        </button>
                      )}
                      <div>
                        <div className="flex items-center gap-1 text-amber-400 mb-3">
                          {[...Array(t.rating || 5)].map((_, si) => (
                            <Star key={si} size={13} fill="#FBBF24" color="#FBBF24" />
                          ))}
                        </div>
                        <EditableText tag="p" value={t.quote} onSave={(v) => handleUpdateArrayItem("testimonials", i, "quote", v)} isEditable={isEditable} className="text-xs leading-relaxed italic mb-4 block" style={{ color: isDark ? "#E2E8F0" : "#334155" }} />
                      </div>
                      <div className="pt-3 border-t flex items-center justify-between" style={{ borderColor: isDark ? "rgba(255,255,255,0.1)" : "#F1F5F9" }}>
                        <div className="flex items-center gap-2.5">
                          <div
                            onClick={() => handleEditImagePrompt(`Avatar for ${t.author}`, t.avatar, (url) => handleUpdateArrayItem("testimonials", i, "avatar", url))}
                            className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white overflow-hidden cursor-pointer relative group/tavatar"
                            style={{ background: scheme.primary }}
                            title={isEditable ? "Click to change photo" : ""}
                          >
                            {t.avatar ? (
                              <img src={t.avatar} alt={t.author} className="w-full h-full object-cover" />
                            ) : (
                              <span>{(t.author || "A").split(" ").map(n => n[0]).join("")}</span>
                            )}
                          </div>
                          <div>
                            <EditableText tag="h4" value={t.author} onSave={(v) => handleUpdateArrayItem("testimonials", i, "author", v)} isEditable={isEditable} className="text-xs font-bold block" style={{ color: isDark ? "#FFFFFF" : "#0F172A" }} />
                            <div className="flex items-center gap-1 text-[10px]" style={{ color: isDark ? "#94A3B8" : "#64748B" }}>
                              <EditableText tag="span" value={t.title || "Director"} onSave={(v) => handleUpdateArrayItem("testimonials", i, "title", v)} isEditable={isEditable} />
                              <span>·</span>
                              <EditableText tag="span" value={t.company || "Enterprise"} onSave={(v) => handleUpdateArrayItem("testimonials", i, "company", v)} isEditable={isEditable} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {isEditable && (
                    <div className="col-span-full flex justify-center mt-2">
                      <button onClick={() => handleAddItem("testimonials", { author: "Executive Leader", title: "VP of Engineering", company: "Global Enterprise", quote: "This platform accelerated our strategic delivery with unmatched executive clarity.", rating: 5 })} className="px-3.5 py-1.5 rounded-lg border border-dashed border-blue-300 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-all flex items-center gap-1.5">
                        <Plus size={13} /> Add Testimonial Card
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* =========================================================
                SLIDE TYPE 6: REGISTRATION & LEAD CTA
                Variants: split-form | centered-card | minimal-banner
               ========================================================= */}
            {slide.type === "registration-cta" && (
              <div className="max-w-3xl mx-auto">
                <div className="text-center mb-6">
                  <div className="mb-1">
                    <EditableText tag="span" value={slide.badge || "VIP PASS REGISTRATION"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider" style={{ color: scheme.accent || "#FDE047" }} />
                  </div>
                  <EditableText tag="h2" value={slide.title} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-2xl font-bold mb-2 text-white block" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs text-blue-200 max-w-xl mx-auto block" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/10 p-6 rounded-2xl border border-white/15 backdrop-blur-md">
                  {/* Passes */}
                  <div className="flex flex-col gap-3">
                    {(slide.tiers || []).map((tr, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-white text-slate-900 border relative group" style={{ borderColor: scheme.cardBorder }}>
                        {isEditable && (
                          <button onClick={() => handleRemoveItem("tiers", i)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 absolute top-2 right-2" title="Delete">
                            <Trash2 size={12} />
                          </button>
                        )}
                        <div className="flex items-center justify-between mb-1">
                          <EditableText tag="span" value={tr.name} onSave={(v) => handleUpdateArrayItem("tiers", i, "name", v)} isEditable={isEditable} className="text-xs font-bold" />
                          <EditableText tag="span" value={tr.price} onSave={(v) => handleUpdateArrayItem("tiers", i, "price", v)} isEditable={isEditable} className="text-sm font-black" style={{ color: scheme.primary }} />
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {(tr.perks || []).map((pk, pi) => (
                            <span key={pi} className="text-[10px] text-slate-600 px-2 py-0.5 rounded" style={{ background: scheme.surface }}>
                              ✓ <EditableText tag="span" value={pk} onSave={(v) => {
                                const newPerks = [...(tr.perks || [])];
                                newPerks[pi] = v;
                                handleUpdateArrayItem("tiers", i, "perks", newPerks);
                              }} isEditable={isEditable} />
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                    {isEditable && (
                      <button onClick={() => handleAddItem("tiers", { name: "Corporate Delegate", price: "Free RSVP", perks: ["Full Keynotes Access", "Networking Lunch", "CPD Certificate"] })} className="py-1.5 rounded-lg border border-dashed border-white/30 text-xs font-bold text-blue-200 hover:bg-white/10 flex items-center justify-center gap-1">
                        <Plus size={12} /> Add Pass Tier
                      </button>
                    )}
                  </div>

                  {/* Form */}
                  <div className="flex flex-col gap-2.5">
                    {(slide.formFields || []).map((ff, i) => (
                      <div key={i}>
                        <EditableText tag="label" value={ff.label} onSave={(v) => handleUpdateArrayItem("formFields", i, "label", v)} isEditable={isEditable} className="text-[11px] font-semibold text-blue-200 block mb-1" />
                        <input
                          placeholder={ff.placeholder}
                          className="w-full px-3 py-1.5 rounded-lg text-xs bg-white/90 text-slate-900 outline-none focus:ring-2"
                        />
                      </div>
                    ))}
                    <button
                      className="mt-2 w-full py-2.5 rounded-lg text-xs font-bold text-white transition-all shadow-lg hover:opacity-95"
                      style={{ background: scheme.primary }}
                    >
                      <EditableText tag="span" value={slide.submitBtnText || "Complete Registration"} onSave={(v) => updateField("submitBtnText", v)} isEditable={isEditable} />
                    </button>
                  </div>
                </div>

                <div className="text-center mt-4">
                  <EditableText tag="p" value={slide.trustBadge || "🔒 Encrypted Enterprise Verification · Times Internet Network"} onSave={(v) => updateField("trustBadge", v)} isEditable={isEditable} className="text-[11px] text-blue-200 inline-block" />
                </div>
              </div>
            )}

            {/* =========================================================
                SLIDE TYPE 7: AGENDA & TIMELINE
                Variants: cards-vertical | timeline-stepper
               ========================================================= */}
            {slide.type === "agenda-timeline" && (
              <div>
                <div className="mb-6">
                  <div className="mb-1">
                    <EditableText tag="span" value={slide.badge || "EVENT PROGRAM"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider" style={{ color: scheme.primary }} />
                  </div>
                  <EditableText tag="h2" value={slide.title} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-2xl font-bold mb-2 text-slate-900 block" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs text-slate-500 block" />
                </div>

                <div className="flex flex-col gap-3">
                  {(slide.days || []).map((d, i) => (
                    <div key={i} className="p-4 rounded-xl border bg-white flex items-center justify-between shadow-sm relative group" style={{ borderColor: scheme.cardBorder }}>
                      <div>
                        <EditableText tag="h3" value={d.day} onSave={(v) => handleUpdateArrayItem("days", i, "day", v)} isEditable={isEditable} className="text-xs font-bold text-slate-900 block" />
                        <EditableText tag="p" value={d.highlight} onSave={(v) => handleUpdateArrayItem("days", i, "highlight", v)} isEditable={isEditable} className="text-xs font-medium block" style={{ color: scheme.primary }} />
                      </div>
                      <div className="flex items-center gap-2">
                        <EditableText tag="span" value={d.time} onSave={(v) => handleUpdateArrayItem("days", i, "time", v)} isEditable={isEditable} className="text-xs font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md inline-block" />
                        {isEditable && (
                          <button onClick={() => handleRemoveItem("days", i)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500" title="Delete">
                            <Trash2 size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  {isEditable && (
                    <div className="flex justify-center mt-2">
                      <button onClick={() => handleAddItem("days", { day: "Executive Panel", highlight: "C-Suite Roundtable on AI Sovereignty", time: "02:00 PM - 03:00 PM" })} className="px-3.5 py-1.5 rounded-lg border border-dashed border-blue-300 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-all flex items-center gap-1.5">
                        <Plus size={13} /> Add Agenda Session
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* =========================================================
                SLIDE TYPE 8: FAQ ACCORDION
                Variants: cards-stacked | 2-column-faq
               ========================================================= */}
            {slide.type === "faq-accordion" && (
              <div className="max-w-3xl mx-auto">
                <div className="text-center mb-6">
                  <div className="mb-1">
                    <EditableText tag="span" value={slide.badge || "HELP & INFORMATION"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} className="text-[11px] font-bold uppercase tracking-wider" style={{ color: scheme.primary }} />
                  </div>
                  <EditableText tag="h2" value={slide.title} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-2xl font-bold mb-2 text-slate-900 block" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs text-slate-500 block" />
                </div>

                <div className="flex flex-col gap-3">
                  {(slide.faqs || []).map((faq, i) => (
                    <div key={i} className="p-4 rounded-xl border bg-white shadow-sm relative group" style={{ borderColor: scheme.cardBorder }}>
                      {isEditable && (
                        <button onClick={() => handleRemoveItem("faqs", i)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 absolute top-3 right-3" title="Delete">
                          <Trash2 size={12} />
                        </button>
                      )}
                      <EditableText tag="h3" value={faq.q} onSave={(v) => handleUpdateArrayItem("faqs", i, "q", v)} isEditable={isEditable} className="text-xs font-bold text-slate-900 mb-1 block" />
                      <EditableText tag="p" value={faq.a} onSave={(v) => handleUpdateArrayItem("faqs", i, "a", v)} isEditable={isEditable} className="text-xs text-slate-600 leading-relaxed block" />
                    </div>
                  ))}
                  {isEditable && (
                    <div className="flex justify-center mt-2">
                      <button onClick={() => handleAddItem("faqs", { q: "How do I access speaker presentations?", a: "Post-event briefing decks will be available in your delegate portal within 24 hours." })} className="px-3.5 py-1.5 rounded-lg border border-dashed border-blue-300 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-all flex items-center gap-1.5">
                        <Plus size={13} /> Add FAQ Item
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
            {/* 11. ETCIO OFFICIAL BANNER SECTION (Desktop 1350×600, Branding 571×340, Mobile 767px) */}
            {slide.type === "etcio-banner" && (() => {
              const isBranding = (slide.layoutVariant || variant) === "etcio-branding" || slide.bannerType === "branding";
              const isMobile = device === "mobile" || device === "tablet";

              // A. BRANDING BANNER: Exactly 571 × 340 px matching ET CIO specs
              if (isBranding) {
                return (
                  <div className="py-6 px-4 bg-[#0E121A] flex flex-col items-center justify-center w-full">
                    <div
                      className="relative overflow-hidden rounded-2xl border border-[#E6CA85]/35 shadow-2xl flex flex-col items-center justify-center text-center mx-auto transition-all"
                      style={{
                        width: "100%",
                        maxWidth: 571,
                        height: 340,
                        minHeight: 340,
                        maxHeight: 340,
                        aspectRatio: "571 / 340",
                        color: "#FFFFFF",
                        position: "relative",
                      }}
                    >
                      {/* Full-bleed background image — fits 571×340 without distortion or cropping */}
                      {slide.bgImage ? (
                        <img
                          src={slide.bgImage}
                          alt="ETCIO Branding Banner background"
                          style={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: slide.fitMode || "cover",
                            objectPosition: "center center",
                            pointerEvents: "none",
                            zIndex: 0,
                          }}
                        />
                      ) : null}

                      {/* Legibility overlay */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: slide.bgImage
                            ? "linear-gradient(rgba(14,18,26,0.72) 0%, rgba(14,18,26,0.90) 100%)"
                            : "radial-gradient(circle at 50% 30%, #201018 0%, #0D0E15 60%, #06070A 100%)",
                          zIndex: 1,
                        }}
                      />

                      {/* Content layer */}
                      <div
                        className="relative flex flex-col items-center justify-center w-full h-full px-5 py-4"
                        style={{ zIndex: 2 }}
                      >
                        <div className="flex items-center gap-2 mb-2 flex-wrap justify-center">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#ED193F]/20 text-[#ED193F] border border-[#ED193F]/40 shadow-sm">
                            <EditableText value={slide.hashtag || "#ETCIOCS26"} onSave={(v) => updateField("hashtag", v)} isEditable={isEditable} />
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#FEF9EE]/15 text-[#E6CA85] border border-[#E6CA85]/30">
                            <EditableText value={slide.badge || "BRANDING BANNER · 571×340"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} />
                          </span>
                        </div>

                        <EditableText
                          tag="h2"
                          value={slide.title || "Enterprise Cloud Innovation Showcase"}
                          onSave={(v) => updateField("title", v)}
                          isEditable={isEditable}
                          className="font-extrabold text-lg md:text-xl leading-snug mb-2 tracking-tight line-clamp-2"
                          style={{
                            background: "linear-gradient(89deg, #ff4052 21.51%, #ffffff 86.97%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            fontFamily: headingFont,
                          }}
                        />

                        <EditableText
                          tag="p"
                          value={slide.subtitle || "The 5th Edition of ETCIO Cloud Summit converges AI, Cybersecurity, Sovereign Cloud, FinOps & Infrastructure."}
                          onSave={(v) => updateField("subtitle", v)}
                          isEditable={isEditable}
                          className="text-slate-300 text-xs leading-relaxed mb-3 max-w-md line-clamp-2 font-medium"
                        />

                        <div className="flex items-center gap-3 text-[10px] font-semibold text-[#E6CA85] bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#E6CA85]/30 mb-3 shadow">
                          <div className="flex items-center gap-1">
                            <Calendar size={12} className="text-[#ED193F]" />
                            <EditableText value={slide.date || "2nd September, 2026"} onSave={(v) => updateField("date", v)} isEditable={isEditable} />
                          </div>
                          <span className="text-slate-500">|</span>
                          <div className="flex items-center gap-1">
                            <MapPin size={12} className="text-[#ED193F]" />
                            <EditableText value={slide.venue || "Taj Santacruz, Mumbai"} onSave={(v) => updateField("venue", v)} isEditable={isEditable} />
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            className="px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all active:scale-95"
                            style={{ background: "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)" }}
                          >
                            <EditableText value={slide.primaryCta || "Book Your Seat"} onSave={(v) => updateField("primaryCta", v)} isEditable={isEditable} />
                          </button>
                          {slide.secondaryCta && (
                            <button className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-300 bg-white/10 hover:bg-white/20 border border-white/20 transition-all">
                              <EditableText value={slide.secondaryCta} onSave={(v) => updateField("secondaryCta", v)} isEditable={isEditable} />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Dimension indicator badge */}
                      <div className="absolute bottom-2 right-3 z-10 text-[9px] font-mono text-amber-300/80 bg-black/60 px-2 py-0.5 rounded border border-amber-400/20">
                        571 × 340 px
                      </div>
                    </div>
                  </div>
                );
              }

              // B. DESKTOP HERO BANNER (1350 × 600 px) & MOBILE RESPONSIVE (767 × 340 px)
              return (
                <div
                  className="relative overflow-hidden text-center flex flex-col items-center justify-center w-full transition-all"
                  style={{
                    width: "100%",
                    minHeight: isMobile ? 340 : 600,
                    height: isMobile ? (device === "mobile" && 390 < 767 ? "auto" : 340) : 600,
                    maxHeight: isMobile ? (device === "mobile" && 390 < 767 ? undefined : 340) : 600,
                    aspectRatio: isMobile ? (device === "mobile" && 390 < 767 ? undefined : "767 / 340") : "1350 / 600",
                    color: "#FFFFFF",
                    position: "relative",
                  }}
                >
                  {/* Full-bleed background image — fits 1350×600 or 767×340 with zero distortion */}
                  {slide.bgImage ? (
                    <img
                      src={slide.bgImage}
                      alt="ETCIO Summit banner background"
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: slide.fitMode || "cover",
                        objectPosition: "center top",
                        pointerEvents: "none",
                        zIndex: 0,
                      }}
                    />
                  ) : null}

                  {/* Dark overlay for legibility */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: slide.bgImage
                        ? "linear-gradient(rgba(14,18,26,0.76) 0%, rgba(14,18,26,0.90) 100%)"
                        : "radial-gradient(circle at 50% 30%, #201018 0%, #0D0E15 60%, #06070A 100%)",
                      zIndex: 1,
                    }}
                  />

                  {/* Content layer */}
                  <div
                    className="relative flex flex-col items-center justify-center w-full h-full px-6"
                    style={{
                      zIndex: 2,
                      maxWidth: 960,
                      margin: "0 auto",
                      padding: isMobile ? "24px 16px" : "56px 40px",
                    }}
                  >
                    {/* Banner Hashtag & Badge */}
                    <div className="flex items-center gap-2 mb-3 flex-wrap justify-center">
                      <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#ED193F]/20 text-[#ED193F] border border-[#ED193F]/40 shadow-sm">
                        <EditableText value={slide.hashtag || "#ETCIOCS26"} onSave={(v) => updateField("hashtag", v)} isEditable={isEditable} />
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#FEF9EE]/15 text-[#E6CA85] border border-[#E6CA85]/30">
                        <EditableText value={slide.badge || "ETCIO CLOUD SUMMIT 2026"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} />
                      </span>
                    </div>

                    {/* Main Headline with Gradient Effect */}
                    <EditableText
                      tag="h1"
                      value={slide.title || "Cloud 4.0: Intelligent, Secure & Sustainable Infrastructure"}
                      onSave={(v) => updateField("title", v)}
                      isEditable={isEditable}
                      className={`font-extrabold max-w-3xl leading-tight mb-3 tracking-tight ${isMobile ? "text-xl sm:text-2xl" : "text-2xl md:text-4xl"}`}
                      style={{
                        background: "linear-gradient(89deg, #ff4052 21.51%, #ffffff 86.97%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        fontFamily: headingFont,
                      }}
                    />

                    {/* Subtitle */}
                    <EditableText
                      tag="p"
                      value={slide.subtitle || "The 5th Edition of ETCIO Cloud Summit converges AI, Cybersecurity, Sovereign Cloud, FinOps & Infrastructure for Indian Enterprises."}
                      onSave={(v) => updateField("subtitle", v)}
                      isEditable={isEditable}
                      className={`text-slate-300 max-w-2xl leading-relaxed mb-4 font-medium ${isMobile ? "text-xs line-clamp-2" : "text-sm md:text-base"}`}
                    />

                    {/* Date & Location Badge Row */}
                    <div className="flex items-center gap-4 text-xs md:text-sm font-semibold text-[#E6CA85] bg-black/40 backdrop-blur-md px-5 py-2 rounded-xl border border-[#E6CA85]/30 mb-5 flex-wrap justify-center shadow-lg">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-[#ED193F]" />
                        <EditableText value={slide.date || "2nd September, 2026"} onSave={(v) => updateField("date", v)} isEditable={isEditable} />
                      </div>
                      <span className="text-slate-500">|</span>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-[#ED193F]" />
                        <EditableText value={slide.venue || "Taj Santacruz, Mumbai"} onSave={(v) => updateField("venue", v)} isEditable={isEditable} />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3 flex-wrap justify-center">
                      <button
                        className="px-7 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white shadow-xl transition-all active:scale-95"
                        style={{ background: "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)" }}
                      >
                        <EditableText value={slide.primaryCta || "Book Your Seat"} onSave={(v) => updateField("primaryCta", v)} isEditable={isEditable} />
                      </button>
                      <button
                        className="px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all active:scale-95"
                      >
                        <EditableText value={slide.secondaryCta || "View Agenda"} onSave={(v) => updateField("secondaryCta", v)} isEditable={isEditable} />
                      </button>
                    </div>
                  </div>

                  {/* Dimension indicator badge */}
                  <div className="absolute bottom-2 right-3 z-10 text-[9px] font-mono text-slate-400 bg-black/60 px-2 py-0.5 rounded border border-white/10">
                    {isMobile ? "767 × 340 px" : "1350 × 600 px"}
                  </div>
                </div>
              );
            })()}

            {/* 12. ETCIO TIERED PARTNERS & SPONSORS */}
            {slide.type === "etcio-partners" && (
              <div className="p-6 md:p-10 rounded-2xl bg-[#FBF8F5] border border-[#EADFD5]">
                <div className="text-center max-w-2xl mx-auto mb-8">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FEF9EE] text-[#9E0022] border border-[#E6CA85] inline-block mb-2">
                    <EditableText value={slide.badge || "INDUSTRY ECOSYSTEM"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} />
                  </span>
                  <EditableText tag="h2" value={slide.title || "Our Partners"} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-xl md:text-2xl font-bold text-slate-900 block mb-2" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle || "Supported by global leaders in enterprise cloud and infrastructure."} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs md:text-sm text-slate-600 block" />
                </div>

                {/* Partner Tiers */}
                <div className="space-y-6 max-w-4xl mx-auto">
                  {(slide.partnerTiers || []).map((tierItem, tIdx) => (
                    <div key={tIdx} className="bg-white rounded-2xl p-5 border border-[#EADFD5] shadow-xs text-center relative group">
                      {isEditable && (
                        <button
                          onClick={() => {
                            const updated = (slide.partnerTiers || []).filter((_, idx) => idx !== tIdx);
                            updateField("partnerTiers", updated);
                          }}
                          className="opacity-0 group-hover:opacity-100 absolute top-2 right-2 text-slate-300 hover:text-red-500 p-1"
                          title="Delete Tier"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                      <EditableText
                        tag="h4"
                        value={tierItem.tier}
                        onSave={(v) => {
                          const updated = [...(slide.partnerTiers || [])];
                          updated[tIdx] = { ...updated[tIdx], tier: v };
                          updateField("partnerTiers", updated);
                        }}
                        isEditable={isEditable}
                        className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 block"
                      />
                      <div className="flex flex-wrap items-center justify-center gap-6">
                        {(tierItem.partners || []).map((partner, pIdx) => (
                          <div key={pIdx} className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-all relative group/p">
                            {isEditable && (
                              <button
                                onClick={() => {
                                  const updated = [...(slide.partnerTiers || [])];
                                  updated[tIdx].partners = updated[tIdx].partners.filter((_, i) => i !== pIdx);
                                  updateField("partnerTiers", updated);
                                }}
                                className="opacity-0 group-hover/p:opacity-100 absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-0.5"
                                title="Remove partner"
                              >
                                <X size={10} />
                              </button>
                            )}
                            {partner.logo ? (
                              <img
                                src={partner.logo}
                                alt={partner.name}
                                className="object-contain cursor-pointer transition-transform hover:scale-105"
                                style={{ maxHeight: `${partner.maxH || 45}px`, maxWidth: "160px" }}
                                onClick={() => {
                                  if (!isEditable) return;
                                  const newUrl = window.prompt("Enter new Partner Logo image URL:", partner.logo);
                                  if (newUrl !== null) {
                                    const updated = [...(slide.partnerTiers || [])];
                                    updated[tIdx].partners[pIdx] = { ...updated[tIdx].partners[pIdx], logo: newUrl };
                                    updateField("partnerTiers", updated);
                                  }
                                }}
                                title="Click to change logo URL"
                              />
                            ) : null}
                            <EditableText
                              value={partner.name}
                              onSave={(v) => {
                                const updated = [...(slide.partnerTiers || [])];
                                updated[tIdx].partners[pIdx] = { ...updated[tIdx].partners[pIdx], name: v };
                                updateField("partnerTiers", updated);
                              }}
                              isEditable={isEditable}
                              className="text-xs font-bold text-slate-800"
                            />
                          </div>
                        ))}
                        {isEditable && (
                          <button
                            onClick={() => {
                              const updated = [...(slide.partnerTiers || [])];
                              updated[tIdx].partners = [...(updated[tIdx].partners || []), { name: "New Partner", url: "#", logo: "https://img.etb2bimg.com/files/retail_files/file_17841027647041_Logo_all_original_files_04_1_.webp", maxH: 45 }];
                              updateField("partnerTiers", updated);
                            }}
                            className="px-3 py-1.5 rounded-xl border border-dashed border-slate-300 text-[11px] font-bold text-slate-500 hover:text-[#ED193F] hover:border-[#ED193F] transition-all flex items-center gap-1"
                          >
                            <Plus size={11} /> Add Logo
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {isEditable && (
                    <div className="text-center pt-2">
                      <button
                        onClick={() => {
                          const updated = [...(slide.partnerTiers || []), { tier: "New Sponsorship Tier", partners: [{ name: "Partner Name", url: "#", logo: "https://img.etb2bimg.com/files/retail_files/file_17841027647041_Logo_all_original_files_04_1_.webp", maxH: 45 }] }];
                          updateField("partnerTiers", updated);
                        }}
                        className="px-4 py-2 rounded-xl border border-dashed border-[#ED193F]/40 text-xs font-bold text-[#ED193F] hover:bg-[#FDF2F4] transition-all inline-flex items-center gap-1.5"
                      >
                        <Plus size={13} /> Add Partner Tier
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 13. ETCIO EVENT PROMINENCE STATS */}
            {slide.type === "etcio-stats" && (
              <div className="p-6 md:p-10 rounded-2xl bg-white border border-[#EADFD5]">
                <div className="text-center max-w-xl mx-auto mb-8">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FEF9EE] text-[#9E0022] border border-[#E6CA85] inline-block mb-2">
                    <EditableText value={slide.badge || "EVENT PROMINENCE"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} />
                  </span>
                  <EditableText tag="h2" value={slide.title || "Event Prominence"} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-xl md:text-2xl font-bold text-slate-900 block mb-2" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle || "The largest gathering of Indian enterprise technology leaders."} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs md:text-sm text-slate-600 block" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                  {(slide.stats || []).map((stat, sIdx) => (
                    <div key={sIdx} className="p-6 rounded-2xl border border-[#DBE1EB] bg-[#FFFFFF] text-center flex flex-col items-center justify-center hover:border-[#ED193F] hover:shadow-lg transition-all relative group">
                      {isEditable && (
                        <button onClick={() => handleRemoveItem("stats", sIdx)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 absolute top-2 right-2" title="Delete">
                          <Trash2 size={12} />
                        </button>
                      )}
                      <EditableText tag="span" value={stat.value} onSave={(v) => handleUpdateArrayItem("stats", sIdx, "value", v)} isEditable={isEditable} className="text-3xl md:text-4xl font-extrabold text-[#ED193F] leading-none mb-2 block" />
                      <EditableText tag="span" value={stat.label} onSave={(v) => handleUpdateArrayItem("stats", sIdx, "label", v)} isEditable={isEditable} className="text-xs md:text-sm font-bold text-[#5D5D5D] block mb-1" />
                      <EditableText tag="p" value={stat.desc} onSave={(v) => handleUpdateArrayItem("stats", sIdx, "desc", v)} isEditable={isEditable} className="text-[11px] text-slate-400 block" />
                    </div>
                  ))}
                </div>
                {isEditable && (
                  <div className="text-center mt-4">
                    <button onClick={() => handleAddItem("stats", { value: "50+", label: "CIO Leaders", desc: "Top CXO participants" })} className="px-3.5 py-1.5 rounded-lg border border-dashed border-[#ED193F]/40 text-xs font-bold text-[#ED193F] hover:bg-[#FDF2F4] transition-all inline-flex items-center gap-1">
                      <Plus size={12} /> Add Metric
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 14. ETCIO KEY PILLARS OF CLOUD 4.0 */}
            {slide.type === "etcio-pillars" && (
              <div className="p-6 md:p-10 rounded-2xl bg-[#FBF8F5] border border-[#EADFD5]">
                <div className="text-center max-w-xl mx-auto mb-8">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FEF9EE] text-[#9E0022] border border-[#E6CA85] inline-block mb-2">
                    <EditableText value={slide.badge || "CORE ARCHITECTURE"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} />
                  </span>
                  <EditableText tag="h2" value={slide.title || "Key Pillars of Cloud 4.0"} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-xl md:text-2xl font-bold text-slate-900 block mb-2" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle || "The architectural cornerstones driving next-generation enterprise infrastructure."} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs md:text-sm text-slate-600 block" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
                  {(slide.pillars || []).map((pillar, pIdx) => (
                    <div key={pIdx} className="p-6 rounded-2xl border border-[#DADADA] bg-gradient-to-b from-white to-[#F8F9FA] shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between relative group">
                      {isEditable && (
                        <button onClick={() => handleRemoveItem("pillars", pIdx)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 absolute top-3 right-3" title="Delete">
                          <Trash2 size={12} />
                        </button>
                      )}
                      <div>
                        <div className="w-12 h-12 rounded-2xl bg-[#ED193F] text-white flex items-center justify-center shadow-md mb-4 font-bold text-base">
                          {pIdx + 1}
                        </div>
                        <EditableText tag="span" value={pillar.tag || `Pillar 0${pIdx + 1}`} onSave={(v) => handleUpdateArrayItem("pillars", pIdx, "tag", v)} isEditable={isEditable} className="text-[10px] font-bold text-[#C59B27] uppercase tracking-wider block mb-1" />
                        <EditableText tag="h3" value={pillar.title} onSave={(v) => handleUpdateArrayItem("pillars", pIdx, "title", v)} isEditable={isEditable} className="text-base font-bold text-slate-900 leading-snug mb-2 block" />
                        <EditableText tag="p" value={pillar.desc} onSave={(v) => handleUpdateArrayItem("pillars", pIdx, "desc", v)} isEditable={isEditable} className="text-xs text-slate-600 leading-relaxed block" />
                      </div>
                    </div>
                  ))}
                </div>
                {isEditable && (
                  <div className="text-center mt-6">
                    <button onClick={() => handleAddItem("pillars", { tag: `Pillar 0${(slide.pillars || []).length + 1}`, title: "New Cloud Pillar", desc: "Detailed takeaway describing strategic architectural priority." })} className="px-4 py-2 rounded-xl border border-dashed border-[#ED193F]/40 text-xs font-bold text-[#ED193F] hover:bg-[#FDF2F4] transition-all inline-flex items-center gap-1.5">
                      <Plus size={13} /> Add Pillar Card
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 15. ETCIO CLOUD PRIORITIES RESHAPING INDIA */}
            {slide.type === "etcio-priorities" && (
              <div className="p-6 md:p-10 rounded-2xl bg-white border border-[#EADFD5]">
                <div className="text-center max-w-xl mx-auto mb-8">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FEF9EE] text-[#9E0022] border border-[#E6CA85] inline-block mb-2">
                    <EditableText value={slide.badge || "EXECUTIVE AGENDA"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} />
                  </span>
                  <EditableText tag="h2" value={slide.title || "Cloud Priorities Reshaping India"} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-xl md:text-2xl font-bold text-slate-900 block mb-2" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle || "The urgent strategic imperatives guiding technology investments for Indian enterprises."} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs md:text-sm text-slate-600 block" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
                  {(slide.priorities || []).map((item, pIdx) => (
                    <div key={pIdx} className="p-4 rounded-xl border border-slate-200 bg-[#FBF8F5] flex items-start gap-3 hover:border-[#ED193F] transition-all relative group">
                      {isEditable && (
                        <button onClick={() => handleRemoveItem("priorities", pIdx)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 absolute top-2 right-2" title="Delete">
                          <Trash2 size={12} />
                        </button>
                      )}
                      <div className="w-6 h-6 rounded-full bg-[#ED193F] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                        <Check size={13} />
                      </div>
                      <div className="flex-1">
                        <EditableText tag="h4" value={item.title} onSave={(v) => handleUpdateArrayItem("priorities", pIdx, "title", v)} isEditable={isEditable} className="text-xs md:text-sm font-bold text-slate-900 mb-1 block" />
                        <EditableText tag="p" value={item.desc} onSave={(v) => handleUpdateArrayItem("priorities", pIdx, "desc", v)} isEditable={isEditable} className="text-xs text-slate-600 leading-relaxed block" />
                      </div>
                    </div>
                  ))}
                </div>
                {isEditable && (
                  <div className="text-center mt-4">
                    <button onClick={() => handleAddItem("priorities", { title: "New Strategic Imperative", desc: "Detailed strategic challenge and action plan." })} className="px-3.5 py-1.5 rounded-lg border border-dashed border-[#ED193F]/40 text-xs font-bold text-[#ED193F] hover:bg-[#FDF2F4] transition-all inline-flex items-center gap-1">
                      <Plus size={12} /> Add Priority
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 16. ETCIO WHO SHOULD ATTEND */}
            {slide.type === "etcio-who-attend" && (
              <div className="p-6 md:p-10 rounded-2xl bg-[#FBF8F5] border border-[#EADFD5]">
                <div className="text-center max-w-xl mx-auto mb-8">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FEF9EE] text-[#9E0022] border border-[#E6CA85] inline-block mb-2">
                    <EditableText value={slide.badge || "EXECUTIVE AUDIENCE"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} />
                  </span>
                  <EditableText tag="h2" value={slide.title || "Who Should Attend"} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-xl md:text-2xl font-bold text-slate-900 block mb-2" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle || "Curated exclusively for C-suite leaders, senior technology decision-makers, and enterprise architects."} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs md:text-sm text-slate-600 block" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
                  {(slide.roles || []).map((role, rIdx) => (
                    <div key={rIdx} className="p-3.5 rounded-xl border border-[#EADFD5] bg-white flex items-center gap-2.5 shadow-xs hover:border-[#ED193F] transition-all relative group">
                      {isEditable && (
                        <button onClick={() => handleRemoveItem("roles", rIdx)} className="opacity-0 group-hover:opacity-100 p-0.5 text-slate-400 hover:text-red-500 absolute top-1 right-1" title="Delete">
                          <Trash2 size={11} />
                        </button>
                      )}
                      <div className="w-7 h-7 rounded-lg bg-[#0E121A] text-white flex items-center justify-center shrink-0">
                        <Users size={13} />
                      </div>
                      <EditableText value={role} onSave={(v) => handleUpdateArrayItem("roles", rIdx, null, v)} isEditable={isEditable} className="text-xs font-bold text-slate-800 leading-snug flex-1" />
                    </div>
                  ))}
                </div>
                {isEditable && (
                  <div className="text-center mt-4">
                    <button onClick={() => handleAddItem("roles", "Head of Digital Transformation")} className="px-3.5 py-1.5 rounded-lg border border-dashed border-[#ED193F]/40 text-xs font-bold text-[#ED193F] hover:bg-[#FDF2F4] transition-all inline-flex items-center gap-1">
                      <Plus size={12} /> Add Role Chip
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 17. ETCIO SECRETARIAT & CONTACT */}
            {slide.type === "etcio-contact" && (
              <div className="p-6 md:p-10 rounded-2xl bg-white border border-[#EADFD5]">
                <div className="text-center max-w-xl mx-auto mb-8">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FEF9EE] text-[#9E0022] border border-[#E6CA85] inline-block mb-2">
                    <EditableText value={slide.badge || "SUMMIT SECRETARIAT"} onSave={(v) => updateField("badge", v)} isEditable={isEditable} />
                  </span>
                  <EditableText tag="h2" value={slide.title || "Contact the Summit Secretariat"} onSave={(v) => updateField("title", v)} isEditable={isEditable} className="text-xl md:text-2xl font-bold text-slate-900 block mb-2" style={{ fontFamily: headingFont }} />
                  <EditableText tag="p" value={slide.subtitle || "Connect directly with our dedicated teams for speaking, sponsorship, and delegate registration inquiries."} onSave={(v) => updateField("subtitle", v)} isEditable={isEditable} className="text-xs md:text-sm text-slate-600 block" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
                  {(slide.contacts || []).map((contact, cIdx) => (
                    <div key={cIdx} className="p-5 rounded-2xl border border-[#EADFD5] bg-[#FBF8F5] text-center flex flex-col justify-between hover:border-[#ED193F] hover:shadow-lg transition-all relative group">
                      {isEditable && (
                        <button onClick={() => handleRemoveItem("contacts", cIdx)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 absolute top-2 right-2" title="Delete">
                          <Trash2 size={12} />
                        </button>
                      )}
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-[#FEF2F4] text-[#ED193F] border border-[#FCD5DC] flex items-center justify-center mx-auto mb-3 shadow-xs">
                          <Send size={16} />
                        </div>
                        <EditableText tag="h4" value={contact.channel} onSave={(v) => handleUpdateArrayItem("contacts", cIdx, "channel", v)} isEditable={isEditable} className="text-xs font-bold uppercase tracking-wider text-[#C59B27] mb-1 block" />
                        <EditableText tag="h3" value={contact.name} onSave={(v) => handleUpdateArrayItem("contacts", cIdx, "name", v)} isEditable={isEditable} className="text-sm font-bold text-slate-900 mb-2 block" />
                        <div className="text-xs text-slate-600 space-y-1 mb-4">
                          <div className="flex items-center justify-center gap-1">
                            <span className="font-semibold text-slate-400">Email:</span>
                            <EditableText value={contact.email} onSave={(v) => handleUpdateArrayItem("contacts", cIdx, "email", v)} isEditable={isEditable} className="font-medium text-[#ED193F] hover:underline" />
                          </div>
                          <div className="flex items-center justify-center gap-1">
                            <span className="font-semibold text-slate-400">Phone:</span>
                            <EditableText value={contact.phone} onSave={(v) => handleUpdateArrayItem("contacts", cIdx, "phone", v)} isEditable={isEditable} className="font-medium text-slate-700" />
                          </div>
                        </div>
                      </div>
                      <button className="w-full py-2 rounded-xl text-xs font-bold bg-white text-slate-800 border border-slate-200 hover:bg-[#ED193F] hover:text-white hover:border-[#ED193F] transition-all">
                        <EditableText value={contact.ctaText || "Inquire Now"} onSave={(v) => handleUpdateArrayItem("contacts", cIdx, "ctaText", v)} isEditable={isEditable} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 18. PHOTOSHOP PSD LAYER-BY-LAYER CANVAS (PHOTOPEA ENGINE) - Edge-to-Edge Banner */}
            {slide.type === "psd-layer-slide" && (
              <div
                ref={psdCanvasRef}
                className="relative overflow-hidden w-full select-none group/canvas"
                style={{
                  width: "100%",
                  aspectRatio: `${slide.psdData?.width || 1350} / ${slide.psdData?.height || 600}`,
                  background: slide.psdData?.compositeUrl ? `url(${slide.psdData.compositeUrl}) no-repeat center/cover` : (currentBg || "#FFFFFF"),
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
                        className={`absolute ${
                          isSelected
                            ? "ring-2 ring-blue-500 shadow-2xl cursor-move z-50"
                            : isEditable && !layer.locked
                            ? "hover:ring-1 hover:ring-blue-400 hover:ring-dashed cursor-pointer"
                            : ""
                        }`}
                        style={{
                          top: `${layer.topPct}%`,
                          left: `${layer.leftPct}%`,
                          width: `${layer.widthPct}%`,
                          height: `${layer.heightPct}%`,
                          zIndex: isSelected ? 999 : (layer.zIndex || 10),
                          opacity: layer.opacity !== undefined ? layer.opacity : 1,
                          background: layer.customBg || (layer.isButton ? (layer.buttonBg || "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)") : "transparent"),
                          borderRadius: layer.borderRadius || (layer.isButton ? "12px" : "0px"),
                          display: layer.isButton ? "flex" : "block",
                          alignItems: layer.isButton ? "center" : "initial",
                          justifyContent: layer.isButton ? "center" : "initial",
                          boxShadow: layer.boxShadow || (layer.isButton ? "0 10px 25px rgba(237, 25, 63, 0.35)" : "none"),
                          transform: layer.rotation ? `rotate(${layer.rotation}deg)` : "none"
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
                              fontSize: `clamp(11px, ${layer.fontSize || 18}px, 96px)`,
                              fontWeight: layer.fontWeight || 700,
                              textAlign: layer.textAlign || (layer.isButton ? "center" : "left"),
                              letterSpacing: layer.letterSpacing ? `${layer.letterSpacing}px` : "normal",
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
            )}

          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   FEATURE 2: STYLE PRESETS MODAL COMPONENT
----------------------------------------------------------------- */

/* ---------------------------------------------------------------
   PHOTOSHOP PSD LAYER-BY-LAYER IMPORT MODAL (PHOTOPEA ENGINE)
----------------------------------------------------------------- */
function ImportPsdModal({ isOpen, onClose, portal, mode = "import", activeSlideName = "Current Section", onImportSlide, onImportAsBanner, onReplaceSlide, onImportFullDeck }) {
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
    } else if (onImportAsBanner) {
      // Import as banner: place as first slide (page 1)
      onImportAsBanner(sampleSlide);
    } else if (onImportSlide) {
      onImportSlide(sampleSlide);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0E121A] text-white flex items-center justify-center shadow-md">
              <Layers size={20} className="text-[#E6CA85]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                {isReplace ? "Replace Photoshop PSD" : "Import Photoshop PSD (Layer-by-Layer)"}
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isReplace ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800"}`}>
                  {isReplace ? "Replace Active Artboard" : "Photopea Engine"}
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                {isReplace
                  ? `Select a new Photoshop file to replace "${activeSlideName}". All layers and coordinates will update in-place.`
                  : "Decomposes Photoshop files into separate editable text, graphics, and layer hierarchy."}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-all">
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {!parsedPsd ? (
            <>
              {/* Dropzone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-3 ${
                  dragOver ? "border-[#ED193F] bg-[#FDF2F4]" : "border-slate-300 hover:border-[#ED193F]/50 bg-slate-50/60"
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  accept=".psd,.PSD,image/vnd.adobe.photoshop,application/x-photoshop,application/octet-stream,*/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                    e.target.value = "";
                  }}
                />
                <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-[#ED193F]">
                  {parsing ? <Loader2 size={24} className="animate-spin" /> : <UploadCloud size={24} />}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {parsing ? "Parsing Photoshop layers & graphics…" : "Drop your .psd file here, or click to browse"}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Supports any dimensions (1920×1080, 1350×600, 1440×900, etc.). All layers, text, and graphics are preserved.
                  </p>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold flex items-center gap-2">
                  <AlertCircle size={15} /> {errorMsg}
                </div>
              )}

              {/* Sample 1-Click Option */}
              <div className="p-4 rounded-2xl border border-[#E6CA85] bg-[#FEF9EE] flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#9E0022]">Don't have a PSD file ready?</h4>
                  <p className="text-xs text-slate-600 mt-0.5">Try our pre-built multi-layer ETCIO Cloud Summit artboard with live headline, badges, and CTA button.</p>
                </div>
                <button
                  onClick={handleLoadSample}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm active:scale-95 transition-all flex items-center gap-1.5 shrink-0"
                  style={{ background: "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)" }}
                >
                  <Sparkles size={13} /> {isReplace ? "Replace with Sample PSD" : "Try Sample PSD"}
                </button>
              </div>
            </>
          ) : (
            /* Parsed File Preview & Actions */
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex items-center gap-4">
                <div className="w-16 h-12 rounded-xl bg-slate-900 border border-slate-700 overflow-hidden flex items-center justify-center shrink-0">
                  {parsedPsd.compositeUrl ? (
                    <img src={parsedPsd.compositeUrl} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Layers size={18} className="text-[#E6CA85]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 truncate">{parsedPsd.fileName}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Dimensions: <span className="font-semibold text-slate-800">{parsedPsd.width} × {parsedPsd.height}px</span> · Layers: <span className="font-semibold text-emerald-600">{parsedPsd.layers.length} layers extracted</span>
                  </p>
                </div>
                <button onClick={() => setParsedPsd(null)} className="text-xs font-semibold text-slate-500 hover:text-slate-800">
                  Change file
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
                        // Place as Banner (first slide / slide[0])
                        if (onImportAsBanner) onImportAsBanner(slide);
                        else if (onImportSlide) onImportSlide(slide);
                        onClose();
                      }}
                      className="p-4 rounded-2xl border-2 border-[#ED193F] bg-[#FDF2F4] text-left hover:bg-[#FEE2E2] transition-all group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#ED193F] uppercase tracking-wider flex items-center gap-1.5">
                          <Layers size={14} /> Option A — Place as Banner (Page 1)
                        </span>
                        <ChevronRight size={15} className="text-[#ED193F] group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">Import as Banner — First Page</h4>
                      <p className="text-xs text-slate-600">Automatically places the PSD as the <strong>banner on page 1</strong>. Preserves exact coordinates, layer tree, and gives Photopea-style layer inspector.</p>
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
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>Client-side parsing with ag-psd · Zero server uploads required</span>
          <button onClick={onClose} className="px-4 py-2 rounded-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-800 transition-all">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function StylePresetsModal({ isOpen, onClose, onApplyPreset, currentPresetId }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-md">
              <Palette size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                1-Click Brand & Typography Presets
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700">6 Curated Styles</span>
              </h2>
              <p className="text-xs text-slate-500">Instantly re-theme your entire microsite with professional font pairings & color harmonies.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body: Presets Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DESIGN_STYLE_PRESETS.map((preset) => {
            const isSelected = currentPresetId === preset.id;
            return (
              <div
                key={preset.id}
                className={`p-5 rounded-2xl border transition-all flex flex-col justify-between relative text-left group ${
                  isSelected
                    ? "border-blue-600 bg-blue-50/40 ring-2 ring-blue-100 shadow-md"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-lg"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      {preset.badge}
                    </span>
                    <div className="flex -space-x-1.5">
                      <span className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ background: preset.colorScheme.primary }} />
                      <span className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ background: preset.colorScheme.secondary }} />
                      <span className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ background: preset.colorScheme.accent }} />
                    </div>
                  </div>

                  {/* Typography Live Preview */}
                  <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/80 mb-3 text-left">
                    <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">{preset.fontLabel}</p>
                    <p
                      className="text-base font-bold leading-tight truncate text-slate-900"
                      style={{ fontFamily: preset.headingFont }}
                    >
                      Enterprise Conclave 2026
                    </p>
                    <p
                      className="text-xs text-slate-500 mt-1 line-clamp-1"
                      style={{ fontFamily: preset.bodyFont }}
                    >
                      Accelerating digital sovereignty & growth
                    </p>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mb-1">{preset.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{preset.desc}</p>
                </div>

                <button
                  onClick={() => {
                    onApplyPreset(preset);
                    onClose();
                  }}
                  className={`mt-4 w-full py-2 rounded-xl text-xs font-bold transition-all shadow flex items-center justify-center gap-1.5 active:scale-95 ${
                    isSelected
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                  }`}
                >
                  {isSelected ? <Check size={13} /> : <Sparkles size={13} />}
                  {isSelected ? "Active Style Applied" : "Apply to All Sections"}
                </button>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>Tip: You can switch styles anytime without losing your edited content or headlines.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl font-semibold bg-slate-200 hover:bg-slate-300 text-slate-800 transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   SCREEN 6: FULL PPT-STYLE SLIDE EDITOR
----------------------------------------------------------------- */
function EditorScreen({ initialDeck, template, portal, onBack, onPreview, onPublish, onOpenConvertModal, onDuplicate, onSaveDraft }) {

  const currentMicrositeId = useRef(initialDeck?.id || "ms-draft-" + Date.now());
  const draftKey = `microsite-draft:${currentMicrositeId.current}`;
  const [draftToast, setDraftToast] = useState(false);

  const sourceSlides = (initialDeck?.slides && Array.isArray(initialDeck.slides) && initialDeck.slides.length > 0)
    ? initialDeck.slides
    : generateMicrositeFromBrief(SAMPLE_BRIEFS[0].brief, {
        portal: portal || { name: "CIO.com", category: "Technology" },
        customTitle: template?.name || "Enterprise Summit 2026"
      }).slides;

  const [deck, setDeck] = useState(() => {
    if (initialDeck?.slides && Array.isArray(initialDeck.slides) && initialDeck.slides.length > 0) {
      return initialDeck.slides;
    }
    try {
      const savedDraft = JSON.parse(localStorage.getItem(draftKey) || "null");
      if (Array.isArray(savedDraft) && savedDraft.length > 0) return savedDraft;
    } catch (_) {
      localStorage.removeItem(draftKey);
    }
    return sourceSlides;
  });
  const [restoredDraft, setRestoredDraft] = useState(() => Boolean(initialDeck?.slides || localStorage.getItem(draftKey)));

  // Save current deck as draft to central listing under selected portal
  const saveDraftToDirectory = (currentDeck) => {
    const title = currentDeck[0]?.title || initialDeck?.meta?.title || template?.name || "Enterprise Summit 2026";
    const subtitle = currentDeck[0]?.subtitle || currentDeck[0]?.kicker || "Editable Microsite Draft";
    const portalName = getPortalDisplayName(portal);

    const draftItem = {
      id: currentMicrositeId.current,
      title: title,
      subtitle: subtitle,
      portal: portalName,
      portalId: portal?.id || slugifyPortal(portalName),
      status: "Drafts",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      views: "0",
      slidesCount: currentDeck.length,
      colorScheme: currentDeck[0]?.colorScheme || {
        primary: "#ED193F",
        secondary: "#0B1530",
        gradient: "linear-gradient(135deg, #0B1530 0%, #1E3A8A 100%)"
      },
      badge: "DRAFT",
      promptBrief: initialDeck?.meta?.promptBrief || `${title} - ${subtitle}`,
      savedDeck: currentDeck,
      lastModified: Date.now()
    };

    if (onSaveDraft) {
      onSaveDraft(draftItem, currentDeck);
    }
  };

  // Synchronize deck state whenever initialDeck changes (from AI brief, draft edit, or Figma conversion)
  useEffect(() => {
    if (initialDeck && initialDeck.slides && Array.isArray(initialDeck.slides)) {
      if (initialDeck.id) {
        currentMicrositeId.current = initialDeck.id;
      }
      setDeck(initialDeck.slides);
      setRestoredDraft(true);
      setActiveSlideIdx(0);
      setHistory([initialDeck.slides]);
      setHistoryIdx(0);
    }
  }, [initialDeck]);

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [rightTab, setRightTab] = useState("layers"); // layers | design | copilot | add
  const [device, setDevice] = useState("desktop");
  const [saved, setSaved] = useState(true);
  const skipNextAutosave = useRef(false);
  const [presentMode, setPresentMode] = useState(false);
  const [inlineEditMode, setInlineEditMode] = useState(true);
  const [psdModalOpen, setPsdModalOpen] = useState(false);
  const [psdModalMode, setPsdModalMode] = useState("import"); // "import" | "replace"
  const [selectedLayerId, setSelectedLayerId] = useState(null);
  const [renamingLayerId, setRenamingLayerId] = useState(null);
  const [renamingLayerName, setRenamingLayerName] = useState("");
  const [etcioDrawerOpen, setEtcioDrawerOpen] = useState(false);

  // Undo/Redo stack
  const [history, setHistory] = useState([deck]);
  const [historyIdx, setHistoryIdx] = useState(0);

  const activeSlide = deck[activeSlideIdx] || deck[0];

  useEffect(() => {
    if (skipNextAutosave.current) {
      skipNextAutosave.current = false;
      return;
    }
    const saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(draftKey, JSON.stringify(deck));
        saveDraftToDirectory(deck);
        setSaved(true);
      } catch (_) {
        setSaved(false);
      }
    }, 500);
    return () => clearTimeout(saveTimer);
  }, [deck, draftKey]);

  const handleManualSaveDraft = () => {
    try {
      localStorage.setItem(draftKey, JSON.stringify(deck));
      saveDraftToDirectory(deck);
      setSaved(true);
      setDraftToast(true);
      setTimeout(() => setDraftToast(false), 2500);
    } catch (_) {}
  };

  const handleBack = () => {
    try {
      localStorage.setItem(draftKey, JSON.stringify(deck));
      saveDraftToDirectory(deck);
    } catch (_) {}
    if (onBack) onBack();
  };

  const handleDiscardDraft = () => {
    if (!window.confirm("Discard this saved draft and restore the original microsite?")) return;
    localStorage.removeItem(draftKey);
    skipNextAutosave.current = true;
    setDeck(sourceSlides);
    setRestoredDraft(false);
    setHistory([sourceSlides]);
    setHistoryIdx(0);
    setSaved(true);
  };

  const updateActiveSlideField = (field, value) => {
    setDeck((prevDeck) => {
      const updated = prevDeck.map((s, i) => (i === activeSlideIdx ? { ...s, [field]: value } : s));
      setHistory((h) => [...h.slice(0, historyIdx + 1), updated]);
      setHistoryIdx((hIdx) => hIdx + 1);
      return updated;
    });
    setSaved(false);
    setTimeout(() => setSaved(true), 600);
  };

  const [styleModalOpen, setStyleModalOpen] = useState(false);

  const handleApplyDesignPreset = (preset) => {
    setDeck((prevDeck) => {
      const updated = prevDeck.map((s) => ({
        ...s,
        stylePresetId: preset.id,
        headingFont: preset.headingFont,
        bodyFont: preset.bodyFont,
        colorScheme: preset.colorScheme
      }));
      setHistory((h) => [...h.slice(0, historyIdx + 1), updated]);
      setHistoryIdx((hIdx) => hIdx + 1);
      return updated;
    });
    setSaved(false);
    setTimeout(() => setSaved(true), 400);
  };

  const handleApplyColorScheme = (scheme) => {
    setDeck((prevDeck) => {
      const updated = prevDeck.map((s) => ({
        ...s,
        colorScheme: scheme
      }));
      setHistory((h) => [...h.slice(0, historyIdx + 1), updated]);
      setHistoryIdx((hIdx) => hIdx + 1);
      return updated;
    });
    setSaved(false);
    setTimeout(() => setSaved(true), 400);
  };

  const handleSaveCustomization = (newCustomization) => {
    setDeck((prevDeck) => {
      const updated = prevDeck.map((s, idx) => {
        const slideUpdate = { ...s };
        if (idx === 0) {
          slideUpdate.customization = newCustomization;
        }
        if (newCustomization.typography?.fontFamily) {
          const font = newCustomization.typography.fontFamily.replace(/\s*\(Sans\)|\s*\(Serif\)/gi, "");
          slideUpdate.bodyFont = font;
        }
        if (newCustomization.heading?.fontFamily) {
          const hFont = newCustomization.heading.fontFamily.replace(/\s*\(Sans\)|\s*\(Serif\)/gi, "");
          slideUpdate.headingFont = hFont;
        }
        if (newCustomization.body?.themeColor) {
          slideUpdate.colorScheme = {
            ...(slideUpdate.colorScheme || {}),
            primary: newCustomization.body.themeColor,
            accent: newCustomization.body.themeColor
          };
        }
        if (newCustomization.body?.bgColor) {
          slideUpdate.bgColor = newCustomization.body.bgColor;
        }
        if (newCustomization.body?.textColor) {
          slideUpdate.textColor = newCustomization.body.textColor;
        }
        if (s.type === "etcio-banner" || s.type === "psd-layer-slide" || idx === 0) {
          if (newCustomization.banner?.hashtag) {
            slideUpdate.kicker = newCustomization.banner.hashtag;
          }
          if (newCustomization.banner?.editionText) {
            slideUpdate.edition = newCustomization.banner.editionText;
          }
          if (newCustomization.banner?.editionImage) {
            slideUpdate.editionImage = newCustomization.banner.editionImage;
          }
        }
        return slideUpdate;
      });
      setHistory((h) => [...h.slice(0, historyIdx + 1), updated]);
      setHistoryIdx((hIdx) => hIdx + 1);
      return updated;
    });
    setSaved(false);
    setTimeout(() => setSaved(true), 400);
  };


  const handleUndo = () => {
    if (historyIdx > 0) {
      setHistoryIdx(historyIdx - 1);
      setDeck(history[historyIdx - 1]);
    }
  };

  const handleRedo = () => {
    if (historyIdx < history.length - 1) {
      setHistoryIdx(historyIdx + 1);
      setDeck(history[historyIdx + 1]);
    }
  };

  const handleAddSlide = (type = "pillars-grid") => {
    const newSlide = {
      id: `slide-custom-${Date.now()}`,
      type: type,
      name: `New ${type.replace("-", " ")}`,
      badge: "CUSTOM SECTION",
      title: "New Custom Slide Section",
      subtitle: "Add your customized subtitle and descriptive points here.",
      items: [
        { title: "Custom Point A", desc: "Detailed takeaway describing key point." },
        { title: "Custom Point B", desc: "Detailed takeaway describing key point." }
      ],
      bgStyle: "clean-light",
      colorScheme: activeSlide?.colorScheme
    };
    setDeck((prev) => [...prev, newSlide]);
    setActiveSlideIdx(deck.length);
  };

  const handleDuplicateSlide = (idx) => {
    const copy = { ...deck[idx], id: `slide-copy-${Date.now()}`, name: `${deck[idx].name} (Copy)` };
    const newDeck = [...deck.slice(0, idx + 1), copy, ...deck.slice(idx + 1)];
    setDeck(newDeck);
    setActiveSlideIdx(idx + 1);
  };

  const handleDeleteSlide = (idx) => {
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
      ? `Delete PSD Section "${targetSlide.name || 'Photoshop Artboard'}"?\n\nThis will remove the PSD layers and artboard from your microsite.\n(You can undo anytime with Ctrl+Z or the Undo button)`
      : `Delete Section "${targetSlide.name || 'Section'}"?`;

    if (!window.confirm(confirmMsg)) return;

    if (deck.length <= 1) {
      const defaultBanner = createEtcioSection("etcio-banner") || {
        id: `slide-reset-${Date.now()}`,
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
  };

  const handleMoveSlide = (idx, direction) => {
    if ((direction === -1 && idx === 0) || (direction === 1 && idx === deck.length - 1)) return;
    const targetIdx = idx + direction;
    const newDeck = [...deck];
    const temp = newDeck[idx];
    newDeck[idx] = newDeck[targetIdx];
    newDeck[targetIdx] = temp;
    setDeck(newDeck);
    setActiveSlideIdx(targetIdx);
  };

  const handleCycleLayoutVariant = (idx) => {
    const slide = deck[idx];
    if (!slide) return;
    const variants = SECTION_LAYOUT_VARIANTS[slide.type] || [];
    if (variants.length <= 1) return;
    const currentVariantId = slide.layoutVariant || variants[0].id;
    const currentIdx = variants.findIndex((v) => v.id === currentVariantId);
    const nextIdx = (currentIdx + 1) % variants.length;
    const nextVariantId = variants[nextIdx].id;

    setDeck((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, layoutVariant: nextVariantId } : s))
    );
    setSaved(false);
    setTimeout(() => setSaved(true), 400);
  };

  // Keyboard navigation for Present mode
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!presentMode) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        setActiveSlideIdx((i) => (i < deck.length - 1 ? i + 1 : i));
      } else if (e.key === "ArrowLeft") {
        setActiveSlideIdx((i) => (i > 0 ? i - 1 : i));
      } else if (e.key === "Escape") {
        setPresentMode(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [presentMode, deck.length]);

  // Refs for continuous scroll canvas
  const canvasScrollRef = useRef(null);
  const sectionRefs = useRef([]);

  // Scroll to section when filmstrip item clicked
  const scrollToSection = (idx) => {
    setActiveSlideIdx(idx);
    const el = sectionRefs.current[idx];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // IntersectionObserver — highlight active section as user scrolls
  useEffect(() => {
    const observers = [];
    sectionRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSlideIdx(idx); },
        { root: canvasScrollRef.current, threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [deck.length]);


  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ fontFamily: FONT, background: C.bg }}>
      
      {/* TOP PPT RIBBON */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b shrink-0 z-20" style={{ borderColor: C.line }}>
        <div className="flex items-center gap-4">
          <button onClick={handleBack} className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#ED193F] transition-colors cursor-pointer" title="Save draft and return">
            <ArrowLeft size={14} /> Back
          </button>
          <div className="h-5 w-px bg-slate-200" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-900">{deck[0]?.title || "Microsite Deck"}</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FDF2F4] text-[#ED193F] border border-[#ED193F]/25">
                {getPortalDisplayName(portal)}
              </span>
              {template?.type?.includes("Figma") && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FDF2F4] text-[#ED193F] border border-[#ED193F]/25">
                  Figma Converted
                </span>
              )}
            </div>
            <p className="text-[10px] flex items-center gap-1 text-slate-400">
              {saved ? <Check size={10} className="text-emerald-500" /> : <Loader2 size={10} className="animate-spin text-[#ED193F]" />}
              {saved ? (
                <span>
                  Draft saved to <strong className="text-slate-600 font-bold">{getPortalDisplayName(portal)} Drafts</strong> · 100% editable
                </span>
              ) : (
                "Saving to Drafts…"
              )}
            </p>
          </div>
        </div>

        {/* Center: Device, Figma Import & Presentation Mode */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-[#F7F3EE] rounded-xl p-0.5 border border-[#EADFD5]">
            {[["desktop", Monitor, "Desktop (1350 × 600 px)"], ["tablet", Tablet, "Mobile Breakpoint (767 px)"], ["mobile", Smartphone, "Phone (390 px)"]].map(([k, Icon, label]) => (
              <button
                key={k}
                onClick={() => setDevice(k)}
                title={label}
                className={`p-1.5 rounded-lg transition-all ${device === k ? "bg-white shadow-xs text-[#ED193F] font-bold" : "text-slate-500 hover:text-slate-800"}`}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>

          {/* DUPLICATE MICROSITE — go back to creator with pre-filled brief */}
          {onDuplicate && (
            <button
              onClick={onDuplicate}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FEF9EE] text-[#C59B27] border border-[#E6CA85] hover:bg-[#FDF3D8] transition-all shadow-xs active:scale-95"
              title="Duplicate this microsite — returns to creator with brief pre-filled"
            >
              <Copy size={13} /> Duplicate
            </button>
          )}



          <button
            onClick={() => setInlineEditMode((enabled) => !enabled)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all active:scale-95 ${inlineEditMode ? "bg-emerald-50 text-emerald-700 border-emerald-200 font-bold" : "bg-white text-slate-600 border-[#EADFD5]"}`}
            title="Toggle direct editing on the slide canvas"
          >
            <Edit3 size={13} /> {inlineEditMode ? "Editing On" : "Edit on Canvas"}
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button onClick={handleUndo} disabled={historyIdx === 0} className="p-1.5 rounded-lg text-slate-500 hover:bg-[#FDF2F4] hover:text-[#ED193F] disabled:opacity-30 transition-colors">
            <Undo2 size={15} />
          </button>
          <button onClick={handleRedo} disabled={historyIdx >= history.length - 1} className="p-1.5 rounded-lg text-slate-500 hover:bg-[#FDF2F4] hover:text-[#ED193F] disabled:opacity-30 transition-colors">
            <Redo2 size={15} />
          </button>
          <div className="h-5 w-px bg-slate-200" />
          <button
            onClick={handleManualSaveDraft}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100 transition-all shadow-2xs active:scale-95 cursor-pointer"
            title={`Save as draft in ${getPortalDisplayName(portal)} portal listing`}
          >
            <Save size={13} className="text-amber-600" />
            <span>Save Draft</span>
          </button>
          {draftToast && (
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 animate-fade-in">
              Saved!
            </span>
          )}
          <GhostButton small icon={Eye} onClick={() => onPreview(deck)}>Preview</GhostButton>
          {restoredDraft && <button onClick={handleDiscardDraft} className="text-[11px] font-semibold text-slate-500 hover:text-[#ED193F]">Discard draft</button>}
          <PrimaryButton small icon={Rocket} onClick={() => onPublish(deck)}>Publish Live</PrimaryButton>
        </div>
      </div>

      {/* MAIN 3-PANEL PPT WORKSPACE */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        
        {/* LEFT FILMSTRIP: SLIDES NAVIGATOR */}
        <div className="w-56 bg-white border-r flex flex-col shrink-0 overflow-hidden" style={{ borderColor: C.line }}>
          <div className="p-3 border-b flex items-center justify-between bg-[#FCFAF7]" style={{ borderColor: C.line }}>
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Layers size={13} className="text-[#ED193F]" /> Sections ({deck.length})
            </span>
            <span className="text-[10px] font-bold text-slate-500 bg-white border border-[#EADFD5] px-1.5 py-0.5 rounded">
              Web View
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-2.5 flex flex-col gap-2">
            {deck.map((slide, idx) => (
              <div
                key={slide.id || idx}
                onClick={() => scrollToSection(idx)}
                className={`rounded-xl p-2 cursor-pointer transition-all border group relative et-card-hover ${
                  activeSlideIdx === idx ? "border-[#ED193F] bg-[#FDF2F4]/70 shadow-md ring-1 ring-[#ED193F]/30" : "border-[#EADFD5] bg-white hover:border-[#ED193F]/40"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold text-slate-700 truncate">0{idx + 1}. {slide.name}</span>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                    <button onClick={(e) => { e.stopPropagation(); handleMoveSlide(idx, -1); }} disabled={idx === 0} className="text-slate-400 hover:text-slate-700">
                      <ChevronUp size={12} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); handleMoveSlide(idx, 1); }} disabled={idx === deck.length - 1} className="text-slate-400 hover:text-slate-700">
                      <ChevronDown size={12} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); handleDuplicateSlide(idx); }} className="text-slate-400 hover:text-blue-600" title="Duplicate">
                      <Copy size={11} />
                    </button>
                    {deck.length > 1 && (
                      <button onClick={(e) => { e.stopPropagation(); handleDeleteSlide(idx); }} className="text-slate-400 hover:text-red-600" title="Delete">
                        <Trash2 size={11} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Live Mini Slide Thumbnail */}
                <div
                  className="h-16 rounded-lg border overflow-hidden p-1.5 flex flex-col justify-between"
                  style={{
                    background: slide.colorScheme?.gradient || (slide.bgStyle === "gradient-portal" || slide.bgStyle === "navy-accent" ? "#0B1530" : "#FFFFFF"),
                    borderColor: slide.colorScheme?.cardBorder || "#E2E8F0"
                  }}
                >
                  <div className="h-1.5 w-1/2 rounded" style={{ background: slide.colorScheme?.primary || "#2563EB" }} />
                  <div className="space-y-1">
                    <div className="h-1 w-3/4 rounded bg-slate-300 dark:bg-slate-700" />
                    <div className="h-1 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
                  </div>
                </div>
              </div>
            ))}

            <div className="flex flex-col gap-1.5 pt-1">
              <button
                onClick={() => setEtcioDrawerOpen(!etcioDrawerOpen)}
                className="py-2 px-3 rounded-xl border border-dashed border-[#ED193F]/50 text-xs font-bold text-[#ED193F] hover:bg-[#FDF2F4] transition-all flex items-center justify-between"
              >
                <span className="flex items-center gap-1.5"><Plus size={13} /> Add ETCIO Section</span>
                <ChevronDown size={13} className={`transition-transform ${etcioDrawerOpen ? "rotate-180" : ""}`} />
              </button>

              {etcioDrawerOpen && (
                <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-1 shadow-sm text-left animate-fadeIn">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">ETCIO Summit Sections</p>
                  {[
                    ["etcio-banner", "Summit Banner (1350×600)"],
                    ["etcio-branding-banner", "Branding Banner (571×340)"],
                    ["etcio-partners", "Tiered Partners Matrix"],
                    ["etcio-stats", "Event Prominence (4 Stats)"],
                    ["etcio-pillars", "Key Pillars of Cloud 4.0"],
                    ["etcio-priorities", "Strategic Priorities Checklist"],
                    ["etcio-who-attend", "Who Should Attend Roles"],
                    ["etcio-contact", "Secretariat & Contacts"]
                  ].map(([secType, secLabel]) => (
                    <button
                      key={secType}
                      onClick={() => {
                        const newSec = createEtcioSection(secType);
                        if (newSec) {
                          setDeck((prev) => [...prev, newSec]);
                          setActiveSlideIdx(deck.length);
                          setEtcioDrawerOpen(false);
                        }
                      }}
                      className="text-left text-xs font-medium text-slate-700 hover:text-[#ED193F] hover:bg-white p-1.5 rounded-lg transition-colors truncate"
                    >
                      + {secLabel}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      const sampleSlide = generateSampleEtcioPsdSlide();
                      setDeck((prev) => [...prev, sampleSlide]);
                      setActiveSlideIdx(deck.length);
                      setSelectedLayerId(sampleSlide.psdData?.layers?.[0]?.id || null);
                      setRightTab("layers");
                      setEtcioDrawerOpen(false);
                    }}
                    className="text-left text-xs font-bold text-[#C59B27] hover:bg-white p-1.5 rounded-lg transition-colors border-t border-slate-200 mt-1"
                  >
                    + Layered Photoshop Slide
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => onOpenConvertModal && onOpenConvertModal()}
              className="py-2 rounded-xl border border-dashed border-rose-300 text-xs font-semibold text-rose-700 hover:bg-rose-50/60 transition-all flex items-center justify-center gap-1.5"
            >
              <Figma size={13} /> Import Figma / Lovable
            </button>
          </div>
        </div>

        {/* CENTER: CONTINUOUS SCROLLING WEBSITE CANVAS */}
        <div
          ref={canvasScrollRef}
          className="flex-1 overflow-y-auto bg-slate-200 py-8 px-6"
          style={{ scrollBehavior: "smooth" }}
        >
          {/* Browser chrome wrapper — one per device width */}
          <div
            className="mx-auto rounded-2xl overflow-hidden shadow-2xl transition-all"
            style={{
              maxWidth: device === "mobile" ? 390 : device === "tablet" ? 767 : 1350,
              background: "#fff",
              border: "1px solid #CBD5E1"
            }}
          >
            {/* Sticky browser address bar */}
            <div className="sticky top-0 z-20">
              <BrowserChrome url={`${portal?.name ? slugifyPortal(portal.name) : "et"}.com/microsites/${slugifyPortal(deck[0]?.title || "microsite")}`} />
            </div>

            {/* ALL SLIDES STACKED VERTICALLY — real website scroll */}
            {deck.map((slide, idx) => {
              const currentVariant = SECTION_LAYOUT_VARIANTS[slide.type]?.find((v) => v.id === (slide.layoutVariant || SECTION_LAYOUT_VARIANTS[slide.type]?.[0]?.id));
              return (
                <div
                  key={slide.id || idx}
                  ref={(el) => (sectionRefs.current[idx] = el)}
                  className="relative scroll-mt-0 group/section"
                  id={`section-${idx}`}
                >
                  {/* FEATURE 1: INTERACTIVE SECTION HEADER WITH 1-CLICK LAYOUT SWAPPER */}
                  <div
                    className={`sticky top-[42px] z-30 flex items-center justify-between px-4 py-2 transition-all ${
                      activeSlideIdx === idx
                        ? "opacity-100 bg-slate-900/95 text-white shadow-lg backdrop-blur-md border-b border-blue-500/50"
                        : "opacity-0 group-hover/section:opacity-100 bg-slate-900/85 text-white backdrop-blur-sm"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                        Section 0{idx + 1} · {slide.name}
                      </span>
                      <span className="text-[10px] text-slate-400 hidden sm:inline font-mono">
                        • {currentVariant?.name || "Standard"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Quick Variant Switcher Pills */}
                      <div className="hidden sm:flex items-center gap-1 bg-slate-800/90 p-0.5 rounded-lg border border-slate-700">
                        {(SECTION_LAYOUT_VARIANTS[slide.type] || []).map((v) => {
                          const isCurrent = (slide.layoutVariant || SECTION_LAYOUT_VARIANTS[slide.type]?.[0]?.id) === v.id;
                          return (
                            <button
                              key={v.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeck((prev) => prev.map((s, i) => (i === idx ? { ...s, layoutVariant: v.id } : s)));
                              }}
                              className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                                isCurrent
                                  ? "bg-blue-600 text-white shadow"
                                  : "text-slate-400 hover:text-white hover:bg-slate-700"
                              }`}
                              title={v.desc}
                            >
                              {v.name}
                            </button>
                          );
                        })}
                      </div>

                      {/* PSD-Specific Replace & Delete Actions */}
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
                      </button>
                    </div>
                  </div>

                  {/* Active section highlight ring */}
                  {activeSlideIdx === idx && (
                    <div
                      className="absolute inset-0 pointer-events-none z-10 ring-2 ring-blue-500 ring-inset"
                      style={{ borderRadius: 0 }}
                    />
                  )}

                  <SlideCanvasRenderer
                    slide={slide}
                    portal={portal}
                    device={device}
                    isEditable={inlineEditMode}
                    selectedLayerId={selectedLayerId}
                    onSelectLayer={(id) => {
                      setSelectedLayerId(id);
                      if (id) {
                        setRightTab("layers");
                        setActiveSlideIdx(idx);
                      }
                    }}
                    onUpdateField={(field, value) => {
                      setDeck((prev) => {
                        const updated = prev.map((s, i) => (i === idx ? { ...s, [field]: value } : s));
                        return updated;
                      });
                      setSaved(false);
                      setTimeout(() => setSaved(true), 600);
                    }}
                  />

                  {/* Divider between sections */}
                  {idx < deck.length - 1 && (
                    <div className="h-px w-full" style={{ background: "#E2E8F0" }} />
                  )}
                </div>
              );
            })}

            {/* Website footer */}
            <div
              className="px-10 py-8 flex items-center justify-between text-xs"
              style={{ background: "#0B1530", color: "#64748B" }}
            >
              <div className="flex items-center gap-2">
                <div className="h-5 px-1 rounded flex items-center justify-center font-serif font-black text-[10px] text-white" style={{ background: "#DC2626" }}>
                  ET
                </div>
                <span className="text-slate-400 font-medium">{portal?.name || "The Economic Times"}</span>
              </div>
              <span className="text-slate-600">© 2026 The Economic Times Network · All rights reserved</span>
              <div className="flex gap-4 text-slate-600">
                <span className="hover:text-slate-400 cursor-pointer">Privacy</span>
                <span className="hover:text-slate-400 cursor-pointer">Terms</span>
                <span className="hover:text-slate-400 cursor-pointer">Contact</span>
              </div>
            </div>
          </div>

          {/* Bottom spacer */}
          <div className="h-12" />
        </div>

        {/* RIGHT: INSPECTOR & AI COPILOT */}
        <div className="w-80 lg:w-[420px] bg-white border-l flex flex-col shrink-0 overflow-hidden" style={{ borderColor: C.line }}>
          
          {/* Tabs */}
          <div className="flex border-b bg-slate-50" style={{ borderColor: C.line }}>
            {[
              ["layers", "Layers (Photopea)"],
              ["design", "Theme & Layout"],
              ["copilot", "AI Copilot"],
            ].map(([k, label]) => (
              <button
                key={k}
                onClick={() => setRightTab(k)}
                className={`flex-1 py-2.5 text-xs font-semibold text-center border-b-2 transition-all ${
                  rightTab === k ? "border-blue-600 text-blue-600 bg-white" : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-5">
            {/* TAB: LAYERS INSPECTOR (PHOTOPEA ENGINE) */}
            {rightTab === "layers" && (
              <div className="flex flex-col gap-4">
                {/* Header with Title & Quick Layer Count */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Layers size={14} className="text-[#C59B27]" /> Layers Stack (Photopea)
                  </span>
                  <Chip tone="accent">
                    {activeSlide?.type === "psd-layer-slide"
                      ? `${(activeSlide.psdData?.layers || []).length} Layers`
                      : "Component Layers"}
                  </Chip>
                </div>

                {activeSlide?.type === "psd-layer-slide" || !!activeSlide?.psdData ? (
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
                    </p>

                    {/* Quick Add Layer Bar */}
                    <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
                      <button
                        onClick={() => {
                          const newTextLayer = {
                            id: `custom-text-${Date.now()}`,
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
                            id: `custom-btn-${Date.now()}`,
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
                            id: `custom-img-${Date.now()}`,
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
                              className={`p-2 rounded-lg border transition-all flex items-center justify-between text-xs cursor-pointer group ${
                                isSelected
                                  ? "bg-blue-50 border-blue-500 shadow-sm ring-1 ring-blue-400"
                                  : layer.hidden
                                  ? "bg-slate-100/70 border-slate-200 opacity-60"
                                  : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs"
                              }`}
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
                                  className={`p-1 rounded hover:bg-slate-200 ${layer.hidden ? "text-slate-400" : "text-slate-700"}`}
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
                                  className={`p-1 rounded hover:bg-slate-200 ${layer.locked ? "text-amber-600 font-bold" : "text-slate-300 hover:text-slate-500"}`}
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
                                      id: `layer-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
                                      name: `${layer.name} (Copy)`,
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
                                      className={`flex-1 py-1 flex items-center justify-center ${(selectedLayer.textAlign || "left") === "left" ? "bg-blue-600 text-white font-bold" : "text-slate-600 hover:bg-slate-100"}`}
                                      title="Align Left"
                                    >
                                      <AlignLeft size={12} />
                                    </button>
                                    <button
                                      onClick={() => updateSelectedLayer({ textAlign: "center" })}
                                      className={`flex-1 py-1 flex items-center justify-center border-x border-slate-300 ${selectedLayer.textAlign === "center" ? "bg-blue-600 text-white font-bold" : "text-slate-600 hover:bg-slate-100"}`}
                                      title="Align Center"
                                    >
                                      <AlignCenter size={12} />
                                    </button>
                                    <button
                                      onClick={() => updateSelectedLayer({ textAlign: "right" })}
                                      className={`flex-1 py-1 flex items-center justify-center ${selectedLayer.textAlign === "right" ? "bg-blue-600 text-white font-bold" : "text-slate-600 hover:bg-slate-100"}`}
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
                                      className={`py-1 text-[10px] font-bold rounded border capitalize ${(selectedLayer.objectFit || "contain") === fit ? "bg-blue-600 text-white border-blue-600" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"}`}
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
                                    className={`flex-1 py-1 text-[10px] font-bold rounded border ${(selectedLayer.borderRadius || "0px") === rad ? "bg-blue-600 text-white border-blue-600" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"}`}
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

                    {/* Footer Actions: Replace, Delete, Import New */}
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
                        // Place as the banner (first page / slide[0])
                        setDeck((prev) => {
                          const updated = [...prev];
                          updated[0] = { ...sampleSlide, id: prev[0]?.id || sampleSlide.id };
                          return updated;
                        });
                        setActiveSlideIdx(0);
                        setSelectedLayerId(sampleSlide.psdData?.layers?.[0]?.id || null);
                        setRightTab("layers");
                      }}
                      className="w-full py-2.5 rounded-xl text-xs font-bold text-white shadow-sm flex items-center justify-center gap-1.5 transition-all active:scale-95"
                      style={{ background: "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)" }}
                    >
                      <Layers size={13} /> Load Sample PSD as Banner (Page 1)
                    </button>
                  </div>
                )}
              </div>
            )}

            {rightTab === "design" && (
              <div className="flex flex-col gap-5">
                
                {/* EXTRACTED FIGMA / DESIGN TOKENS PANEL */}
                {activeSlide?.colorScheme && (
                  <div className="p-3.5 rounded-xl border bg-purple-50/70 border-purple-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-purple-950 uppercase tracking-wider flex items-center gap-1.5">
                        <Figma size={13} className="text-purple-600" /> Extracted Design Tokens
                      </span>
                      <span className="text-[10px] font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">
                        {activeSlide.colorScheme.name?.split(" ")[0] || "Active"}
                      </span>
                    </div>
                    <p className="text-[11px] text-purple-800 mb-3">
                      Tokens parsed directly from your Figma artboard frames & typography styles.
                    </p>

                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-purple-100 text-xs">
                        <span className="text-slate-500 font-medium">Typography:</span>
                        <span className="font-bold text-slate-900 font-mono text-[11px]">
                          {activeSlide.headingFont || activeSlide.colorScheme.fontFamily || "Inter"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-purple-100 text-xs">
                        <span className="text-slate-500 font-medium">Palette Swatches:</span>
                        <div className="flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full border shadow-sm" style={{ background: activeSlide.colorScheme.primary }} title="Primary Accent" />
                          <span className="w-4 h-4 rounded-full border shadow-sm" style={{ background: activeSlide.colorScheme.secondary }} title="Secondary / Frame Fill" />
                          <span className="w-4 h-4 rounded-full border shadow-sm" style={{ background: activeSlide.colorScheme.accent || "#38BDF8" }} title="Accent" />
                        </div>
                      </div>
                      {activeSlide.cardRadius && (
                        <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-purple-100 text-xs">
                          <span className="text-slate-500 font-medium">Corner Radius:</span>
                          <span className="font-mono font-bold text-slate-900 text-[11px]">{activeSlide.cardRadius}px</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleApplyColorScheme(activeSlide.colorScheme)}
                      className="w-full py-1.5 rounded-lg text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white transition-all shadow flex items-center justify-center gap-1"
                    >
                      <Palette size={12} /> Apply This Figma Theme to All Slides
                    </button>
                  </div>
                )}

                {/* CUSTOMIZATION FORM */}
                <CustomizationForm
                  initialData={deck[0]?.customization}
                  onSave={handleSaveCustomization}
                />

                {/* 0. Section Layout Variant Selector */}
                <div className="p-3.5 rounded-xl border bg-slate-50/80 border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                      <Layout size={13} className="text-blue-600" /> Section Layout Design
                    </span>
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                      {(SECTION_LAYOUT_VARIANTS[activeSlide?.type] || []).length} Designs Available
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mb-3">
                    Switch layout archetype without altering content.
                  </p>


                  <div className="grid grid-cols-1 gap-2">
                    {(SECTION_LAYOUT_VARIANTS[activeSlide?.type] || []).map((v) => {
                      const isSelected = (activeSlide?.layoutVariant || SECTION_LAYOUT_VARIANTS[activeSlide?.type]?.[0]?.id) === v.id;
                      return (
                        <button
                          key={v.id}
                          onClick={() => updateActiveSlideField("layoutVariant", v.id)}
                          className={`p-2.5 rounded-xl text-left border transition-all flex items-start justify-between ${
                            isSelected
                              ? "bg-blue-50 border-blue-600 ring-2 ring-blue-100 shadow-sm"
                              : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          <div>
                            <p className={`text-xs font-bold ${isSelected ? "text-blue-950" : "text-slate-800"}`}>
                              {v.name}
                            </p>
                            <p className="text-[10px] text-slate-500 mt-0.5">{v.desc}</p>
                          </div>
                          {isSelected ? (
                            <CheckCircle2 size={15} className="text-blue-600 shrink-0 mt-0.5" />
                          ) : (
                            <span className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 1. Full Color Scheme & Brand Palette Picker */}
                <div>
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                    Visual Theme & Color Palette
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {COLOR_SCHEMES.map((cs) => {
                      const isSelected = activeSlide?.colorScheme?.id === cs.id;
                      return (
                        <button
                          key={cs.id}
                          onClick={() => handleApplyColorScheme(cs)}
                          className={`flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
                            isSelected ? "border-blue-600 ring-2 ring-blue-100 bg-blue-50/40" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="flex -space-x-1 shrink-0">
                              <span className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ background: cs.primary }} />
                              <span className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ background: cs.secondary }} />
                              <span className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ background: cs.accent }} />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-900">{cs.name}</p>
                            </div>
                          </div>
                          {isSelected && <Check size={14} className="text-blue-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>


                {/* 2. Slide Background Style */}
                <div className="pt-3 border-t">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">
                    Active Slide Background
                  </span>

                  <div className="grid grid-cols-2 gap-2">
                    {[
                      ["gradient-portal", "Brand Gradient", activeSlide?.colorScheme?.gradient || "#0B1530"],
                      ["clean-light", "Clean White Minimal", "#FFFFFF"],
                      ["subtle-blue", "Tinted Surface", activeSlide?.colorScheme?.surface || "#F8FAFC"],
                      ["navy-accent", "Deep Contrast", activeSlide?.colorScheme?.secondary || "#0A1329"],
                    ].map(([bgKey, name, color]) => (
                      <button
                        key={bgKey}
                        onClick={() => updateActiveSlideField("bgStyle", bgKey)}
                        className={`p-2.5 rounded-xl text-left border transition-all ${
                          activeSlide?.bgStyle === bgKey ? "border-blue-600 ring-2 ring-blue-100 bg-blue-50/30" : "border-slate-200 bg-white"
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full block mb-1 border" style={{ background: color }} />
                        <p className="text-[10.5px] font-bold text-slate-800 leading-snug">{name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-2">Portal Brand Integration</span>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <p className="font-semibold text-slate-800">{portal?.name}</p>
                    <p className="text-slate-500">{portal?.subtitle || "From The Economic Times Network"}</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: AI COPILOT */}
            {rightTab === "copilot" && (
              <div className="flex flex-col gap-3">
                <div className="p-3 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
                  <p className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-blue-600" /> AI Slide Copilot
                  </p>
                  <p className="text-[11px] text-blue-700 mt-1">
                    Enrich and polish the active slide with single-click writing actions.
                  </p>
                </div>

                <button
                  onClick={() => updateActiveSlideField("title", `The 2026 Sovereign Architecture Blueprint for ${portal?.name}`)}
                  className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-left text-xs font-medium text-slate-700 flex items-center justify-between"
                >
                  <span>Rewrite headline in Executive tone</span>
                  <ChevronRight size={14} className="text-slate-400" />
                </button>

                <button
                  onClick={() => updateActiveSlideField("subtitle", `Delivering zero-trust resilience, sub-millisecond compute orchestration, and verifiable compliance at enterprise scale.`)}
                  className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-left text-xs font-medium text-slate-700 flex items-center justify-between"
                >
                  <span>Enhance value proposition & metrics</span>
                  <ChevronRight size={14} className="text-slate-400" />
                </button>

                <button
                  onClick={() => updateActiveSlideField("primaryCta", "Request Exclusive C-Suite Delegation Seat")}
                  className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-left text-xs font-medium text-slate-700 flex items-center justify-between"
                >
                  <span>Optimize CTA for conversions</span>
                  <ChevronRight size={14} className="text-slate-400" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FULLSCREEN PPT PRESENTATION MODE */}
      {presentMode && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col justify-between text-white p-8 animate-fadeIn">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-bold text-white">{deck[0]?.title} · Live PPT Slide Show</span>
            <div className="flex items-center gap-4">
              <span>Slide {activeSlideIdx + 1} of {deck.length}</span>
              <button onClick={() => setPresentMode(false)} className="px-3 py-1 rounded bg-white/20 hover:bg-white/30 text-white font-medium">
                Exit Presentation (Esc)
              </button>
            </div>
          </div>

          <div className="max-w-5xl w-full mx-auto my-auto rounded-2xl overflow-hidden shadow-2xl bg-white text-slate-900">
            <SlideCanvasRenderer slide={activeSlide} portal={portal} isEditable={false} />
          </div>

          <div className="flex items-center justify-center gap-4 text-xs">
            <button
              onClick={() => setActiveSlideIdx((i) => Math.max(0, i - 1))}
              disabled={activeSlideIdx === 0}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30"
            >
              ← Previous Slide
            </button>
            <button
              onClick={() => setActiveSlideIdx((i) => Math.min(deck.length - 1, i + 1))}
              disabled={activeSlideIdx === deck.length - 1}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 font-bold"
            >
              Next Slide →
            </button>
          </div>
        </div>
      )}

      {/* FEATURE 2: 1-CLICK BRAND STYLE & TYPOGRAPHY PRESETS MODAL */}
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
        onImportAsBanner={(newSlide) => {
          // Place the PSD as the banner on the FIRST PAGE (slide[0])
          setDeck((prev) => {
            const updated = [...prev];
            updated[0] = { ...newSlide, id: prev[0]?.id || newSlide.id };
            return updated;
          });
          setActiveSlideIdx(0);
          setSelectedLayerId(newSlide.psdData?.layers?.[0]?.id || null);
          setRightTab("layers");
          setSaved(false);
          setTimeout(() => setSaved(true), 600);
        }}
        onImportSlide={(newSlide) => {
          // Option B fallback: append as new slide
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
      />
    </div>
  );
}


/* ---------------------------------------------------------------
   SCREEN 7: PREVIEW — CONTINUOUS SCROLLING WEBSITE
----------------------------------------------------------------- */
function PreviewScreen({ deck: deckProp, portal, onBackToEditor, onPublish }) {
  const [device, setDevice] = useState("desktop");
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollRef = useRef(null);
  const sectionRefs = useRef([]);

  // Guard: always have a valid deck array to render
  const deck = React.useMemo(() => {
    if (Array.isArray(deckProp) && deckProp.length > 0) return deckProp;
    // Fallback — generate a sample deck so preview is never blank
    return generateMicrositeFromBrief(
      "Create a premium enterprise technology microsite with hero, statistics, features, and CTA.",
      { portal: portal || { name: "The Economic Times", category: "Business" } }
    ).slides;
  }, [deckProp, portal]);

  // Scroll to section when dot nav clicked
  const scrollToSection = (idx) => {
    setActiveIdx(idx);
    const el = sectionRefs.current[idx];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // IntersectionObserver — sync dot nav with scroll position
  useEffect(() => {
    const observers = [];
    sectionRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveIdx(idx); },
        { root: scrollRef.current, threshold: 0.45 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [deck.length]);

  const maxWidth = device === "mobile" ? 390 : device === "tablet" ? 767 : 1350;

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: FONT, background: "#0E121A" }}>

      {/* HEADER */}
      <header className="flex items-center justify-between px-6 py-3 bg-white/95 backdrop-blur-md border-b shrink-0 z-30 sticky top-0" style={{ borderColor: C.line }}>
        <div className="flex items-center gap-4">
          <button onClick={onBackToEditor} className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#ED193F] transition-colors">
            <ArrowLeft size={14} /> Back to Editor
          </button>
          <div className="h-5 w-px bg-slate-200" />
          <Logo />
          <div className="flex items-center gap-1.5 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="text-[11px] font-bold text-emerald-700">Live Preview Mode</span>
          </div>
        </div>

        {/* Device Switcher */}
        <div className="flex items-center bg-[#F7F3EE] rounded-xl p-1 border border-[#EADFD5] gap-0.5">
          {[["desktop", Monitor, "Desktop (1350 × 600 px)"], ["tablet", Tablet, "Mobile Breakpoint (767 px)"], ["mobile", Smartphone, "Phone (390 px)"]].map(([k, Icon, label]) => (
            <button
              key={k}
              onClick={() => setDevice(k)}
              title={label}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                device === k ? "bg-white shadow-xs text-[#ED193F]" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Icon size={14} />
              <span className="capitalize">{k}</span>
            </button>
          ))}
        </div>

        <PrimaryButton icon={Rocket} onClick={onPublish}>
          Publish Live
        </PrimaryButton>
      </header>

      {/* MAIN PREVIEW CANVAS — full continuous scroll */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto"
        style={{ background: "#0E121A" }}
      >
        {/* Top breathing room */}
        <div className="py-6 flex justify-center">
          <span className="text-xs text-slate-400 font-mono tracking-wider uppercase bg-white/5 px-3 py-1 rounded-full border border-white/10">
            {portal?.name} · Microsite Preview · {deck.length} Sections
          </span>
        </div>

        {/* Browser + all sections */}
        <div
          className="mx-auto rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)] transition-all"
          style={{
            maxWidth: maxWidth,
            width: "calc(100% - 48px)",
            marginLeft: "auto",
            marginRight: "auto",
            border: "1px solid rgba(255,255,255,0.1)"
          }}
        >
          {/* Sticky address bar */}
          <div className="sticky top-[57px] z-20">
            <BrowserChrome url={`${portal?.name ? slugifyPortal(portal.name) : "cio"}.com/microsites/${slugifyPortal(deck[0]?.title || "microsite")}`} />
          </div>

          {/* ALL SECTIONS — stacked vertically */}
          {deck.map((slide, idx) => (
            <div
              key={slide.id || idx}
              ref={(el) => (sectionRefs.current[idx] = el)}
              className="relative"
              id={`preview-section-${idx}`}
            >
              {/* Active section highlight (subtle) */}
              {activeIdx === idx && (
                <div className="absolute inset-0 pointer-events-none z-10 ring-2 ring-inset ring-[#ED193F]/30" />
              )}

              <SlideCanvasRenderer
                slide={slide}
                portal={portal}
                device={device}
                isEditable={false}
              />

              {/* Section divider */}
              {idx < deck.length - 1 && (
                <div className="h-px w-full" style={{ background: "#E2E8F0" }} />
              )}
            </div>
          ))}

          {/* Website footer */}
          <div
            className="px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
            style={{ background: "#0B0E14" }}
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-sm text-white shadow-sm" style={{ background: "#ED193F" }}>
                ET
              </div>
              <div>
                <p className="text-white font-bold">{portal?.name || "The Economic Times"}</p>
                <p className="text-slate-400 text-[10px]">The Economic Times Microsite Network</p>
              </div>
            </div>
            <p className="text-slate-500 text-center">© 2026 The Economic Times · All rights reserved</p>
            <div className="flex gap-5 text-slate-400">
              {["Privacy", "Terms", "Sitemap", "Contact"].map((l) => (
                <span key={l} className="hover:text-white cursor-pointer transition-colors">{l}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom spacer */}
        <div className="h-24" />
      </div>

      {/* FIXED BOTTOM SECTION NAV */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 px-4 py-2.5 rounded-full shadow-2xl border border-white/10 backdrop-blur-md" style={{ background: "rgba(14,18,26,0.92)" }}>
        <button
          onClick={() => scrollToSection(Math.max(0, activeIdx - 1))}
          disabled={activeIdx === 0}
          className="text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
          aria-label="Previous section"
        >
          <ChevronLeft size={16} />
        </button>
        <div className="flex items-center gap-1.5">
          {deck.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToSection(i)}
              className={`h-2 rounded-full transition-all ${
                activeIdx === i ? "w-6 bg-[#ED193F]" : "w-2 bg-white/30 hover:bg-white/60"
              }`}
              aria-label={`Go to section ${i + 1}`}
            />
          ))}
        </div>
        <span className="text-xs text-slate-300 font-mono font-bold">
          {activeIdx + 1} / {deck.length}
        </span>
        <button
          onClick={() => scrollToSection(Math.min(deck.length - 1, activeIdx + 1))}
          disabled={activeIdx === deck.length - 1}
          className="text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
          aria-label="Next section"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   SCREEN 8: PUBLISH & DEPLOYMENT CHECKLIST
----------------------------------------------------------------- */
function getContentCompleteness(deck) {
  const slides = Array.isArray(deck) ? deck : [];
  const hasType = (type) => slides.some((slide) => slide?.type === type);
  const checks = [
    { label: "At least 4 slides created", pass: slides.length >= 4 },
    { label: "Hero has a title and description", pass: Boolean(slides.find((slide) => slide?.type === "hero" && slide.title?.trim() && slide.subtitle?.trim())) },
    { label: "Key metrics or benefits included", pass: hasType("metrics-grid") || hasType("product-highlights") || hasType("split-overview") },
    { label: "Clear call to action included", pass: hasType("registration-cta") || slides.some((slide) => slide?.primaryCta?.trim()) },
    { label: "Supporting content is populated", pass: slides.some((slide) => (slide?.items?.length || 0) > 0 || (slide?.stats?.length || 0) > 0 || (slide?.speakers?.length || 0) > 0) },
  ];
  return { checks, passed: checks.filter((check) => check.pass).length, total: checks.length };
}

function PublishScreen({ deck, portal, onDone, onEdit }) {
  const [stage, setStage] = useState("checklist");
  const [option, setOption] = useState("now"); // "now" | "schedule" | "draft"
  const [contentReviewed, setContentReviewed] = useState(false);

  // Schedule option states
  const tomorrowStr = React.useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  }, []);
  const [scheduleDate, setScheduleDate] = useState(tomorrowStr);
  const [scheduleTime, setScheduleTime] = useState("09:00");
  const [scheduleTimezone, setScheduleTimezone] = useState("IST (UTC+05:30)");

  // Draft option states
  const [draftAccessCode, setDraftAccessCode] = useState("ET-STAGING-2026");

  const completeness = getContentCompleteness(deck);
  const canDeploy = completeness.passed === completeness.total || contentReviewed;

  const portalSlug = portal?.name ? slugifyPortal(portal.name) : "economictimes";
  const micrositeTitleSlug = slugifyPortal(deck?.[0]?.title || "summit-2026");

  if (stage === "success") {
    let title = "Microsite is Live";
    let subtitle = `Your ${deck?.length || 6}-slide presentation microsite has been deployed to the global Edge CDN under ${portal?.name || "The Economic Times"}.`;
    let url = `https://${portalSlug}.indiatimes.com/microsites/${micrositeTitleSlug}`;
    let iconBg = "bg-emerald-100 text-emerald-600";
    let statusBadge = "PUBLISHED LIVE";
    let statusBadgeStyle = "bg-emerald-50 text-emerald-700 border-emerald-200";

    if (option === "schedule") {
      title = "Microsite Scheduled for Launch";
      subtitle = `Your microsite has been queued for automated publishing on ${scheduleDate} at ${scheduleTime} (${scheduleTimezone}). It will go live automatically at that time.`;
      url = `https://${portalSlug}.indiatimes.com/microsites/${micrositeTitleSlug}`;
      iconBg = "bg-amber-100 text-amber-700";
      statusBadge = `SCHEDULED · ${scheduleDate} ${scheduleTime}`;
      statusBadgeStyle = "bg-amber-50 text-amber-700 border-amber-200";
    } else if (option === "draft") {
      title = "Private Staging Draft Saved";
      subtitle = `Your microsite has been saved as a private staging draft. Public search engines and CDN visitors will be blocked until published.`;
      url = `https://staging.${portalSlug}.indiatimes.com/drafts/${micrositeTitleSlug}?access=${draftAccessCode}`;
      iconBg = "bg-slate-100 text-slate-700";
      statusBadge = "PRIVATE STAGING DRAFT";
      statusBadgeStyle = "bg-slate-100 text-slate-700 border-slate-300";
    }

    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ fontFamily: FONT, background: C.bg }}>
        <div className="w-full max-w-xl p-8 rounded-3xl bg-white shadow-2xl border text-center" style={{ borderColor: C.line }}>
          <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center shadow-xs ${iconBg}`}>
            {option === "now" ? (
              <Check size={32} strokeWidth={3} />
            ) : option === "schedule" ? (
              <CalendarClock size={32} />
            ) : (
              <FileCheck2 size={32} />
            )}
          </div>

          <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2 border ${statusBadgeStyle}`}>
            {statusBadge}
          </span>

          <h2 className="text-2xl font-bold text-slate-900 mb-2 font-et-serif">{title}</h2>
          <p className="text-xs text-slate-500 mb-6 max-w-md mx-auto leading-relaxed">
            {subtitle}
          </p>

          <div className="p-4 rounded-xl bg-[#FBF8F5] border mb-6 flex items-center justify-between gap-2" style={{ borderColor: C.line }}>
            <span className="text-xs font-mono text-slate-800 truncate max-w-sm">{url}</span>
            <button
              onClick={() => alert(`Copied URL: ${url}`)}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white flex items-center gap-1.5 transition-all shadow-xs active:scale-95 shrink-0"
              style={{ background: "linear-gradient(135deg, #ED193F 0%, #9E0022 100%)" }}
            >
              <Copy size={13} /> Copy Link
            </button>
          </div>

          <div className="flex gap-3 justify-center">
            <GhostButton onClick={onEdit}>Back to Editor</GhostButton>
            {option === "now" ? (
              <PrimaryButton icon={ExternalLink} onClick={() => window.open(url, "_blank")}>
                Open Live Microsite
              </PrimaryButton>
            ) : (
              <PrimaryButton icon={onDone ? Check : CheckCircle2} onClick={onDone || onEdit}>
                Done
              </PrimaryButton>
            )}
          </div>
        </div>
      </div>
    );
  }

  const publishTargets = [
    {
      key: "now",
      title: "Publish Now",
      desc: "Make the microsite live immediately and generate a live URL.",
      icon: Rocket,
      color: "#ED193F"
    },
    {
      key: "schedule",
      title: "Schedule",
      desc: "Select a date and time to automatically publish at that time.",
      icon: CalendarClock,
      color: "#C59B27"
    },
    {
      key: "draft",
      title: "Save as Private Staging Draft",
      desc: "Save the microsite privately without publishing it.",
      icon: FilePlus2,
      color: "#475569"
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ fontFamily: FONT, background: C.bg }}>
      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden border" style={{ borderColor: C.line }}>
        <div className="p-7 bg-[#0E121A] text-white border-b border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#ED193F]/20 text-[#FF8599] border border-[#ED193F]/35">
              PRE-FLIGHT CHECKLIST
            </span>
            <span className="text-[11px] text-[#C59B27] font-semibold">{portal?.name || "The Economic Times Network"}</span>
          </div>
          <h2 className="text-2xl font-bold mt-2 font-et-serif">Publish & Deployment Validation</h2>
          <p className="text-xs text-slate-300 mt-1">Review pre-flight validation points before deploying this microsite to the public CDN.</p>
        </div>

        <div className="p-7 flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between mb-1">
              <div>
                <p className="text-sm font-bold text-slate-900">Content Completeness</p>
                <p className="text-xs text-slate-500">{completeness.passed} of {completeness.total} content checks passed</p>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${completeness.passed === completeness.total ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>
                {completeness.passed === completeness.total ? "Ready for Publishing" : "Review Recommended"}
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden mb-2">
              <div className={`h-full rounded-full transition-all ${completeness.passed === completeness.total ? "bg-emerald-600" : "bg-[#C59B27]"}`} style={{ width: `${(completeness.passed / completeness.total) * 100}%` }} />
            </div>
            {completeness.checks.map((check) => (
              <div key={check.label} className="flex items-center gap-2.5 text-xs text-slate-700">
                {check.pass ? <CheckCircle2 size={16} className="text-emerald-600 shrink-0" /> : <AlertCircle size={16} className="text-amber-500 shrink-0" />}
                <span>{check.label}</span>
              </div>
            ))}
            <div className="pt-3 border-t flex flex-col gap-2.5" style={{ borderColor: C.line2 }}>
              {[`Portal theme mapped (${portal?.name || "selected portal"})`, "Mobile, tablet, and desktop responsive specs validated", "SSL encryption and CDN cache warmed"].map((check) => (
                <div key={check} className="flex items-center gap-2.5 text-xs text-slate-700"><CheckCircle2 size={16} className="text-emerald-600 shrink-0" /><span>{check}</span></div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t" style={{ borderColor: C.line }}>
            {completeness.passed < completeness.total && (
              <label className="mb-4 flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 cursor-pointer">
                <input type="checkbox" checked={contentReviewed} onChange={(event) => setContentReviewed(event.target.checked)} className="mt-0.5 accent-amber-600" />
                <span className="text-xs leading-relaxed text-amber-900">I have reviewed the warnings and wish to proceed with deployment.</span>
              </label>
            )}

            <label className="text-xs font-bold text-slate-900 block mb-2 uppercase tracking-wider">Publishing Target</label>
            
            {/* 3 PUBLISHING OPTIONS CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              {publishTargets.map((t) => {
                const isSelected = option === t.key;
                const Icon = t.icon;
                return (
                  <button
                    key={t.key}
                    onClick={() => setOption(t.key)}
                    className={`p-3.5 rounded-xl border text-left transition-all relative flex flex-col justify-between ${
                      isSelected
                        ? "border-[#ED193F] bg-[#FFF9FA] text-[#9E0022] ring-2 ring-[#ED193F]/20 font-bold shadow-xs"
                        : "border-[#EADFD5] hover:bg-[#FBF8F5] text-slate-700"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Icon size={20} className={isSelected ? "text-[#ED193F]" : "text-slate-400"} />
                        {isSelected && (
                          <span className="w-4 h-4 rounded-full bg-[#ED193F] text-white flex items-center justify-center shadow-xs">
                            <Check size={10} strokeWidth={3} />
                          </span>
                        )}
                      </div>
                      <h4 className={`text-xs font-bold ${isSelected ? "text-slate-900" : "text-slate-800"}`}>{t.title}</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug font-normal">{t.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* OPTION SPECIFIC FORMS & SUMMARY BANNERS */}
            {option === "now" && (
              <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 text-xs text-rose-900 flex items-center gap-2">
                <Rocket size={16} className="text-[#ED193F] shrink-0" />
                <span><strong>Publish Now:</strong> Generates a public live URL immediately on the Edge CDN under {portal?.name || "The Economic Times Network"}.</span>
              </div>
            )}

            {option === "schedule" && (
              <div className="p-4 rounded-xl bg-[#FEF9EE] border border-[#E6CA85] flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#9E0022]">
                  <CalendarClock size={16} className="text-[#C59B27]" />
                  <span>Set Automated Launch Schedule</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10.5px] font-bold uppercase text-slate-700 block mb-1">Launch Date</label>
                    <input
                      type="date"
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg text-xs border border-slate-300 bg-white font-mono outline-none focus:border-[#C59B27]"
                    />
                  </div>
                  <div>
                    <label className="text-[10.5px] font-bold uppercase text-slate-700 block mb-1">Launch Time</label>
                    <input
                      type="time"
                      value={scheduleTime}
                      onChange={(e) => setScheduleTime(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg text-xs border border-slate-300 bg-white font-mono outline-none focus:border-[#C59B27]"
                    />
                  </div>
                  <div>
                    <label className="text-[10.5px] font-bold uppercase text-slate-700 block mb-1">Timezone</label>
                    <select
                      value={scheduleTimezone}
                      onChange={(e) => setScheduleTimezone(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg text-xs border border-slate-300 bg-white outline-none focus:border-[#C59B27]"
                    >
                      <option value="IST (UTC+05:30)">IST (UTC+05:30)</option>
                      <option value="UTC (UTC+00:00)">UTC (UTC+00:00)</option>
                      <option value="EST (UTC-05:00)">EST (UTC-05:00)</option>
                    </select>
                  </div>
                </div>

                <p className="text-[11px] text-slate-600 font-medium">
                  🗓️ Scheduled to automatically go live on <strong>{scheduleDate}</strong> at <strong>{scheduleTime} {scheduleTimezone}</strong>.
                </p>
              </div>
            )}

            {option === "draft" && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <FilePlus2 size={16} className="text-slate-600" />
                  <span>Private Staging Configuration</span>
                </div>

                <div>
                  <label className="text-[10.5px] font-bold uppercase text-slate-700 block mb-1">Internal Access Code / Token</label>
                  <input
                    type="text"
                    value={draftAccessCode}
                    onChange={(e) => setDraftAccessCode(e.target.value)}
                    placeholder="e.g. ET-STAGING-2026"
                    className="w-full px-3 py-2 rounded-lg text-xs border border-slate-300 bg-white font-mono outline-none focus:border-slate-500"
                  />
                </div>

                <p className="text-[11px] text-slate-600 font-medium">
                  🔒 Saved as a private draft. Only users with the access token can view this staging preview. Public CDN deployment is disabled.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM BUTTON BAR */}
        <div className="px-7 py-4 bg-[#FBF8F5] border-t flex items-center justify-end gap-3" style={{ borderColor: C.line }}>
          <GhostButton onClick={onEdit}>Back to Editor</GhostButton>
          <PrimaryButton
            disabled={!canDeploy}
            onClick={() => setStage("success")}
            icon={option === "now" ? Rocket : option === "schedule" ? CalendarClock : FilePlus2}
          >
            {option === "now" ? "Publish Now" : option === "schedule" ? "Schedule Publish" : "Save as Private Staging Draft"}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

/* -----------------------------------------------------------------
   SMART CREATOR SCREEN — replaces type + portal + template + brief modal
   One screen: paste brief → smart defaults auto-apply → instant preview
----------------------------------------------------------------- */
function SmartCreatorScreen({ onBack, onGenerated, onOpenConvertModal, prefillBrief = "" }) {
  const [briefText, setBriefText] = useState(prefillBrief || "");
  const [customTitle, setCustomTitle] = useState("");

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [livePreview, setLivePreview] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);

  // API Key state — persisted in localStorage
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("gemini_api_key") || "");
  const [showApiKey, setShowApiKey] = useState(false);
  const [apiKeyError, setApiKeyError] = useState("");
  const [apiKeyOk, setApiKeyOk] = useState(false);
  const [testingKey, setTestingKey] = useState(false);

  // Auto-detected smart defaults — update live as brief changes
  const detected = useMemo(() => autoDetectFromBrief(briefText), [briefText]);

  // Manual overrides (advanced panel)
  const [manualPortalIdx, setManualPortalIdx] = useState(null);
  const [manualTone, setManualTone] = useState(null);
  const [manualColorId, setManualColorId] = useState(null);
  const [pageCount, setPageCount] = useState(6);

  const effectivePortal = manualPortalIdx !== null ? PORTALS[manualPortalIdx] : (PORTALS.find(p => p.name === detected.portal.name) || PORTALS[23]);
  const effectiveTone = manualTone || detected.tone;
  const effectiveColorId = manualColorId || detected.colorSchemeId;

  const handleSaveApiKey = (key) => {
    setApiKey(key);
    setApiKeyError("");
    setApiKeyOk(false);
    if (key.trim()) localStorage.setItem("gemini_api_key", key.trim());
    else localStorage.removeItem("gemini_api_key");
  };

  const handleTestKey = async () => {
    if (!apiKey.trim()) return;
    setTestingKey(true); setApiKeyError(""); setApiKeyOk(false);
    try { await testGeminiKey(apiKey.trim()); setApiKeyOk(true); }
    catch (e) { setApiKeyError(e.message); }
    finally { setTestingKey(false); }
  };

  // Debounced live preview — generates instantly as user types
  const previewTimer = useRef(null);
  useEffect(() => {
    if (!briefText.trim()) { setLivePreview(null); return; }
    setPreviewLoading(true);
    clearTimeout(previewTimer.current);
    previewTimer.current = setTimeout(() => {
      const result = generateMicrositeFromBrief(briefText, {
        portal: effectivePortal,
        tone: effectiveTone,
        pageCount: 6,
        colorSchemeId: effectiveColorId,
        customTitle: customTitle || ""
      });
      setLivePreview(result);
      setPreviewLoading(false);
    }, 700);
    return () => clearTimeout(previewTimer.current);
  }, [briefText, manualPortalIdx, manualTone, manualColorId, customTitle]);

  // Load a sample brief
  const handleSelectSample = (sample) => {
    setBriefText(sample.brief);
    setCustomTitle(sample.title);
    setManualPortalIdx(null); setManualTone(null); setManualColorId(null);
  };


  const handleGenerate = async () => {
    if (!briefText.trim()) return;
    setGenerating(true); setStepIdx(0); setApiKeyError("");
    let currentStep = 0;
    const interval = setInterval(() => { currentStep += 1; setStepIdx(currentStep); if (currentStep >= GEN_AI_STEPS.length) clearInterval(interval); }, 440);
    try {
      let result;
      if (apiKey.trim()) {
        const selectedScheme = COLOR_SCHEMES.find(c => c.id === effectiveColorId) || COLOR_SCHEMES[0];
        const prompt = [
          `You are an expert AI Microsite Architect and Design System Engine.`,
          `Analyze the user's natural-language brief and generate a complete Microsite Design Specification + Presentation Slide Deck for "${effectivePortal.name}" (${effectivePortal.category} sector).`,
          ``,
          `User Prompt:`,
          briefText,
          ``,
          `Design Constraints:`,
          `- Tone: ${effectiveTone}`,
          `- Slide Count: exactly ${pageCount} slides`,
          `- Color Theme: ${selectedScheme.name} (${selectedScheme.dark ? "Dark theme with high contrast neon nodes" : "Light modern theme"})`,
          `- Custom Title Override (if provided): "${customTitle}"`,
          `- Supported Section Types: "hero", "product-highlights", "split-overview", "metrics-grid", "testimonials-grid", "speakers-grid", "agenda-timeline", "faq-accordion", "registration-cta"`,
          ``,
          `Return ONLY a valid JSON object matching this schema (do NOT include markdown or comments outside the JSON):`,
          `{`,
          `  "micrositeType": "IP" | "CLIENT" | "LEADGEN",`,
          `  "portal": "${effectivePortal.name}",`,
          `  "industry": string,`,
          `  "audience": string,`,
          `  "objective": string,`,
          `  "tone": string,`,
          `  "visualStyle": string,`,
          `  "meta": { "title": string, "subtitle": string, "portalName": "${effectivePortal.name}", "portalCategory": "${effectivePortal.category}" },`,
          `  "slides": [`,
          `    {`,
          `      "id": string,`,
          `      "type": "hero" | "product-highlights" | "split-overview" | "metrics-grid" | "testimonials-grid" | "speakers-grid" | "agenda-timeline" | "faq-accordion" | "registration-cta",`,
          `      "name": string,`,
          `      "badge": string,`,
          `      "title": string,`,
          `      "subtitle": string,`,
          `      "bgStyle": "gradient-portal" | "clean-light" | "subtle-blue" | "navy-accent",`,
          `      "items": [{ "tag": string, "title": string, "desc": string, "metric": string }],`,
          `      "stats": [{ "value": string, "label": string, "change": string, "desc": string }],`,
          `      "testimonials": [{ "quote": string, "author": string, "title": string, "company": string, "rating": 5, "metricHighlight": string }],`,
          `      "speakers": [{ "name": string, "role": string, "topic": string }],`,
          `      "leftCol": { "heading": string, "points": [string] },`,
          `      "rightCol": { "heading": string, "points": [string] },`,
          `      "tiers": [{ "name": string, "price": string, "tag": string, "perks": [string] }],`,
          `      "formFields": [{ "label": string, "placeholder": string, "type": string }],`,
          `      "submitBtnText": string`,
          `    }`,
          `  ]`,
          `}`
        ].join("\n");
        const raw = await callGeminiAPI(apiKey.trim(), prompt);
        let parsed = null;
        try {
          const fenceMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
          if (fenceMatch) parsed = JSON.parse(fenceMatch[1].trim());
          else { const objMatch = raw.match(/\{[\s\S]*"slides"[\s\S]*\}/); if (objMatch) parsed = JSON.parse(objMatch[0]); }
        } catch (_) { parsed = null; }
        if (parsed && parsed.slides && parsed.slides.length > 0) {
          result = { ...parsed, slides: parsed.slides.map(s => ({ ...s, colorScheme: selectedScheme })) };
        } else {
          result = generateMicrositeFromBrief(briefText, { portal: effectivePortal, tone: effectiveTone, pageCount, colorSchemeId: effectiveColorId, customTitle });
        }
      } else {
        await new Promise(r => setTimeout(r, GEN_AI_STEPS.length * 440 + 300));
        result = generateMicrositeFromBrief(briefText, { portal: effectivePortal, tone: effectiveTone, pageCount, colorSchemeId: effectiveColorId, customTitle });
      }
      clearInterval(interval);
      setStepIdx(GEN_AI_STEPS.length);
      onGenerated(result, effectivePortal);
    } catch (err) {
      clearInterval(interval);
      setApiKeyError(err.message || "Generation failed.");
      setGenerating(false);
    }
  };

  const toneLabels = { executive: "Executive", dynamic: "High-Energy", editorial: "Editorial", tech: "Deep Tech" };
  const micrositeTypeLabel = { ip: "IP / Thought Leadership", client: "Client Campaign", leadgen: "Lead Generation" };
  const spec = detected?.designSpec;

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: FONT, background: C.bg }}>
      {/* HEADER */}
      <header className="flex items-center justify-between px-8 py-4 bg-white border-b shrink-0 z-20" style={{ borderColor: C.line }}>
        <Logo />
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 hidden md:block">AI Microsite Engine — Prompt to Structured Design Spec</span>
          {onBack && <GhostButton icon={ArrowLeft} onClick={onBack} small>Back</GhostButton>}
          {onOpenConvertModal && (
            <button
              onClick={() => onOpenConvertModal()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition-all"
            >
              <Figma size={12} /> Convert Figma / Lovable
            </button>
          )}
        </div>
      </header>

      {/* LOADING OVERLAY */}
      {generating && (
        <div className="fixed inset-0 z-50 bg-[#0E121A]/80 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-[#EADFD5]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-[#FEF2F4] flex items-center justify-center border border-[#FCD5DC]">
                <Loader2 size={24} className="animate-spin text-[#ED193F]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0E121A]">AI Synthesizing Microsite…</h3>
                <p className="text-xs text-slate-500">Synthesizing editorial layout, color tokens & slides</p>
              </div>
            </div>
            <div className="flex flex-col gap-2.5">
              {GEN_AI_STEPS.map((s, i) => (
                <div key={s.label} className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                  i < stepIdx ? "bg-emerald-50 border-emerald-200" : i === stepIdx ? "bg-[#FEF9EE] border-[#E6CA85] shadow-sm" : "bg-[#FBF8F5] border-[#EADFD5] opacity-50"
                }`}>
                  <div className="mt-0.5 shrink-0">
                    {i < stepIdx ? <CheckCircle2 size={15} className="text-emerald-600" /> : i === stepIdx ? <Loader2 size={15} className="animate-spin text-[#C59B27]" /> : <span className="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block" />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{s.label}</p>
                    <p className="text-[11px] text-slate-500">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            {apiKeyError && <p className="text-xs text-[#ED193F] mt-4 text-center font-medium">{apiKeyError}</p>}
          </div>
        </div>
      )}


      {/* MAIN LAYOUT: Left brief panel + Right live preview */}
      <div className="flex flex-1 min-h-0 overflow-hidden">

        {/* ── LEFT PANEL: BRIEF INPUT ── */}
        <div className="w-full lg:w-[490px] xl:w-[530px] flex flex-col border-r overflow-y-auto" style={{ borderColor: C.line, background: "#fff" }}>
          <div className="p-6 flex flex-col gap-5">
            {/* Step badge */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md text-white shadow-sm" style={{ background: "linear-gradient(135deg, #ED193F, #9E0022)" }}>PROMPT TO MICROSITE</span>
              <span className="text-xs text-slate-500 font-medium">Natural-language brief → Executive Design Spec</span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Sparkles size={15} className="text-[#ED193F]" /> Natural-Language Prompt / Brief
                </label>
                <span className="text-xs text-slate-400 font-mono">{briefText.length} chars</span>
              </div>
              <textarea
                value={briefText}
                onChange={e => setBriefText(e.target.value)}
                rows={9}
                placeholder="e.g. Create a futuristic EV microsite for enterprise customers with a premium dark theme, product highlights, statistics, testimonials and a lead-generation form.&#10;&#10;Our AI understands your full intent and synthesizes layout, sections, audience, and components."
                className="w-full p-3.5 rounded-xl text-[13px] leading-relaxed border outline-none font-mono focus:border-[#ED193F] focus:ring-2 focus:ring-[#ED193F]/15 transition-all resize-none shadow-inner"
                style={{ borderColor: "#EADFD5", background: "#FCFAF8" }}
              />
            </div>

            {/* Quick Sample Briefs */}
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                <Wand2 size={12} className="text-[#ED193F]" /> Try an editorial sample prompt:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_BRIEFS.map(s => (
                  <button
                    key={s.id}
                    onClick={() => handleSelectSample(s)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-[#FBF8F5] hover:bg-[#FEF9EE] hover:text-[#9E0022] hover:border-[#E6CA85] border border-[#EADFD5] transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <FilePlus2 size={11} className="text-[#ED193F] shrink-0" />
                    <span className="truncate max-w-[160px]">{s.title.split(":")[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* AI MICROSITE DESIGN SPECIFICATION SUMMARY CARD */}
            {briefText.trim() && spec && (
              <div className="p-5 rounded-2xl border bg-gradient-to-br from-[#0E121A] via-[#161B26] to-[#251016] text-white shadow-xl space-y-3.5 border-[#C59B27]/30">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#C59B27]/20 text-[#E6CA85] border border-[#C59B27]/40 flex items-center gap-1">
                    <Sparkles size={10} /> AI Inferred Design Spec
                  </span>
                  <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                    {spec.colorPalette.dark ? "🌙 Dark Mode" : "☀️ Light Mode"}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 shrink-0">Industry:</span>
                    <span className="font-bold text-white truncate">{spec.industry}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 shrink-0">Audience:</span>
                    <span className="text-slate-300 truncate">{spec.audience}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 shrink-0">Style:</span>
                    <span className="text-[#E6CA85] font-medium truncate">{spec.visualStyle}</span>
                  </div>
                </div>

                {/* Inferred Sections Pills */}
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1.5">Synthesized Sections ({spec.sections.length}):</span>
                  <div className="flex flex-wrap gap-1">
                    {spec.sections.map((sec, i) => (
                      <span key={sec + i} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/10 text-slate-200 border border-white/10">
                        {sec === "product-highlights" ? "⚡ Highlights" : sec === "testimonials-grid" ? "⭐ Testimonials" : sec === "metrics-grid" ? "📊 Stats" : sec === "registration-cta" ? "📝 Lead Form" : sec === "split-overview" ? "⚖️ Overview" : sec === "hero" ? "🚀 Hero" : sec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full ring-2 ring-white/20" style={{ background: spec.colorPalette.primary }} />
                    <span className="text-[11px] text-slate-300 font-medium">{spec.colorPalette.name.split(" (")[0]}</span>
                  </div>
                  <button
                    onClick={() => setShowAdvanced(v => !v)}
                    className="text-[11px] text-[#E6CA85] hover:text-white font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Sliders size={11} /> {showAdvanced ? "Hide Controls" : "Override Parameters"}
                    {showAdvanced ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                  </button>
                </div>
              </div>
            )}

            {/* ADVANCED OVERRIDE PANEL (collapsed by default) */}
            {showAdvanced && briefText.trim() && (
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col gap-4">
                <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1.5"><Sliders size={13} className="text-blue-500" /> Advanced Overrides</h4>

                {/* API Key */}
                <div className="p-3 rounded-xl border bg-white" style={{ borderColor: apiKeyOk ? "#10b981" : apiKeyError ? "#ef4444" : "#E4E8F1" }}>
                  <label className="text-xs font-semibold text-slate-700 flex items-center justify-between mb-1.5">
                    <span className="flex items-center gap-1.5"><ShieldCheck size={12} className={apiKeyOk ? "text-emerald-500" : "text-slate-400"} /> Gemini API Key</span>
                    {apiKeyOk && <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1"><Check size={9} /> Verified</span>}
                  </label>
                  <div className="relative">
                    <input
                      type={showApiKey ? "text" : "password"}
                      value={apiKey}
                      onChange={e => handleSaveApiKey(e.target.value)}
                      placeholder="AIzaSy… optional, for real Gemini AI"
                      className="w-full pr-8 pl-3 py-2 rounded-lg text-xs border outline-none focus:border-blue-500 bg-slate-50 font-mono"
                      style={{ borderColor: apiKeyError ? "#ef4444" : "#E4E8F1" }}
                    />
                    <button type="button" onClick={() => setShowApiKey(v => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400">
                      <Eye size={12} className={showApiKey ? "" : "opacity-50"} />
                    </button>
                  </div>
                  {apiKey.trim() && !apiKeyOk && (
                    <button onClick={handleTestKey} disabled={testingKey}
                      className="mt-2 w-full py-1.5 rounded-lg text-[11px] font-semibold border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-all flex items-center justify-center gap-1.5 disabled:opacity-60">
                      {testingKey ? <Loader2 size={11} className="animate-spin" /> : <ShieldCheck size={11} />}
                      {testingKey ? "Testing…" : "Test API Key"}
                    </button>
                  )}
                  {apiKeyError && <p className="text-[11px] text-red-600 mt-1">{apiKeyError}</p>}
                  {!apiKey.trim() && <p className="text-[10px] text-slate-400 mt-1">Leave blank to use local engine. Get key at <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-blue-500 underline">aistudio.google.com</a></p>}
                </div>

                {/* Custom Title */}
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Custom Title (optional)</label>
                  <input value={customTitle} onChange={e => setCustomTitle(e.target.value)}
                    placeholder="Auto-extracted from brief if empty"
                    className="w-full px-3 py-2 rounded-lg text-xs border bg-white outline-none focus:border-blue-500" style={{ borderColor: C.line }} />
                </div>

                {/* Portal override */}
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Override Portal</label>
                  <select value={manualPortalIdx ?? ""} onChange={e => setManualPortalIdx(e.target.value === "" ? null : Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg text-xs border bg-white outline-none" style={{ borderColor: C.line }}>
                    <option value="">Auto-detect ({effectivePortal.name})</option>
                    {PORTALS.map(p => <option key={p.id} value={p.id}>{p.name} ({p.category})</option>)}
                  </select>
                </div>

                {/* Tone override */}
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1.5">Override Tone</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {TONE_PRESETS.map(t => (
                      <button key={t.id} onClick={() => setManualTone(t.id === effectiveTone && !manualTone ? null : t.id)}
                        className={`p-2 rounded-lg text-left border transition-all ${effectiveTone === t.id ? "bg-blue-50 border-blue-400 text-blue-900" : "bg-white border-slate-200 text-slate-700"}`}>
                        <p className="text-xs font-semibold">{t.name}</p>
                        <p className="text-[10px] text-slate-400">{t.tag}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color scheme override */}
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1.5">Override Color Scheme</label>
                  <div className="grid grid-cols-1 gap-1">
                    {COLOR_SCHEMES.map(cs => (
                      <button key={cs.id} onClick={() => setManualColorId(cs.id === effectiveColorId && !manualColorId ? null : cs.id)}
                        className={`flex items-center justify-between p-2 rounded-lg border transition-all ${effectiveColorId === cs.id ? "border-blue-500 bg-blue-50/50" : "border-slate-200 bg-white"}`}>
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            <span className="w-3 h-3 rounded-full" style={{ background: cs.primary }} />
                            <span className="w-3 h-3 rounded-full" style={{ background: cs.secondary }} />
                            <span className="w-3 h-3 rounded-full" style={{ background: cs.accent }} />
                          </div>
                          <span className="text-xs font-medium text-slate-800">{cs.name}</span>
                        </div>
                        {effectiveColorId === cs.id && <Check size={13} className="text-blue-600" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Slide count */}
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1.5">Slide Deck Size</label>
                  <div className="flex gap-2">
                    {[{count:4,desc:"Compact"},{count:6,desc:"Recommended"},{count:8,desc:"Full Deck"}].map(p => (
                      <button key={p.count} onClick={() => setPageCount(p.count)}
                        className={`flex-1 p-2 rounded-lg text-center border transition-all ${
                          pageCount === p.count ? "bg-blue-600 text-white border-blue-600 font-semibold" : "bg-white border-slate-200 text-slate-700"
                        }`}>
                        <p className="text-xs">{p.count} Slides</p>
                        <p className="text-[10px] opacity-70">{p.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* GENERATE BUTTON */}
            <div className="sticky bottom-0 pb-2">
              <PrimaryButton full icon={Wand2} onClick={handleGenerate} disabled={!briefText.trim() || generating}>
                {generating ? "Building Microsite…" : "Generate Microsite — Open in Editor"}
              </PrimaryButton>
              <p className="text-[11px] text-center text-slate-400 mt-1.5">Generates in &lt;2 seconds · all slides editable</p>
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL: LIVE PREVIEW ── */}
        <div className="hidden lg:flex flex-1 flex-col bg-slate-100 overflow-hidden">
          <div className="px-6 py-3 bg-white border-b flex items-center justify-between" style={{ borderColor: C.line }}>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Eye size={13} className="text-blue-500" /> Live Preview
              </span>
              {previewLoading && <Loader2 size={13} className="animate-spin text-blue-400" />}
              {!previewLoading && livePreview && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">Auto-updated</span>
              )}
            </div>
            {livePreview && (
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-slate-500">{livePreview.slides?.length || 0} slides detected</span>
                <span className="text-[11px] text-slate-400">·</span>
                <span className="text-[11px] font-medium" style={{ color: C.accent }}>{effectivePortal.name}</span>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto py-8 px-6">
            {!briefText.trim() && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-200 flex items-center justify-center mb-4">
                  <Wand2 size={28} className="text-slate-400" />
                </div>
                <h3 className="text-base font-semibold text-slate-600 mb-2">Live Preview</h3>
                <p className="text-sm text-slate-400 max-w-xs">Start typing your brief on the left to see your microsite take shape here in real-time.</p>
                <div className="mt-6 grid grid-cols-2 gap-3 max-w-sm w-full">
                  {SAMPLE_BRIEFS.slice(0,4).map(s => (
                    <button key={s.id} onClick={() => handleSelectSample(s)}
                      className="p-3 rounded-xl border border-slate-200 bg-white text-left hover:border-blue-300 hover:bg-blue-50/40 transition-all">
                      <span className="text-[10px] font-bold text-blue-500 uppercase block mb-1">{s.category}</span>
                      <span className="text-xs font-semibold text-slate-800 line-clamp-2">{s.title.split(":")[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {previewLoading && briefText.trim() && (
              <div className="flex items-center justify-center h-32">
                <div className="flex items-center gap-2 text-slate-500">
                  <Loader2 size={18} className="animate-spin text-blue-400" />
                  <span className="text-sm">Building preview…</span>
                </div>
              </div>
            )}

            {!previewLoading && livePreview && (
              <div className="mx-auto max-w-3xl">
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-300">
                  <BrowserChrome url={`${(effectivePortal.name || "portal").toLowerCase().replace(/[^a-z0-9]/g,"")}.com/microsites/${(livePreview.meta?.title || "microsite").toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,30)}`} />
                  {/* Hero preview */}
                  {livePreview.slides?.[0] && (() => {
                    const slide = livePreview.slides[0];
                    const scheme = slide.colorScheme;
                    return (
                      <div style={{ background: scheme?.gradient || "linear-gradient(135deg,#0B1530,#1E3A8A)", minHeight: 200, padding: "2rem" }} className="relative overflow-hidden">
                        {/* Grid lines */}
                        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
                        <div className="relative z-10">
                          <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase mb-3 text-white" style={{ background: `${scheme?.primary}60`, border: `1px solid ${scheme?.primary}80` }}>
                            {slide.badge || effectivePortal.name.toUpperCase() + " FLAGSHIP EVENT"}
                          </span>
                          <h2 className="text-2xl font-bold text-white leading-tight mb-2" style={{ maxWidth: 480 }}>{slide.title || livePreview.meta?.title}</h2>
                          <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.7)", maxWidth: 400 }}>{slide.subtitle || livePreview.meta?.subtitle}</p>
                          <div className="flex gap-3">
                            <span className="px-4 py-2 rounded-lg text-sm font-bold text-white" style={{ background: scheme?.primary }}>Reserve Executive Seat</span>
                            <span className="px-4 py-2 rounded-lg text-sm font-medium text-white" style={{ border: "1px solid rgba(255,255,255,0.3)" }}>Download Brief</span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                  {/* Slides list */}
                  <div className="bg-white p-4">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">{livePreview.slides?.length} Slides Ready</p>
                    <div className="grid grid-cols-3 gap-2">
                      {livePreview.slides?.map((s, idx) => (
                        <div key={s.id} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                          <span className="text-[10px] text-slate-400 font-bold block mb-1">0{idx+1}</span>
                          <div className="h-1.5 rounded mb-1.5 w-3/4" style={{ background: s.colorScheme?.primary || "#2563EB" }} />
                          <span className="text-[11px] font-semibold text-slate-700 line-clamp-1">{s.name}</span>
                        </div>
                      ))}
                    </div>
                    {/* Stats row from slide 3 */}
                    {livePreview.slides?.[3]?.stats && (
                      <div className="mt-4 grid grid-cols-4 gap-2 p-3 rounded-xl" style={{ background: livePreview.slides[3].colorScheme?.secondary || "#0B1530" }}>
                        {livePreview.slides[3].stats.slice(0,4).map(st => (
                          <div key={st.value} className="text-center">
                            <p className="text-sm font-bold text-white">{st.value}</p>
                            <p className="text-[10px] text-white/60 leading-tight">{st.label?.slice(0,20)}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   MAIN APPLICATION ROUTER & STATE CONTAINER
----------------------------------------------------------------- */
export default function MicrositeBuilderApp() {
  const [screen, setScreen] = useState("login");
  const [portal, setPortal] = useState(PORTALS[23]); // default to CIO.com
  const [template, setTemplate] = useState(null);
  const [generatedDeck, setGeneratedDeck] = useState(null);
  const [convertModalOpen, setConvertModalOpen] = useState(false);
  const [convertInitialUrl, setConvertInitialUrl] = useState("");
  const [prefillBrief, setPrefillBrief] = useState(""); // for Duplicate flow
  const [screenOrigin, setScreenOrigin] = useState("listing");

  // Persistent microsites directory state (saved to localStorage)
  const [micrositesList, setMicrositesList] = useState(() => {
    try {
      const stored = localStorage.getItem("et-microsites-directory");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return INITIAL_MICROSITES_LIST;
  });

  const handleSaveDraft = (draftItem, currentDeck) => {
    setMicrositesList((prevList) => {
      const existingIdx = prevList.findIndex(
        (m) => m.id === draftItem.id || (m.title === draftItem.title && m.portal === draftItem.portal)
      );
      let updated;
      if (existingIdx >= 0) {
        updated = [...prevList];
        updated[existingIdx] = {
          ...updated[existingIdx],
          ...draftItem,
          savedDeck: currentDeck,
          status: "Drafts"
        };
      } else {
        updated = [{ ...draftItem, savedDeck: currentDeck, status: "Drafts" }, ...prevList];
      }
      try {
        localStorage.setItem("et-microsites-directory", JSON.stringify(updated));
        localStorage.setItem(`microsite-draft:${draftItem.id}`, JSON.stringify(currentDeck));
      } catch (err) {
        console.warn("Storage quota or error saving draft", err);
      }
      return updated;
    });
  };

  const handlePublishDeck = (currentDeck) => {
    setMicrositesList((prevList) => {
      const title = currentDeck[0]?.title || generatedDeck?.meta?.title || template?.name;
      const existingIdx = prevList.findIndex(
        (m) => (generatedDeck?.id && m.id === generatedDeck.id) || m.title === title
      );
      let updated;
      if (existingIdx >= 0) {
        updated = [...prevList];
        updated[existingIdx] = {
          ...updated[existingIdx],
          status: "Active",
          savedDeck: currentDeck,
          badge: "PUBLISHED LIVE",
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
        };
      } else {
        const portalName = getPortalDisplayName(portal);
        const newItem = {
          id: generatedDeck?.id || "ms-" + Date.now(),
          title: title || "Published Microsite",
          subtitle: currentDeck[0]?.subtitle || "Live Editorial Microsite",
          portal: portalName,
          portalId: portal?.id || slugifyPortal(portalName),
          status: "Active",
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
          views: "1",
          slidesCount: currentDeck.length,
          colorScheme: currentDeck[0]?.colorScheme || { primary: "#ED193F", secondary: "#0B1530" },
          badge: "PUBLISHED LIVE",
          savedDeck: currentDeck
        };
        updated = [newItem, ...prevList];
      }
      try {
        localStorage.setItem("et-microsites-directory", JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });
  };

  const handleEditMicrositeFromList = (item) => {
    let targetPortal = PORTALS.find((p) => p.name === item.portal || getPortalDisplayName(p) === item.portal) || portal;
    setPortal(targetPortal);

    let deckSlides = item.savedDeck;
    if (!deckSlides) {
      try {
        const localSaved = JSON.parse(
          localStorage.getItem(`microsite-draft:${item.id}`) ||
          localStorage.getItem(`microsite-draft:${item.title}`) ||
          "null"
        );
        if (Array.isArray(localSaved) && localSaved.length > 0) {
          deckSlides = localSaved;
        }
      } catch (_) {}
    }
    if (!deckSlides && item.promptBrief) {
      deckSlides = generateMicrositeFromBrief(item.promptBrief, { portal: targetPortal }).slides;
    }

    setGeneratedDeck({
      id: item.id,
      slides: deckSlides,
      meta: {
        title: item.title,
        subtitle: item.subtitle,
        promptBrief: item.promptBrief,
        portal: item.portal
      }
    });
    setTemplate({
      id: item.id,
      name: item.title,
      type: item.status === "Drafts" ? "Draft Microsite" : "Editorial Microsite"
    });
    setScreenOrigin("listing");
    setScreen("editor");
  };

  const handleOpenMicrositeFromList = (item) => {
    let targetPortal = PORTALS.find((p) => p.name === item.portal || getPortalDisplayName(p) === item.portal) || portal;
    setPortal(targetPortal);

    let deckSlides = item.savedDeck;
    if (!deckSlides) {
      try {
        const localSaved = JSON.parse(
          localStorage.getItem(`microsite-draft:${item.id}`) ||
          localStorage.getItem(`microsite-draft:${item.title}`) ||
          "null"
        );
        if (Array.isArray(localSaved) && localSaved.length > 0) {
          deckSlides = localSaved;
        }
      } catch (_) {}
    }
    if (!deckSlides && item.promptBrief) {
      deckSlides = generateMicrositeFromBrief(item.promptBrief, { portal: targetPortal }).slides;
    }

    setGeneratedDeck({
      id: item.id,
      slides: deckSlides,
      meta: {
        title: item.title,
        subtitle: item.subtitle,
        promptBrief: item.promptBrief,
        portal: item.portal
      }
    });
    setScreenOrigin("listing");
    setScreen("preview");
  };

  const handleDuplicateMicrositeFromList = (item) => {
    const newItem = {
      ...item,
      id: "ms-" + Date.now(),
      title: `${item.title} (Copy)`,
      status: "Drafts",
      date: "Just Now",
      views: "0",
      savedDeck: item.savedDeck ? JSON.parse(JSON.stringify(item.savedDeck)) : null
    };
    setMicrositesList((prev) => {
      const updated = [newItem, ...prev];
      try {
        localStorage.setItem("et-microsites-directory", JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });
  };

  const handleDeleteMicrositeFromList = (id) => {
    setMicrositesList((prev) => {
      const updated = prev.filter((m) => m.id !== id);
      try {
        localStorage.setItem("et-microsites-directory", JSON.stringify(updated));
        localStorage.removeItem(`microsite-draft:${id}`);
      } catch (_) {}
      return updated;
    });
  };

  // Legacy flow screens (still accessible via the dev flow switcher)
  const [micrositeType, setMicrositeType] = useState("ip");

  const allScreens = ["login", "accessRequest", "type", "portal", "listing", "template", "creator", "editor", "preview", "publish"];

  const handleGeneratedFromBrief = (deckResult, detectedPortal) => {
    setGeneratedDeck(deckResult);
    if (detectedPortal) setPortal(detectedPortal);
    setTemplate({ id: "custom-ai", name: deckResult.meta?.title || "AI Generated", type: "AI Generated" });
    setScreen("editor");
  };

  const handleConvertedFromDesign = (convertedDeckResult) => {
    setGeneratedDeck(convertedDeckResult);
    setTemplate({
      id: "converted-design",
      name: convertedDeckResult.meta?.title,
      type: convertedDeckResult.meta?.platform === "figma" ? "Figma Converted" : "Lovable Converted"
    });
    setConvertModalOpen(false);
    setScreen("editor");
  };

  const handleOpenConvertModal = (url) => {
    setConvertInitialUrl(url || "");
    setConvertModalOpen(true);
  };

  const handleSelectTemplate = (tmpl, fullDeck) => {
    setTemplate(tmpl);
    if (fullDeck) setGeneratedDeck(fullDeck);
    setScreen("editor");
  };

  // Duplicate: go back to creator with the original brief pre-filled
  const handleDuplicateMicrosite = () => {
    const brief = generatedDeck?.meta?.promptBrief || "";
    setPrefillBrief(brief);
    setScreen("creator");
  };

  return (
    <div style={{ fontFamily: FONT }}>
      {/* ── Login Screen ── */}
      {screen === "login" && (
        <LoginScreen
          onContinue={() => setScreen("type")}
          onAccessRequest={() => setScreen("accessRequest")}
          onQuickStart={() => setScreen("creator")}
        />
      )}

      {screen === "accessRequest" && (
        <AccessRequestScreen onBack={() => setScreen("login")} />
      )}

      {/* Screen 2: Microsite Type */}
      {screen === "type" && (
        <TypeSelectScreen
          onBack={() => setScreen("login")}
          onOpenConvertModal={handleOpenConvertModal}
          onContinue={(typeKey) => {
            setMicrositeType(typeKey);
            setScreen("portal");
          }}
        />
      )}

      {/* Screen 3: Portal Select */}
      {screen === "portal" && (
        <PortalSelectScreen
          onBack={() => setScreen("type")}
          onContinue={(selectedPortal) => {
            setPortal(selectedPortal);
            if (micrositeType === "convert") handleOpenConvertModal();
            else setScreen("listing");
          }}
        />
      )}

      {/* Screen 3.5: Microsites Listing Page */}
      {screen === "listing" && (
        <MicrositesListingScreen
          portal={portal}
          micrositeList={micrositesList}
          onBack={() => setScreen("portal")}
          onContinue={() => {
            setScreenOrigin("listing");
            setScreen("template");
          }}
          onOpenMicrosite={handleOpenMicrositeFromList}
          onEditMicrosite={handleEditMicrositeFromList}
          onDuplicateMicrosite={handleDuplicateMicrositeFromList}
          onDeleteMicrosite={handleDeleteMicrositeFromList}
        />
      )}

      {/* Screen 4: Template Gallery */}
      {screen === "template" && (
        <TemplateGalleryScreen
          portal={portal}
          onBack={() => setScreen("listing")}
          onSelect={(tmpl, fullDeck) => {
            setScreenOrigin("listing");
            handleSelectTemplate(tmpl, fullDeck);
          }}
          onGenerateBrief={handleGeneratedFromBrief}
          onOpenConvertModal={handleOpenConvertModal}
          onOpenCreator={(brief) => {
            if (brief) setPrefillBrief(brief);
            setScreenOrigin("listing");
            setScreen("creator");
          }}
        />
      )}

      {/* Screen 5: Smart Creator Screen (positioned after template) */}
      {screen === "creator" && (
        <SmartCreatorScreen
          onBack={() => setScreen("listing")}
          onGenerated={(deckResult, detectedPortal) => {
            setScreenOrigin("listing");
            handleGeneratedFromBrief(deckResult, detectedPortal);
          }}
          onOpenConvertModal={handleOpenConvertModal}
          prefillBrief={prefillBrief}
        />
      )}

      {screen === "editor" && (
        <EditorScreen
          initialDeck={generatedDeck}
          template={template}
          portal={portal}
          onBack={() => setScreen("listing")}
          onSaveDraft={handleSaveDraft}
          onOpenConvertModal={handleOpenConvertModal}
          onDuplicate={handleDuplicateMicrosite}
          onPreview={(deck) => { setGeneratedDeck({ ...generatedDeck, slides: deck }); setScreen("preview"); }}
          onPublish={(deck) => {
            handlePublishDeck(deck);
            setGeneratedDeck({ ...generatedDeck, slides: deck });
            setScreen("publish");
          }}
        />
      )}

      {screen === "preview" && (() => {
        const previewDeck = generatedDeck?.slides?.length
          ? generatedDeck.slides
          : generateMicrositeFromBrief(
              "Create a premium enterprise technology microsite with hero, statistics, features, and CTA.",
              { portal: portal || PORTALS[23] }
            ).slides;
        return (
          <PreviewScreen
            deck={previewDeck}
            portal={portal}
            onBackToEditor={() => setScreen("editor")}
            onPublish={() => setScreen("publish")}
          />
        );
      })()}

      {screen === "publish" && (
        <PublishScreen
          deck={generatedDeck?.slides}
          portal={portal}
          onDone={() => setScreen("listing")}
          onEdit={() => setScreen("editor")}
        />
      )}

      {/* Global Figma / Lovable Convert Modal */}
      {convertModalOpen && (
        <FigmaLovableConvertModal
          portal={portal}
          initialUrl={convertInitialUrl}
          onClose={() => setConvertModalOpen(false)}
          onConverted={handleConvertedFromDesign}
        />
      )}

      {/* Persistent Flow Switcher Pill (Dev helper — shows all screens) */}
      <div
        className="fixed bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1.5 rounded-full z-50 shadow-2xl border"
        style={{ background: "rgba(14, 18, 26, 0.96)", backdropFilter: "blur(12px)", borderColor: "rgba(197, 155, 39, 0.35)" }}
      >
        <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 flex items-center gap-1" style={{ color: "#E6CA85" }}>
          <Sparkles size={10} className="text-[#ED193F]" /> ET Flow:
        </span>
        {allScreens.map((s, idx) => (
          <button
            key={s}
            onClick={() => setScreen(s)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium capitalize transition-all ${
              screen === s
                ? "text-white font-bold shadow-sm"
                : "text-slate-300 hover:text-white hover:bg-white/10"
            }`}
            style={screen === s ? { background: "linear-gradient(135deg, #ED193F, #9E0022)", boxShadow: "0 2px 8px rgba(237, 25, 63, 0.4)" } : {}}
          >
            {s === "creator" ? "● creator" : `${idx+1}. ${s}`}
          </button>
        ))}
      </div>
    </div>
  );
}
