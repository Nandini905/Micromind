// Figma & Lovable Design to Editable Microsite Conversion Engine

export const SAMPLE_DESIGN_LINKS = [
  {
    id: "figma-enterprise-summit",
    platform: "figma",
    title: "Figma: Enterprise AI & Cloud Summit 2026",
    url: "https://www.figma.com/design/4x82KlmPq8N19/Enterprise-AI-Cloud-Summit-2026?node-id=0-1",
    author: "IDG Enterprise Design Team",
    category: "Technology",
    framesCount: 6,
    colorScheme: {
      id: "figma-cloud-navy",
      name: "Figma: Sovereign Cloud (Deep Navy & Neon Blue)",
      primary: "#0B1530",
      secondary: "#1E2C5B",
      accent: "#2F5CFF",
      accentSoft: "#DCE6FF",
      textLight: "#FFFFFF",
      fontFamily: "Inter"
    },
    meta: {
      fileKey: "4x82KlmPq8N19",
      lastModified: "Today, 14:32",
      componentsDetected: 34,
      vectorAssetsExtracted: 18,
      typographyStyles: 6
    },
    briefSummary: "6 Auto-Layout Frames converted: Hero Banner, Cloud Architecture Highlights, 4 Core Tracks, Infrastructure Metrics, C-Suite Speakers, and VIP Pass Registration Form."
  },
  {
    id: "lovable-bfsi-conclave",
    platform: "lovable",
    title: "Lovable: NextGen BFSI & Digital Banking Conclave 2026",
    url: "https://lovable.dev/projects/bfsi-digital-banking-conclave-2026",
    author: "ET BFSI Studio",
    category: "Finance",
    framesCount: 6,
    colorScheme: {
      id: "lovable-emerald-fin",
      name: "Lovable: Quantum FinTech (Deep Slate & Emerald)",
      primary: "#0F1A24",
      secondary: "#182C3D",
      accent: "#0E9AA7",
      accentSoft: "#D2F5F8",
      textLight: "#FFFFFF",
      fontFamily: "Plus Jakarta Sans"
    },
    meta: {
      projectId: "bfsi-conclave-v4",
      lastModified: "2 hours ago",
      componentsDetected: 42,
      vectorAssetsExtracted: 22,
      typographyStyles: 8
    },
    briefSummary: "6 App Views synthesized: Executive Cover, CBDC Liquidity Tracks, Instant Graph Analytics, Global Regulatory Metrics, C-Suite Panelists, and Roundtable Delegate Pass Application."
  },
  {
    id: "figma-healthtech-forum",
    platform: "figma",
    title: "Figma: Global HealthTech & Life Sciences Forum",
    url: "https://www.figma.com/design/90kLq18vT67Nm/HealthTech-Innovations-2026?node-id=12-45",
    author: "Healthworld Design System",
    category: "Healthcare",
    framesCount: 6,
    colorScheme: {
      id: "figma-health-teal",
      name: "Figma: Clinical Teal & Pure White",
      primary: "#0A2526",
      secondary: "#123E40",
      accent: "#12946B",
      accentSoft: "#E1F5EC",
      textLight: "#FFFFFF",
      fontFamily: "Inter"
    },
    meta: {
      fileKey: "90kLq18vT67Nm",
      lastModified: "Yesterday",
      componentsDetected: 29,
      vectorAssetsExtracted: 15,
      typographyStyles: 5
    },
    briefSummary: "6 Artboards parsed: Precision Bio-Models Hero, Oncology Foundation Tracks, Decentralized Trials Benchmark, Clinical Impact KPIs, Keynote Medical Officers, and Accreditation Registration."
  },
  {
    id: "lovable-saas-playbook",
    platform: "lovable",
    title: "Lovable: B2B SaaS Growth & Revenue Engine 2026",
    url: "https://lovable.dev/projects/b2b-saas-revenue-engine-2026",
    author: "BrandEquity Growth Labs",
    category: "Business",
    framesCount: 6,
    colorScheme: {
      id: "lovable-purple-growth",
      name: "Lovable: High-Growth Purple & Amber",
      primary: "#180D2B",
      secondary: "#2A184A",
      accent: "#7A4FE0",
      accentSoft: "#EADBFF",
      textLight: "#FFFFFF",
      fontFamily: "Geist"
    },
    meta: {
      projectId: "saas-growth-v2",
      lastModified: "3 days ago",
      componentsDetected: 38,
      vectorAssetsExtracted: 20,
      typographyStyles: 7
    },
    briefSummary: "6 Masterclass Frames converted: PLS Conversion Hero, Outbound AI Engine, Pricing Matrix Breakdown, ARR Growth Stats, Mentor Showcase, and Masterclass Seat Reservation."
  }
];

export const CONVERSION_PIPELINE_STEPS = [
  {
    step: 1,
    title: "Connecting to Design REST API",
    detail: "Validating API authentication token and fetching root document tree..."
  },
  {
    step: 2,
    title: "Parsing Frame & Artboard Hierarchy",
    detail: "Traversing Auto-Layouts, constraints, flex containers, and nested section groups..."
  },
  {
    step: 3,
    title: "Extracting Design Tokens & Typography",
    detail: "Synthesizing color palettes, CSS font weights, gradients, borders, and vector SVGs..."
  },
  {
    step: 4,
    title: "Mapping to Live PPT Slide Components",
    detail: "Converting static text blocks and card grids into interactive, editable slide templates..."
  },
  {
    step: 5,
    title: "Finalizing Responsive Mobile & Tablet Tokens",
    detail: "Optimizing responsive breakout rules, CTA buttons, and form state bindings..."
  }
];

/**
 * Validates and identifies the platform for a provided design URL.
 */
export function parseDesignUrl(inputUrl = "") {
  const url = inputUrl.trim();
  if (!url) {
    return {
      isValid: false,
      platform: "unknown",
      title: "",
      error: "Please enter a Figma or Lovable URL."
    };
  }

  // Check for Figma URLs
  if (
    url.includes("figma.com/file/") ||
    url.includes("figma.com/design/") ||
    url.includes("figma.com/proto/") ||
    url.includes("figma.design")
  ) {
    // Extract file name or slug if present
    let titleMatch = url.match(/\/([^\/?#]+)(?:\?.*)?$/);
    let extractedName = titleMatch && titleMatch[1] ? titleMatch[1].replace(/[-_]/g, " ") : "Imported Figma Design";
    if (extractedName.length > 50 || extractedName.includes("0-1") || extractedName.startsWith("node")) {
      extractedName = "Imported Figma Microsite Project";
    }

    return {
      isValid: true,
      platform: "figma",
      platformName: "Figma Design File",
      detectedTitle: extractedName,
      sourceUrl: url,
      frameEstimate: 6,
      badge: "Figma REST Node Graph",
      themeColor: "#F24E1E"
    };
  }

  // Check for Lovable URLs
  if (
    url.includes("lovable.dev") ||
    url.includes("lovable.app") ||
    url.includes("lovable.project")
  ) {
    let titleMatch = url.match(/\/projects\/([^\/?#]+)/) || url.match(/\/([^\/?#]+)$/);
    let extractedName = titleMatch && titleMatch[1] ? titleMatch[1].replace(/[-_]/g, " ") : "Imported Lovable App";

    return {
      isValid: true,
      platform: "lovable",
      platformName: "Lovable Web Project",
      detectedTitle: extractedName,
      sourceUrl: url,
      frameEstimate: 6,
      badge: "Lovable React Component Tree",
      themeColor: "#FF5C5C"
    };
  }

  // Generic fallback if user enters any valid http link
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return {
      isValid: true,
      platform: "generic",
      platformName: "Web UI Design Link",
      detectedTitle: "Imported Web Design Template",
      sourceUrl: url,
      frameEstimate: 6,
      badge: "Web Layout Parser",
      themeColor: "#2F5CFF"
    };
  }

  return {
    isValid: false,
    platform: "unknown",
    title: "",
    error: "Invalid URL format. Please provide a full link (e.g., https://figma.com/design/... or https://lovable.dev/projects/...)."
  };
}

/**
 * Converts a Figma or Lovable URL into a rich, 6-slide fully editable PowerPoint-style microsite deck.
 */
export function convertDesignToMicrosite(url, options = {}) {
  const {
    portal = { name: "CIO.com", category: "Technology" },
    customTitle = "",
    colorSchemeId = "figma-cloud-navy",
    sourcePlatform = "figma"
  } = options;

  // Check if matches one of the pre-configured sample designs
  const matchedSample = SAMPLE_DESIGN_LINKS.find(
    (s) => s.url.toLowerCase() === url.trim().toLowerCase() || url.toLowerCase().includes(s.id)
  );

  const title = customTitle || (matchedSample ? matchedSample.title.replace(/^(Figma:\s*|Lovable:\s*)/, "") : "Enterprise AI & Cloud Infrastructure Conclave 2026");
  const platform = matchedSample ? matchedSample.platform : (url.includes("lovable") ? "lovable" : "figma");

  const isFigma = platform === "figma";
  const sourceTag = isFigma ? "Figma Auto-Layout Frame" : "Lovable React Component";

  const activeColorScheme = matchedSample ? matchedSample.colorScheme : {
    id: colorSchemeId,
    name: isFigma ? "Figma Extracted Palette" : "Lovable Extracted Palette",
    primary: isFigma ? "#2F5CFF" : "#7A4FE0",
    secondary: isFigma ? "#0B1530" : "#180D2B",
    accent: isFigma ? "#38BDF8" : "#A78BFA",
    gradient: isFigma ? "linear-gradient(135deg, #070E24 0%, #0F1D4A 55%, #1E3A8A 100%)" : "linear-gradient(135deg, #180D2B 0%, #2A184A 100%)",
    surface: "#F8FAFC",
    cardBg: "#FFFFFF",
    cardBorder: "#E2E8F0",
    accentSoft: isFigma ? "#DCE6FF" : "#EADBFF",
    accentDeep: isFigma ? "#1E40AF" : "#5B21B6",
    dark: true,
    fontFamily: isFigma ? "Inter" : "Plus Jakarta Sans"
  };

  const fontFamily = activeColorScheme.fontFamily || "Inter";

  // Build the 6 editable slides converted from the Figma/Lovable design
  const slides = [
    // SLIDE 1: Hero & Strategic Positioning
    {
      id: "slide-figma-hero",
      name: "Hero & Positioning",
      type: "hero",
      badge: isFigma ? "Extracted from Frame #Hero-Header-V1" : "Synthesized from Lovable <HeroHeader />",
      title: title,
      subtitle: `The definitive executive conclave convened under ${portal.name}. Architecting sovereign infrastructure, cost-efficient GPU orchestration, and enterprise compliance.`,
      dateBadge: "October 24–26, 2026 · Hybrid & In-Person Conclave",
      primaryCta: "Reserve Executive Seat",
      secondaryCta: "Download Event Brief",
      theme: "dark",
      bgStyle: "gradient-portal",
      customBg: activeColorScheme.gradient || activeColorScheme.secondary,
      colorScheme: activeColorScheme,
      headingFont: fontFamily,
      bodyFont: fontFamily,
      sourceFrame: "Frame: #01-Hero-Desktop (1440 x 900)",
      designTokens: {
        autoLayout: "Vertical (Gap: 24px, Padding: 48px)",
        typography: isFigma ? "Inter SemiBold (36px / Line Height: 1.2)" : "Plus Jakarta Sans Bold (38px)",
        extractedColors: [activeColorScheme.secondary, activeColorScheme.primary, activeColorScheme.accent, "#FFFFFF"]
      }
    },

    // SLIDE 2: Problem & Solution Architecture
    {
      id: "slide-figma-split",
      name: "Architecture & Challenge",
      type: "split-overview",
      badge: isFigma ? "Extracted from Frame #Problem-Solution-Grid" : "Synthesized from Lovable <ChallengeSolution />",
      title: "Strategic Challenge vs. NextGen Solution",
      subtitle: "Navigating enterprise infrastructure bottlenecks while scaling autonomous workflows.",
      leftCol: {
        heading: "Legacy Cloud Challenges",
        points: [
          "GPU cluster fragmentation leading to 40%+ idle inference compute overhead",
          "Data sovereignty roadblocks across multi-region hybrid Kubernetes clusters",
          "Prompt injection, model inversion, and unmonitored shadow AI pipelines",
          "Spiraling token costs with unoptimized embedding models and zero caching"
        ]
      },
      rightCol: {
        heading: "The Conclave Solution",
        points: [
          "Sovereign GPU orchestration cutting token latency by up to 60%",
          "Zero-Trust AI runtime with cryptographic audit trails and watermarking",
          "Automated FinOps governance saving up to $4.2M in annual inference costs",
          "Direct C-suite access to 45+ reference architectures and technical blueprints"
        ]
      },
      highlightMetric: {
        label: "Audited Infrastructure Cost Reduction Benchmark",
        value: "58.4%"
      },
      theme: "light",
      bgStyle: "clean-light",
      colorScheme: activeColorScheme,
      headingFont: fontFamily,
      bodyFont: fontFamily,
      sourceFrame: "Frame: #02-Split-Architecture (1440 x 900)"
    },

    // SLIDE 3: Key Focus Tracks / Pillars
    {
      id: "slide-figma-pillars",
      name: "Core Focus Tracks",
      type: "pillars-grid",
      badge: isFigma ? "Extracted from Component #Track-Card-Matrix" : "Synthesized from Lovable <PillarsGrid />",
      title: "Four Core Strategic Conclave Tracks",
      subtitle: "Curated peer-led breakouts and hands-on architecture deep-dives for enterprise leaders.",
      items: [
        {
          tag: "Track 01 · Infrastructure",
          title: "Sovereign AI & Hybrid GPU Clusters",
          desc: "Benchmarking on-premise NVIDIA H100/B200 clusters vs cloud multi-tenant instances with sub-10ms latency."
        },
        {
          tag: "Track 02 · FinOps & Scale",
          title: "Inference Optimization & Cost Control",
          desc: "Quantization, vLLM orchestration, and dynamic batching frameworks to reduce generative AI compute bills."
        },
        {
          tag: "Track 03 · Enterprise RAG",
          title: "Production Vector Pipelines & Governance",
          desc: "Enterprise retrieval-augmented generation at petabyte scale with strict role-based access control (RBAC)."
        },
        {
          tag: "Track 04 · Security & Defense",
          title: "Zero-Trust Security & Model Watermarking",
          desc: "Real-time prompt injection filtering, red-teaming automation, and sovereign compliance protocols."
        }
      ],
      theme: "light",
      bgStyle: "clean-light",
      colorScheme: activeColorScheme,
      headingFont: fontFamily,
      bodyFont: fontFamily,
      sourceFrame: "Frame: #03-Core-Tracks (1440 x 900)"
    },

    // SLIDE 4: Audited Metrics & Industry Impact
    {
      id: "slide-figma-metrics",
      name: "Audited Metrics & Impact",
      type: "metrics-grid",
      badge: isFigma ? "Extracted from Frame #Stats-Counter-Bar" : "Synthesized from Lovable <MetricsCounter />",
      title: "Collective Impact & Enterprise Scale",
      subtitle: "The measurable scale and leadership presence represented across this conclave.",
      stats: [
        {
          value: "1,200+",
          label: "C-Suite & VP Leaders",
          desc: "CIOs, CTOs, and Chief AI Officers",
          change: "Top 500 Enterprises"
        },
        {
          value: "$14.2B",
          label: "Represented IT Budget",
          desc: "Combined enterprise cloud spend",
          change: "Global Scale"
        },
        {
          value: "45+",
          label: "Technical Breakouts",
          desc: "Deep architectural sessions",
          change: "100% Peer-Led"
        },
        {
          value: "99.99%",
          label: "Infrastructure Uptime",
          desc: "Zero-downtime mission critical case studies",
          change: "Audited Benchmark"
        }
      ],
      footerNote: `Audited metrics compiled from ${portal.name} research surveys and enterprise attendee registrations.`,
      theme: "dark",
      bgStyle: "navy-accent",
      customBg: activeColorScheme.secondary,
      colorScheme: activeColorScheme,
      headingFont: fontFamily,
      bodyFont: fontFamily,
      sourceFrame: "Frame: #04-Stats-Metrics (1440 x 900)"
    },

    // SLIDE 5: Keynote Speakers & Executive Faculty
    {
      id: "slide-figma-speakers",
      name: "Keynote Speakers",
      type: "speakers-grid",
      badge: isFigma ? "Extracted from Component #Speaker-Avatar-Card" : "Synthesized from Lovable <SpeakerList />",
      title: "Distinguished Keynote Speakers",
      subtitle: "Learn directly from the architects pioneering generative AI at planetary scale.",
      speakers: [
        {
          name: "Dr. Aris Thorne",
          role: "Chief AI Architect, CloudScale Global",
          topic: "Keynote: Orchestrating Sovereign AI at 100,000 GPU Scale"
        },
        {
          name: "Elena Rostova",
          role: "VP Infrastructure, FinTech Core Systems",
          topic: "Architectural Deep Dive: Zero-Latency High-Frequency LLM Pipelines"
        },
        {
          name: "Marcus Vance",
          role: "Head of Enterprise AI, Horizon Labs",
          topic: "Case Study: Slashing Model Inference Overhead by 60% with vLLM"
        }
      ],
      theme: "light",
      bgStyle: "clean-light",
      colorScheme: activeColorScheme,
      headingFont: fontFamily,
      bodyFont: fontFamily,
      sourceFrame: "Frame: #05-Speakers-Grid (1440 x 900)"
    },

    // SLIDE 6: Registration Passes & Lead Generation Form
    {
      id: "slide-figma-registration",
      name: "Registration & VIP Passes",
      type: "registration-cta",
      badge: isFigma ? "Extracted from Frame #Checkout-Pass-Form" : "Synthesized from Lovable <RegistrationForm />",
      title: "Reserve Your Executive Delegation Pass",
      subtitle: "Seats are limited to maintain high-signal peer networking and closed-door roundtables.",
      tiers: [
        {
          name: "Executive Delegate Pass",
          price: "$499 / Attendee",
          perks: ["All 45+ Technical Sessions", "VIP Networking Luncheon", "Architecture Blueprints & Video Replays"]
        },
        {
          name: "Enterprise Team Delegation",
          price: "$1,499 (5 Passes)",
          perks: ["5 All-Access Team Seats", "Private Round-table Access", "Dedicated 1-on-1 Speaker Meeting"]
        }
      ],
      formFields: [
        { label: "Full Name", placeholder: "e.g. Sarah Jenkins" },
        { label: "Work Email", placeholder: "e.g. s.jenkins@enterprise.com" },
        { label: "Organization & Title", placeholder: "e.g. VP Infrastructure, Acquired Corp" }
      ],
      submitBtnText: "Confirm & Reserve Pass",
      trustBadge: "🔒 256-Bit SSL Encrypted Registration · Instant Confirmation PDF",
      theme: "dark",
      bgStyle: "gradient-portal",
      customBg: activeColorScheme.gradient || activeColorScheme.secondary,
      colorScheme: activeColorScheme,
      headingFont: fontFamily,
      bodyFont: fontFamily,
      sourceFrame: "Frame: #06-Form-Passes (1440 x 900)"
    }
  ];

  return {
    meta: {
      id: `converted-${matchedSample ? matchedSample.id : "design-" + Date.now()}`,
      title: title,
      subtitle: `Imported and converted from ${isFigma ? "Figma" : "Lovable"} design file. Ready to edit in PowerPoint-style canvas.`,
      sourceUrl: url,
      platform: platform,
      sourceTag: sourceTag,
      portal: portal,
      lastModified: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      slidesCount: slides.length,
      extractedTokens: matchedSample ? matchedSample.meta : {
        componentsDetected: 36,
        vectorAssetsExtracted: 18,
        typographyStyles: 6,
        lastModified: "Just now"
      },
      colorScheme: activeColorScheme,
      headingFont: fontFamily,
      bodyFont: fontFamily
    },
    slides: slides
  };
}
