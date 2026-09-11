// AI Prompt-to-Microsite Generation Engine & Design Specification Synthesizer

export const SAMPLE_BRIEFS = [
  {
    id: "ai-cloud-summit",
    title: "Enterprise AI & Cloud Infrastructure Summit 2026",
    category: "Technology",
    shortDesc: "Annual leadership summit on generative AI infrastructure, edge compute, and enterprise LLM deployment.",
    brief: `We need a high-impact 6-slide microsite for our flagship "Enterprise AI & Cloud Infrastructure Summit 2026", hosted under CIO.com. 
The summit focuses on generative AI at scale, sovereign cloud architecture, cost-efficient GPU orchestration, and enterprise security. 
Target audience: CIOs, CTOs, VP of Engineering, and Cloud Architects.
Key Highlights:
- 1,200+ Enterprise Leaders attending
- 45+ Keynotes & Technical Breakouts
- 99.9% Infrastructure uptime case studies
- $14.2B collective cloud budget represented
Key Pillars:
1. Sovereign AI Infrastructure: On-premise vs hybrid GPU clusters and latency optimization.
2. Enterprise LLM Fine-Tuning: RAG pipelines, vector databases, and governance frameworks.
3. FinOps & GPU Cost Efficiency: Slashing model inference overhead by up to 60%.
4. Zero-Trust Security for AI: Model watermarking, prompt injection defense, and compliance.
Featured Speakers:
- Dr. Aris Thorne, Chief AI Architect at CloudScale Global
- Elena Rostova, VP Infrastructure at FinTech Core
- Marcus Vance, Head of Enterprise AI at Horizon Labs
Registration: Includes VIP executive passes, hands-on lab access, and networking dinners. Early bird discount of 25% valid until Oct 15.`
  },
  {
    id: "bfsi-fintech-forum",
    title: "NextGen BFSI & Digital Banking Conclave",
    category: "Finance",
    shortDesc: "Executive forum exploring real-time payment rails, algorithmic compliance, and quantum-safe banking.",
    brief: `Create an executive 6-slide microsite for the "NextGen BFSI & Digital Banking Conclave 2026" under the BFSI portal.
Targeting C-suite banking leaders, CFOs, Risk Officers, and Fintech Founders.
Theme: Accelerating autonomous banking, CBDC adoption, and instant cross-border liquidity.
Key Metrics:
- $3.8T in annual transaction volume represented
- 250+ Banking institutions & regulators
- 4.8x faster fraud detection benchmarks
- 40+ Policy & Compliance keynotes
Core Tracks:
1. Real-Time CBDC & Liquidity: Programmable money and ISO 20022 compliance.
2. AI Fraud Defense: Sub-millisecond graph analytics for transaction screening.
3. Open Banking & API Ecosystems: Monetizing embedded finance and BaaS platforms.
4. Quantum-Resistant Cryptography: Securing core ledgers against post-quantum threats.
Key Speakers:
- Priya Nair, Chief Risk Officer at Global Reserve Bank
- Thomas Sterling, Managing Director at Apex Capital
- Sarah Jenkins, Head of Digital Currency at FedTech Solutions
Call to Action: Reserve an executive delegation seat or register for closed-door regulatory roundtables.`
  },
  {
    id: "healthtech-innovations",
    title: "Global HealthTech & Life Sciences Forum",
    category: "Healthcare",
    shortDesc: "Pioneering clinical AI, precision therapeutics, and decentralized patient care ecosystems.",
    brief: `Build a 6-slide microsite for the "Global HealthTech & Life Sciences Forum 2026" on Healthworld.com.
Focus: Accelerating drug discovery through foundation bio-models, smart hospital automation, and remote telemedicine.
Target Audience: Hospital CEOs, Chief Medical Officers, Biotech founders, and clinical research heads.
Core Statistics:
- 850+ Clinical Leaders & Researchers
- 120+ Biotech Case Studies
- 72% Acceleration in trial phase matching
- 35 Global Health Ministries represented
Key Pillars:
1. Foundation Models in Oncology: Accelerating molecule screening from years to weeks.
2. Connected Health & IoMT: Real-time biometric streaming and smart ICU monitoring.
3. Decentralized Clinical Trials: Privacy-preserving federated patient recruitment.
4. Regulatory Fast-Track: FDA & EMA compliant clinical AI validation frameworks.
Keynote Speakers:
- Dr. Maya Lin, Director of Computational Biology at BioGenius
- Dr. Arthur Sterling, VP Clinical Innovation at HealthFirst
- Claire DuPont, Chief Medical Officer at NeuroVance
Call to Action: Register for clinical accreditation credits and access exclusive research whitepapers.`
  },
  {
    id: "saas-growth-playbook",
    title: "B2B SaaS Growth & Revenue Engine 2026",
    category: "Business",
    shortDesc: "The premier masterclass on product-led sales, NRR expansion, and AI-driven go-to-market engines.",
    brief: `We need a high-converting 6-slide microsite for the "B2B SaaS Growth & Revenue Engine 2026" under BrandEquity.com.
Audience: SaaS Founders, CROs, CMOs, and VPs of Growth.
Goal: Drive paid registrations for our 2-day virtual intensive masterclass and networking sprint.
Key Numbers:
- 3,500+ B2B SaaS Leaders registered
- 135% Average Net Retention Rate among alumni
- $500M+ Combined ARR from mentor companies
- 30+ Tactical GTM frameworks & battle-tested spreadsheets
Masterclass Modules:
1. Product-Led Sales (PLS) Conversion: Bridging freemium usage into multi-seat enterprise deals.
2. AI-Powered Outbound Systems: 5x pipeline generation with automated personalized research.
3. Pricing & Packaging Overhauls: Usage-based tiers and value metric design.
4. Retention Architecture: Reducing gross churn below 0.5% monthly with predictive CS signals.
Mentors & Speakers:
- Jordan Blake, CRO at HyperScale SaaS (scaled $10M to $100M ARR)
- Rachel Kim, VP Growth Marketing at FlowMetrics
- Alex Morgan, Founder & Managing Partner at GTM Ventures
CTA: Claim Early-Bird Masterclass Pass ($399) or Enterprise Team Bundle (5 seats for $1,499).`
  },
  {
    id: "ev-clean-mobility",
    title: "Clean Mobility & NextGen EV Expo",
    category: "Business",
    shortDesc: "Exploring solid-state battery tech, charging grid architecture, and autonomous fleet intelligence.",
    brief: `Create a polished 6-slide microsite for the "Clean Mobility & NextGen EV Expo 2026" on Auto.
Theme: The next frontier in battery chemistry, megawatt charging infrastructure, and V2G energy arbitrage.
Audience: Automotive OEMs, Battery cell manufacturers, Fleet managers, and City urban planners.
Key Data Points:
- 500+ Exhibiting Mobility Brands
- 15,000+ Industry Attendees
- 1.2M Sq.Ft of Live Vehicle Testing Tracks
- 80+ Technical Whitepaper Presentations
Showcase Pillars:
1. Solid-State Chemistry: Commercialization milestones and energy density breakthroughs beyond 450 Wh/kg.
2. Megawatt Commercial Charging: MCS standards for heavy-duty electric trucks and depot hubs.
3. Software-Defined Vehicle (SDV) OS: Over-the-air firmware, zonal controllers, and autonomous compute.
4. Circular Battery Recycling: 95% hydrometallurgical recovery rates for lithium and cobalt.
Keynote Speakers:
- Vikram Singhania, CTO at VoltMotors Global
- Dr. Sabine Weber, Head of Battery Materials at EuroElectrix
- Kenji Takahashi, Chief Engineer at Apex Mobility
Call to Action: Register for attendee pass, schedule exhibitor booth demo, or book media accreditation.`
  }
];

export const TONE_PRESETS = [
  { id: "executive", name: "Executive & Authoritative", tag: "C-Suite Focus", desc: "Crisp, data-backed, polished leadership tone." },
  { id: "dynamic", name: "High-Energy & Conversion", tag: "Action Driven", desc: "Urgent CTAs, bold stats, vibrant contrast." },
  { id: "editorial", name: "Editorial & Thought Leadership", tag: "Insight Led", desc: "Deep analytical framing with serif typography." },
  { id: "tech", name: "Modern Cyber & Deep Tech", tag: "Innovation", desc: "Sleek dark mode accents, technical taxonomy." }
];

export const COLOR_SCHEMES = [
  {
    id: "portal-navy",
    name: "Sovereign Navy & Cyber Azure",
    primary: "#2563EB",
    secondary: "#0B1530",
    accent: "#38BDF8",
    gradient: "linear-gradient(135deg, #070E24 0%, #0F1D4A 55%, #1E3A8A 100%)",
    surface: "#F8FAFC",
    cardBg: "#FFFFFF",
    cardBorder: "#E2E8F0",
    accentSoft: "#DBEAFE",
    accentDeep: "#1E40AF",
    heroStyle: "cyber-grid",
    dark: false
  },
  {
    id: "ev-cyber-dark",
    name: "Futuristic EV & Emerald Matrix (Dark)",
    primary: "#10B981",
    secondary: "#04140F",
    accent: "#34D399",
    gradient: "linear-gradient(135deg, #02110D 0%, #06281E 55%, #064E3B 100%)",
    surface: "#082119",
    cardBg: "#0B2E23",
    cardBorder: "#134E3C",
    accentSoft: "rgba(16, 185, 129, 0.2)",
    accentDeep: "#34D399",
    heroStyle: "cyber-matrix",
    dark: true
  },
  {
    id: "deep-midnight",
    name: "Midnight Cyber Matrix (Dark)",
    primary: "#38BDF8",
    secondary: "#070D1F",
    accent: "#F43F5E",
    gradient: "linear-gradient(135deg, #030712 0%, #0B1226 50%, #131F3F 100%)",
    surface: "#0B1226",
    cardBg: "#131F3F",
    cardBorder: "#1E293B",
    accentSoft: "rgba(56, 189, 248, 0.2)",
    accentDeep: "#38BDF8",
    heroStyle: "cyber-matrix",
    dark: true
  },
  {
    id: "emerald-growth",
    name: "Emerald Wealth & FinTech Mint",
    primary: "#0D9488",
    secondary: "#042F2E",
    accent: "#F59E0B",
    gradient: "linear-gradient(135deg, #02241E 0%, #044338 55%, #0F766E 100%)",
    surface: "#F0FDF4",
    cardBg: "#FFFFFF",
    cardBorder: "#CCFBF1",
    accentSoft: "#CCFBF1",
    accentDeep: "#0F766E",
    heroStyle: "ledger-clean",
    dark: false
  },
  {
    id: "royal-purple",
    name: "HyperScale Purple & Sunset Amber",
    primary: "#7C3AED",
    secondary: "#2E1065",
    accent: "#F59E0B",
    gradient: "linear-gradient(135deg, #1E0847 0%, #431407 0%, #3B0764 50%, #6B21A8 100%)",
    surface: "#FAF5FF",
    cardBg: "#FFFFFF",
    cardBorder: "#E9D5FF",
    accentSoft: "#F3E8FF",
    accentDeep: "#6B21A8",
    heroStyle: "growth-gradient",
    dark: false
  },
  {
    id: "clinical-teal",
    name: "Clinical Teal & BioTech Cyan",
    primary: "#0891B2",
    secondary: "#083344",
    accent: "#10B981",
    gradient: "linear-gradient(135deg, #04202C 0%, #083344 50%, #0E7490 100%)",
    surface: "#ECFEFF",
    cardBg: "#FFFFFF",
    cardBorder: "#CFFAFE",
    accentSoft: "#CFFAFE",
    accentDeep: "#0E7490",
    heroStyle: "clinical-precision",
    dark: false
  },
  {
    id: "clean-mobility",
    name: "Clean Mobility & EV Emerald",
    primary: "#059669",
    secondary: "#022C22",
    accent: "#10B981",
    gradient: "linear-gradient(135deg, #011E17 0%, #064E3B 55%, #047857 100%)",
    surface: "#F0FDF4",
    cardBg: "#FFFFFF",
    cardBorder: "#A7F3D0",
    accentSoft: "#D1FAE5",
    accentDeep: "#047857",
    heroStyle: "mobility-clean",
    dark: false
  },
  {
    id: "crimson-bold",
    name: "Crimson Luxury & Brand Coral",
    primary: "#E11D48",
    secondary: "#4C0519",
    accent: "#D97706",
    gradient: "linear-gradient(135deg, #2E030F 0%, #4C0519 50%, #881337 100%)",
    surface: "#FFF1F2",
    cardBg: "#FFFFFF",
    cardBorder: "#FECDD3",
    accentSoft: "#FFE4E6",
    accentDeep: "#9F1239",
    heroStyle: "editorial-luxury",
    dark: false
  }
];

/* -----------------------------------------------------------------
   AI PROMPT-TO-MICROSITE SPECIFICATION SYNTHESIZER
   Translates any plain-text or conversational prompt into a complete
   Microsite Design Specification JSON.
----------------------------------------------------------------- */
export function generateMicrositeDesignSpec(promptText = "", options = {}) {
  const text = (promptText || "").trim();
  const lower = text.toLowerCase();

  // 1. INFER THEME & VISUAL STYLE (Dark vs Light, Cyber vs Editorial)
  const isDarkRequested = Boolean(
    lower.match(/\b(dark|dark mode|black|midnight|cyber|neon|futuristic|matrix|night|dark theme)\b/)
  );
  
  // 2. INFER INDUSTRY & PORTAL
  let portalName = "CIO.com";
  let portalCategory = "Technology";
  let industry = "Enterprise Technology & AI";

  if (lower.match(/\b(ev|electric vehicle|mobility|automotive|battery|fleet|charging|vehicle|charging hub|tesla|motors|oem)\b/)) {
    portalName = "Auto";
    portalCategory = "Business";
    industry = "Clean Mobility & EV Infrastructure";
  } else if (lower.match(/\b(bfsi|bank|banking|fintech|cfo|wealth|cbdc|payment|fraud|treasury|liquidity|crypto|ledger)\b/)) {
    portalName = "BFSI";
    portalCategory = "Finance";
    industry = "Digital Banking & FinTech Architecture";
  } else if (lower.match(/\b(health|hospital|clinical|biotech|medical|pharma|patient|oncology|doctor|therapeutics|iomt)\b/)) {
    portalName = "Healthworld.com";
    portalCategory = "Healthcare";
    industry = "Clinical AI & Precision Life Sciences";
  } else if (lower.match(/\b(saas|arr|nrr|crm|gtm|pipeline|churn|product.led|growth marketing|marketing|brand|d2c)\b/)) {
    portalName = "BrandEquity.com";
    portalCategory = "Business";
    industry = "B2B SaaS Growth & Modern Brand Strategy";
  } else if (lower.match(/\b(retail|fashion|consumer|ecommerce|luxury|cmo|agency|advertising|shopping)\b/)) {
    portalName = "Retail.com";
    portalCategory = "Business";
    industry = "Omnichannel Retail & Consumer Commerce";
  } else if (lower.match(/\b(hr|human resource|talent|workforce|people|employee|hiring|recruitment|workplace)\b/)) {
    portalName = "HRWorld";
    portalCategory = "Business";
    industry = "Workforce Transformation & Talent Strategy";
  } else if (lower.match(/\b(startup|founder|venture|vc|fundraising|seed|series a|incubator)\b/)) {
    portalName = "Startup.com";
    portalCategory = "Business";
    industry = "Venture Capital & High-Growth Startups";
  } else if (lower.match(/\b(energy|power|solar|sustainability|esg|climate|green energy|grid)\b/)) {
    portalName = "Energyworld.com";
    portalCategory = "Business";
    industry = "Clean Energy & Grid Modernization";
  }

  // 3. INFER MICROSITE TYPE & OBJECTIVE
  let micrositeType = "ip";
  let objective = "Showcase thought leadership, technical benchmarks, and industry authority.";

  if (lower.match(/\b(lead gen|lead.generation|capture|register|rsvp|form|convert|early bird|book|test drive|schedule|contact)\b/)) {
    micrositeType = "leadgen";
    objective = "High-conversion lead capture, executive pass reservations, and VIP inquiry acquisition.";
  } else if (lower.match(/\b(client|sponsor|brand|product launch|showcase|solution|commercial|enterprise customer)\b/)) {
    micrositeType = "client";
    objective = "Enterprise client conversion, product validation, and stakeholder alignment.";
  }

  // 4. INFER TARGET AUDIENCE
  let audience = "C-Level Executives, Vice Presidents of Technology, and Enterprise Decision Makers";
  if (lower.match(/enterprise customer/)) {
    audience = "Enterprise Fleet Operators, Procurement Directors, and Infrastructure Heads";
  } else if (industry.includes("EV") || industry.includes("Mobility")) {
    audience = "Automotive OEMs, Fleet Managers, Depot Operators, and City Planners";
  } else if (industry.includes("Banking") || industry.includes("FinTech")) {
    audience = "Chief Financial Officers, Risk Officers, Digital Banking Heads, and Regulators";
  } else if (industry.includes("Healthcare")) {
    audience = "Hospital CEOs, Chief Medical Officers, Biotech Researchers, and Clinical Heads";
  } else if (industry.includes("SaaS")) {
    audience = "B2B SaaS Founders, Chief Revenue Officers, and Growth Marketing Leaders";
  }

  // 5. INFER TONE & VISUAL PERSONALITY
  let tone = "executive";
  let visualStyle = isDarkRequested ? "Dark Futuristic & Cyber Neon" : "Modern Enterprise & High Authority";

  if (lower.match(/\b(futuristic|cyber|high tech|deep tech|modern)\b/)) {
    tone = "tech";
    visualStyle = "Futuristic Cyber Matrix with glowing accent nodes & dark surface telemetry";
  } else if (lower.match(/\b(urgent|conversion|high-energy|bold|fast)\b/)) {
    tone = "dynamic";
    visualStyle = "High-Contrast Vibrant Action with prominent stats and bold CTAs";
  } else if (lower.match(/\b(editorial|heritage|analytical|report|whitepaper)\b/)) {
    tone = "editorial";
    visualStyle = "Refined Editorial Heritage with serif typography and newsroom authority";
  }

  // 6. INFER COLOR SCHEME
  let selectedSchemeId = "portal-navy";
  if (isDarkRequested) {
    if (industry.includes("EV") || industry.includes("Mobility") || lower.match(/green|emerald/)) {
      selectedSchemeId = "ev-cyber-dark";
    } else {
      selectedSchemeId = "deep-midnight";
    }
  } else {
    if (industry.includes("Banking") || industry.includes("FinTech")) {
      selectedSchemeId = "emerald-growth";
    } else if (industry.includes("Healthcare")) {
      selectedSchemeId = "clinical-teal";
    } else if (industry.includes("SaaS")) {
      selectedSchemeId = "royal-purple";
    } else if (industry.includes("EV") || industry.includes("Mobility")) {
      selectedSchemeId = "clean-mobility";
    } else if (industry.includes("Retail") || industry.includes("Brand")) {
      selectedSchemeId = "crimson-bold";
    } else {
      selectedSchemeId = "portal-navy";
    }
  }

  if (options.colorSchemeId) {
    selectedSchemeId = options.colorSchemeId;
  }

  const colorScheme = COLOR_SCHEMES.find(c => c.id === selectedSchemeId) || COLOR_SCHEMES[0];

  // 7. INFER TYPOGRAPHY
  let typography = {
    fontLabel: tone === "tech" ? "Space Grotesk + Inter" : tone === "editorial" ? "Playfair Display + Inter" : "Outfit + Inter",
    headingFont: tone === "tech" ? "'Space Grotesk', sans-serif" : tone === "editorial" ? "'Playfair Display', Georgia, serif" : "'Outfit', sans-serif",
    bodyFont: "'Inter', sans-serif"
  };

  // 8. INFER DESIRED SECTIONS & ORDER FROM PROMPT INTENT
  const desiredSections = ["hero"];

  // Check what components were requested or make sense
  const hasProductHighlights = Boolean(lower.match(/\b(product|highlight|feature|specs|battery|telemetry|showcase|platform)\b/));
  const hasStatistics = Boolean(lower.match(/\b(stat|statistic|metric|number|data|benchmark|kpi)\b/));
  const hasTestimonials = Boolean(lower.match(/\b(testimonial|review|customer story|client story|quote|feedback|social proof)\b/));
  const hasFormOrLeadGen = Boolean(lower.match(/\b(form|lead|lead-generation|lead generation|rsvp|register|pass|signup|contact|demo)\b/));
  const hasSpeakersOrFaculty = Boolean(lower.match(/\b(speaker|keynote|panelist|expert|faculty|mentor)\b/));
  const hasAgenda = Boolean(lower.match(/\b(agenda|schedule|program|timeline|day 1|track)\b/));
  const hasFAQ = Boolean(lower.match(/\b(faq|question|help|support)\b/));

  // Compose dynamic section list
  if (hasProductHighlights) {
    desiredSections.push("product-highlights");
  } else {
    desiredSections.push("pillars-grid");
  }

  desiredSections.push("split-overview");

  if (hasStatistics || desiredSections.length < 5) {
    desiredSections.push("metrics-grid");
  }

  if (hasTestimonials) {
    desiredSections.push("testimonials-grid");
  } else if (hasSpeakersOrFaculty) {
    desiredSections.push("speakers-grid");
  } else {
    desiredSections.push("testimonials-grid"); // default high-trust social proof
  }

  if (hasAgenda && desiredSections.length < 8) {
    desiredSections.push("agenda-timeline");
  }

  if (hasFAQ && desiredSections.length < 8) {
    desiredSections.push("faq-accordion");
  }

  if (hasFormOrLeadGen || micrositeType === "leadgen" || desiredSections.length < 6) {
    desiredSections.push("registration-cta");
  }

  // Deduplicate and ensure at least 6 sections
  const uniqueSections = Array.from(new Set(desiredSections));
  while (uniqueSections.length < (options.pageCount || 6)) {
    if (!uniqueSections.includes("metrics-grid")) uniqueSections.splice(3, 0, "metrics-grid");
    else if (!uniqueSections.includes("pillars-grid")) uniqueSections.splice(2, 0, "pillars-grid");
    else if (!uniqueSections.includes("registration-cta")) uniqueSections.push("registration-cta");
    else if (!uniqueSections.includes("faq-accordion")) uniqueSections.push("faq-accordion");
    else break;
  }

  // 9. EXTRACT / INFER TITLE & SUBTITLE
  let title = options.customTitle || "";
  if (!title) {
    const titleMatch = text.match(/(?:title|microsite for|create an?|build an?)[:\s"]+([^"\n\r.]{6,60})/i);
    if (titleMatch && titleMatch[1] && !titleMatch[1].toLowerCase().includes("microsite")) {
      title = titleMatch[1].trim();
    } else {
      if (industry.includes("EV")) title = "NextGen Clean Mobility & Enterprise EV Fleet 2026";
      else if (industry.includes("Banking")) title = "Autonomous Banking & Real-Time Liquidity Conclave 2026";
      else if (industry.includes("Healthcare")) title = "Global Clinical AI & Precision Health Summit 2026";
      else if (industry.includes("SaaS")) title = "B2B SaaS Growth & Enterprise Revenue Engine 2026";
      else title = `${portalName} Flagship Innovation Summit 2026`;
    }
  }

  let subtitle = "Accelerating enterprise transformation with sovereign architecture, audited security, and high-velocity execution.";
  if (industry.includes("EV")) {
    subtitle = "Deploying commercial solid-state battery tech, megawatt depot charging grids, and autonomous fleet intelligence.";
  } else if (industry.includes("Banking")) {
    subtitle = "Scaling programmable CBDC rails, sub-millisecond fraud defense, and quantum-safe core ledgers.";
  } else if (industry.includes("Healthcare")) {
    subtitle = "Accelerating drug candidate discovery from years to weeks with foundation bio-models and IoMT patient ecosystems.";
  }

  return {
    micrositeType: micrositeType.toUpperCase(),
    portal: portalName,
    portalCategory: portalCategory,
    industry: industry,
    audience: audience,
    objective: objective,
    tone: tone,
    visualStyle: visualStyle,
    colorPalette: colorScheme,
    typography: typography,
    sections: uniqueSections,
    components: [
      "Bento Grid Hero Header",
      "Dynamic Product Highlight Telemetry",
      "Challenge vs Strategic Solution Matrix",
      "4-Quad Performance Metric Counters",
      "Executive Testimonials & Social Proof Cards",
      "Interactive Enterprise Lead Capture & VIP Pass Box"
    ],
    layout: {
      gridMode: "bento-balanced",
      spacing: "comfortable-wide",
      borderRadius: "16px",
      cardStyle: isDarkRequested ? "glassmorphic-dark" : "clean-elevation"
    },
    contentDirection: {
      leadProposition: title,
      supportingSubtitle: subtitle,
      primaryCTA: industry.includes("EV") ? "Schedule Enterprise Fleet Pilot" : "Reserve Executive Seat",
      secondaryCTA: "Download Architectural Brief"
    },
    imageDirection: {
      artStyle: isDarkRequested ? "Futuristic dark mode 3D render with glowing neon edge-lighting" : "Clean modern editorial photography with high contrast",
      aspectRatio: "16:9"
    },
    interactionDirection: {
      hoverEffects: "Subtle glow ring & smooth -2px translateY elevation",
      scrollAnimation: "Staggered fade-up viewport observer"
    },
    responsiveRules: {
      mobileStack: true,
      tabletColumns: 2,
      desktopColumns: 3
    }
  };
}

// Master auto-detection helper: returns portal, tone, colorSchemeId, micrositeType and full designSpec
export function autoDetectFromBrief(text = "") {
  const spec = generateMicrositeDesignSpec(text);
  return {
    portal: { name: spec.portal, category: spec.portalCategory },
    tone: spec.tone,
    colorSchemeId: spec.colorPalette.id,
    micrositeType: spec.micrositeType.toLowerCase(),
    designSpec: spec
  };
}

// Helper to intelligently detect color scheme from content keywords
export function detectColorSchemeFromBrief(text = "", portalCategory = "") {
  const spec = generateMicrositeDesignSpec(text, { portal: { category: portalCategory } });
  return spec.colorPalette.id;
}

// Generates the complete, rich PPT slide deck based on the AI Design Specification
export function generateMicrositeFromBrief(briefText, options = {}) {
  const spec = generateMicrositeDesignSpec(briefText, options);
  const { portal: portalName, colorPalette: colorScheme, typography, contentDirection } = spec;

  const text = (briefText || "").trim();
  const title = options.customTitle || contentDirection.leadProposition;
  const subtitle = contentDirection.supportingSubtitle;

  // 1. EXTRACT OR GENERATE STATISTICS
  const stats = [];
  const statRegex = /([$€£]?\d+(?:\.\d+)?(?:k|m|b|t|%|\+|x)?)\s+([a-zA-Z\s]{4,35})/gi;
  let match;
  const seenStats = new Set();
  while ((match = statRegex.exec(text)) !== null && stats.length < 4) {
    const num = match[1].trim();
    const label = match[2].trim();
    if (!seenStats.has(num) && num.length > 1) {
      seenStats.add(num);
      stats.push({
        value: num,
        label: label.charAt(0).toUpperCase() + label.slice(1),
        change: "+38% YoY",
        desc: "Audited enterprise benchmark across participating global fleets & organizations."
      });
    }
  }

  const defaultStats = spec.industry.includes("EV") ? [
    { value: "450+ Wh/kg", label: "Solid-State Energy Density", change: "Breakthrough", desc: "Next-gen battery cell efficiency benchmark." },
    { value: "1.2M+", label: "Fleet Telemetry Miles", change: "Audited", desc: "Live zero-emission commercial operations data." },
    { value: "60% Cut", label: "Depot OPEX Reduction", change: "Proven", desc: "Slashing charging and maintenance overhead." },
    { value: "99.98%", label: "Grid Uptime Benchmark", change: "Mission-Critical", desc: "Megawatt commercial charging hub reliability." }
  ] : [
    { value: "1,500+", label: "Executive Attendees", change: "+34% YoY", desc: "C-level leaders & strategic decision makers from Forbes 2000." },
    { value: "$8.4B+", label: "Represented Enterprise Capital", change: "Top Tier", desc: "Collective annual technology & innovation investment scale." },
    { value: "45+", label: "Keynotes & Deep-Dive Sessions", change: "4 Tracks", desc: "Architectural playbooks, live case analyses, and roadmaps." },
    { value: "98.4%", label: "Satisfaction Benchmark", change: "Industry Best", desc: "Alumni satisfaction score from previous cohorts." }
  ];

  while (stats.length < 4) {
    stats.push(defaultStats[stats.length]);
  }

  // 2. EXTRACT OR GENERATE PRODUCT HIGHLIGHTS & PILLARS
  const productHighlights = spec.industry.includes("EV") ? [
    { id: "feat-1", tag: "Battery Tech", title: "Commercial Solid-State Chemistry", desc: "450 Wh/kg silicon-anode density with sub-10 minute megawatt fast charge cycle.", icon: "Sparkles", metric: "450 Wh/kg" },
    { id: "feat-2", tag: "Charging Grid", title: "MCS Megawatt Fleet Depots", desc: "3.75 MW peak charging output designed specifically for heavy-duty commercial freight.", icon: "Zap", metric: "3.75 MW" },
    { id: "feat-3", tag: "Autonomous OS", title: "Zonal Compute & Fleet Telemetry", desc: "Over-the-air predictive maintenance, digital twin thermal management, and route optimization.", icon: "Layers", metric: "Sub-5ms" },
    { id: "feat-4", tag: "Circular ESG", title: "95% Hydrometallurgical Recycling", desc: "Closed-loop supply chain recovering 95% of active lithium, nickel, and cobalt.", icon: "ShieldCheck", metric: "95% Recovery" }
  ] : [
    { id: "feat-1", tag: "Architecture", title: "Sovereign AI Infrastructure", desc: "High-density hybrid GPU orchestration and sub-millisecond edge model inference.", icon: "Layers", metric: "3.4x Faster" },
    { id: "feat-2", tag: "Intelligence", title: "Enterprise RAG & Fine-Tuning", desc: "Continuous vector retrieval pipelines with strict governance and hallucination guards.", icon: "Sparkles", metric: "99.9% Reliable" },
    { id: "feat-3", tag: "Security", title: "Zero-Trust Model Watermarking", desc: "Cryptographic prompt injection defense and automated compliance telemetry.", icon: "ShieldCheck", metric: "Zero-Trust" },
    { id: "feat-4", tag: "Efficiency", title: "FinOps Inference Optimization", desc: "Slashing compute overhead by 60% with dynamic memory quantizing and batching.", icon: "BarChart3", metric: "60% Saved" }
  ];

  // 3. EXTRACT OR GENERATE TESTIMONIALS
  const testimonials = spec.industry.includes("EV") ? [
    {
      id: "test-1",
      quote: "Migrating our long-haul freight network to this clean mobility architecture slashed our operational cost by 42% in the first quarter alone.",
      author: "Marcus Vance",
      title: "VP Logistics & Fleet Operations",
      company: "Apex Global Cargo",
      rating: 5,
      metricHighlight: "42% OPEX Cut"
    },
    {
      id: "test-2",
      quote: "The megawatt depot charging infrastructure solved our turnaround bottleneck. Trucks charge in minutes with zero thermal degradation.",
      author: "Elena Rostova",
      title: "Chief Technology Officer",
      company: "EuroMobility Logistics",
      rating: 5,
      metricHighlight: "10-Min Fast Charge"
    },
    {
      id: "test-3",
      quote: "The telemetry dashboard gives us real-time battery health prediction across 1,200 vehicles with 99.98% uptime accuracy.",
      author: "David K. Chen",
      title: "Director of Enterprise Infrastructure",
      company: "Nordic Express",
      rating: 5,
      metricHighlight: "99.98% Fleet Uptime"
    }
  ] : [
    {
      id: "test-1",
      quote: "The most valuable executive conclave of the year. The reference architectures shared here became our company's AI blueprint.",
      author: "Sarah Jenkins",
      title: "Chief Information Officer",
      company: "Fortune 100 Financial",
      rating: 5,
      metricHighlight: "Industry Standard"
    },
    {
      id: "test-2",
      quote: "Actionable, candid, and high-density. We resolved our multi-region sovereign data mesh challenges within 2 weeks of the summit.",
      author: "Dr. Aris Thorne",
      title: "Chief AI Architect",
      company: "CloudScale Global",
      rating: 5,
      metricHighlight: "Immediate ROI"
    },
    {
      id: "test-3",
      quote: "Unmatched networking with regulatory architects and peer CTOs who are actually shipping generative models at enterprise scale.",
      author: "Thomas Sterling",
      title: "Managing Director",
      company: "Apex Capital Ventures",
      rating: 5,
      metricHighlight: "Verified Network"
    }
  ];

  // 4. EXTRACT OR GENERATE SPEAKERS
  const speakers = [
    { id: "spk-1", name: "Dr. Marcus Vance", role: "VP Systems Architecture at Horizon Labs", company: "Horizon Labs", topic: "Keynote: Autonomous Infrastructure & AI Scalability" },
    { id: "spk-2", name: "Elena Rostova", role: "Chief Technology Officer at CloudScale Global", company: "CloudScale Global", topic: "Executive Panel: Building Zero-Trust Modern Systems" },
    { id: "spk-3", name: "David K. Chen", role: "Head of Engineering at Apex Systems", company: "Apex Systems", topic: "Fireside Chat: Slashing Latency and Operational Overhead" }
  ];

  // 5. ASSEMBLE SLIDES BASED ON ORDER SPECIFIED IN DESIGN SPEC
  const slides = [];

  spec.sections.forEach((secType) => {
    if (secType === "hero") {
      slides.push({
        id: "slide-hero",
        type: "hero",
        name: "Hero & Keynote",
        badge: `${portalName.toUpperCase()} FLAGSHIP INITIATIVE`,
        title: title,
        subtitle: subtitle,
        dateBadge: "2026 EDITION · ENTERPRISE ACCREDITED",
        primaryCta: contentDirection.primaryCTA,
        secondaryCta: contentDirection.secondaryCTA,
        kicker: spec.industry.toUpperCase(),
        tags: [spec.industry.split(" ")[0], "Enterprise", spec.tone, "Leadership"],
        layoutVariant: colorScheme.dark ? "bento-hero" : "centered-classic",
        bgStyle: "gradient-portal",
        colorScheme: colorScheme,
        headingFont: typography.headingFont,
        bodyFont: typography.bodyFont
      });
    } else if (secType === "product-highlights") {
      slides.push({
        id: "slide-product-highlights",
        type: "product-highlights",
        name: "Product Highlights",
        badge: "CORE CAPABILITIES & ARCHITECTURE",
        title: spec.industry.includes("EV") ? "Engineered for Extreme Enterprise Scale" : "High-Velocity Architecture & Intelligence Rails",
        subtitle: `Explore the breakthrough specifications, telemetry modules, and infrastructure standards powering the next era.`,
        items: productHighlights,
        ctaText: "Explore Technical Whitepaper",
        bgStyle: colorScheme.dark ? "navy-accent" : "subtle-blue",
        colorScheme: colorScheme,
        headingFont: typography.headingFont,
        bodyFont: typography.bodyFont
      });
    } else if (secType === "pillars-grid") {
      slides.push({
        id: "slide-pillars",
        type: "pillars-grid",
        name: "Core Focus Tracks",
        badge: "STRATEGIC PILLARS",
        title: "Four Dedicated Streams of High-Impact Transformation",
        subtitle: `Structured into comprehensive tracks tailored for executive decision makers and technical architects.`,
        items: productHighlights.map((p, idx) => ({
          id: `pillar-${idx+1}`,
          title: p.title,
          desc: p.desc,
          tag: `Track 0${idx+1}`,
          icon: p.icon
        })),
        bgStyle: "clean-light",
        colorScheme: colorScheme,
        headingFont: typography.headingFont,
        bodyFont: typography.bodyFont
      });
    } else if (secType === "split-overview") {
      slides.push({
        id: "slide-overview",
        type: "split-overview",
        name: "Overview & Comparison",
        badge: "STRATEGIC IMPERATIVE",
        title: spec.industry.includes("EV") ? "Legacy Fleet Friction vs Autonomous Zero-Emission Scale" : "Navigating the Next Frontier in Enterprise Transformation",
        subtitle: `How leading organizations are decoupling legacy overhead and deploying modern architectures across global operations.`,
        leftCol: {
          heading: "Legacy Challenges",
          points: [
            "Escalating infrastructure overhead and fragmented legacy technology silos.",
            "Regulatory compliance and carbon emissions reporting pressure.",
            "High maintenance downtime and uncoordinated charging logistics."
          ]
        },
        rightCol: {
          heading: "The Enterprise Solution",
          points: [
            "Direct access to vetted reference architectures from Forbes 500 leaders.",
            "Autonomous telemetry pipelines slashing operational cost by up to 60%.",
            "Turnkey deployment blueprints ready for immediate team execution."
          ]
        },
        highlightMetric: { value: "3.4x", label: "Faster Deployment Cycle" },
        bgStyle: colorScheme.dark ? "navy-accent" : "clean-light",
        colorScheme: colorScheme,
        headingFont: typography.headingFont,
        bodyFont: typography.bodyFont
      });
    } else if (secType === "metrics-grid") {
      slides.push({
        id: "slide-metrics",
        type: "metrics-grid",
        name: "Scale & Impact",
        badge: "PROVEN OUTCOMES",
        title: "Measurable Impact, Audited Scale",
        subtitle: `Verified industry benchmarks across participating enterprise deployments and leadership cohorts.`,
        stats: stats,
        layoutVariant: colorScheme.dark ? "hero-metric-strip" : "grid-4",
        footerNote: "All metrics audited and verified through independent post-implementation reviews.",
        bgStyle: colorScheme.dark ? "navy-accent" : "clean-light",
        colorScheme: colorScheme,
        headingFont: typography.headingFont,
        bodyFont: typography.bodyFont
      });
    } else if (secType === "testimonials-grid") {
      slides.push({
        id: "slide-testimonials",
        type: "testimonials-grid",
        name: "Testimonials & Social Proof",
        badge: "ENTERPRISE VALIDATION",
        title: "Trusted by Industry Leaders and Operators",
        subtitle: `Hear from the C-Suite decision makers and technical architects deploying these solutions in production.`,
        testimonials: testimonials,
        bgStyle: colorScheme.dark ? "navy-accent" : "clean-light",
        colorScheme: colorScheme,
        headingFont: typography.headingFont,
        bodyFont: typography.bodyFont
      });
    } else if (secType === "speakers-grid") {
      slides.push({
        id: "slide-speakers",
        type: "speakers-grid",
        name: "Featured Keynotes",
        badge: "DISTINGUISHED FACULTY",
        title: "Learn From the Operators Driving Real Change",
        subtitle: `Hear candid keynotes, teardowns, and fireside discussions from global pioneers.`,
        speakers: speakers,
        ctaText: "View All Confirmed Keynotes",
        bgStyle: "clean-light",
        colorScheme: colorScheme,
        headingFont: typography.headingFont,
        bodyFont: typography.bodyFont
      });
    } else if (secType === "agenda-timeline") {
      slides.push({
        id: "slide-agenda",
        type: "agenda-timeline",
        name: "Summit Agenda",
        badge: "SCHEDULE",
        title: "Comprehensive Program & Roadmap",
        subtitle: "High-density keynotes, interactive breakouts, and dedicated networking blocks.",
        days: [
          { day: "Phase 1: Architecture & Fleet Strategy", time: "09:00 AM - 12:30 PM", highlight: "Foundations & Telemetry Teardowns" },
          { day: "Phase 2: Deployment & Megawatt Integration", time: "01:30 PM - 05:00 PM", highlight: "Live Pilot Demos & Executive Roundtable" }
        ],
        bgStyle: "clean-light",
        colorScheme: colorScheme,
        headingFont: typography.headingFont,
        bodyFont: typography.bodyFont
      });
    } else if (secType === "faq-accordion") {
      slides.push({
        id: "slide-faq",
        type: "faq-accordion",
        name: "FAQ & Support",
        badge: "QUESTIONS ANSWERED",
        title: "Frequently Asked Questions",
        subtitle: "Everything you need to know about pilot onboarding, pricing tiers, and compliance.",
        faqs: [
          { q: "What is the typical deployment timeline for enterprise pilots?", a: "Turnkey pilot hubs are provisioned and operational within 14 business days with dedicated engineering support." },
          { q: "Is the telemetry platform compliant with enterprise SOC2 and ISO standards?", a: "Yes, all data streams are end-to-end encrypted with audited SOC2 Type II compliance and on-premise governance options." },
          { q: "Can my team request custom fleet vehicle integrations?", a: "Yes, custom OEM protocol bridges and custom API connectors are included in the enterprise tier." }
        ],
        bgStyle: "subtle-blue",
        colorScheme: colorScheme,
        headingFont: typography.headingFont,
        bodyFont: typography.bodyFont
      });
    } else if (secType === "registration-cta") {
      slides.push({
        id: "slide-cta",
        type: "registration-cta",
        name: "Lead Capture & RSVP",
        badge: spec.industry.includes("EV") ? "LIMITED ENTERPRISE PILOTS" : "LIMITED DELEGATE SEATS",
        title: spec.industry.includes("EV") ? "Schedule Your Enterprise Fleet Pilot" : "Secure Your Executive Delegation Pass",
        subtitle: `Complimentary pilot consultation for verified enterprise organizations. Early access tiers active for a limited time.`,
        tiers: spec.industry.includes("EV") ? [
          { name: "Enterprise Fleet Pilot", price: "Custom", tag: "Most Popular", perks: ["Depot Telemetry Hardware", "Dedicated Solutions Architect", "99.98% SLA Guarantee", "Executive Dashboard Access"] },
          { name: "Evaluation Pass", price: "Complimentary", tag: "Trial", perks: ["Digital Architecture Brief", "Virtual Depot Tour", "ROI Calculator Access"] }
        ] : [
          { name: "Executive Pass", price: "$499", tag: "Most Popular", perks: ["Full Summit Access", "Private Networking Lounge", "All Session Recordings", "VIP Dinner Access"] },
          { name: "Virtual All-Access", price: "$199", tag: "Hybrid", perks: ["Live Stream Keynotes", "Interactive Q&A Access", "Digital Asset Pack", "1-on-1 Slack Community"] }
        ],
        formFields: [
          { label: "Full Name", placeholder: "e.g. Sarah Jenkins", type: "text" },
          { label: "Work Email", placeholder: "s.jenkins@company.com", type: "email" },
          { label: "Organization & Fleet Size", placeholder: "VP Infrastructure, 250+ Vehicles", type: "text" }
        ],
        submitBtnText: spec.industry.includes("EV") ? "Request Enterprise Fleet Pilot" : "Complete Instant Registration",
        trustBadge: "🔒 Official The Economic Times Network Partner Event · 100% Verified Attendance",
        bgStyle: "gradient-portal",
        colorScheme: colorScheme,
        headingFont: typography.headingFont,
        bodyFont: typography.bodyFont
      });
    }
  });

  return {
    meta: {
      generatedAt: new Date().toISOString(),
      promptBrief: text,
      portalName: portalName,
      portalCategory: spec.portalCategory,
      industry: spec.industry,
      audience: spec.audience,
      objective: spec.objective,
      tone: spec.tone,
      visualStyle: spec.visualStyle,
      colorScheme: colorScheme,
      title: title,
      subtitle: subtitle,
      slideCount: slides.length,
      designSpec: spec
    },
    slides: slides
  };
}
