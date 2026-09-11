/**
 * ETCIO Cloud Summit Reference Templates & Design Specifications
 * Extracted directly from: https://cio.economictimes.indiatimes.com/cloud-summit
 * 
 * Includes:
 * - Exact responsive page/banner dimensions & padding
 * - Tiered partner blocks (Presenting, Association, Gold, Silver, Supporting)
 * - Event Prominence 4-column stats grid
 * - Key Pillars of Cloud 4.0 cards with circular icon badges
 * - Cloud Priorities Reshaping India (2-column checkmark list)
 * - Who Should Attend role chips
 * - Eminent Leaders & Speakers 4-column cards
 * - Contact & Secretariat channels
 */

export const ETCIO_DESIGN_SPECS = {
  // Exact ETCIO Cloud Summit page dimensions (measured from live site)
  desktopWidth: 1350,          // full-bleed desktop banner width (px)
  desktopBannerHeight: 600,    // desktop hero banner height (px)
  brandingBannerWidth: 571,    // branding / editorial banner width (px)
  brandingBannerHeight: 340,   // branding / editorial banner height (px)
  mobileBreakpoint: 767,       // mobile viewport max-width (px)
  mobileBannerHeight: 340,     // mobile banner height at 767px (767 * 600 / 1350 ≈ 340px)
  desktopAspectRatio: 1350 / 600, // 2.25:1
  brandingAspectRatio: 571 / 340, // 1.679:1
  mobileAspectRatio: 767 / 340,
  containerMaxWidth: 1200,     // inner content container
  editorialMaxWidth: 800,
  bannerPaddingDesktop: "0px",  // no extra padding — image fills 1350×600
  bannerPaddingMobile: "24px 16px",
  colors: {
    primaryCrimson: "#ED193F",
    deepBurgundy: "#9E0022",
    heritageGold: "#C59B27",
    softGold: "#FEF9EE",
    goldBorder: "#E6CA85",
    warmPaper: "#FBF8F5",
    darkNavy: "#0E121A",
    partnerBorder: "rgba(237, 25, 63, 0.16)",
    textDark: "#111827",
    textMuted: "#5D5D5D",
    gradientHeadline: "linear-gradient(89deg, #ff4052 21.51%, #fff 86.97%)"
  }
};

/**
 * Creates the complete ETCIO Cloud Summit slide deck
 */
export function createEtcioCloudSummitDeck(portal) {
  const portalName = portal?.name || "ET CIO";

  return [
    // 1. HERO BANNER (1350 × 600 Desktop, 767 × 340 Mobile)
    {
      id: "etcio-slide-banner",
      type: "etcio-banner",
      layoutVariant: "etcio-official",
      bannerType: "desktop",
      name: "Summit Banner (1350×600)",
      badge: "CLOUD SUMMIT 2026",
      hashtag: "#ETCIOCS26",
      title: "Cloud 4.0: Intelligent, Secure & Sustainable Infrastructure",
      subtitle: "The 5th Edition of ETCIO Cloud Summit converges AI, Cybersecurity, Sovereign Cloud, FinOps & Infrastructure for Indian Enterprises.",
      date: "2nd September, 2026",
      venue: "Taj Santacruz, Mumbai",
      primaryCta: "Book Your Seat",
      secondaryCta: "View Agenda",
      bgImage: "https://img.etb2bimg.com/files/data_file_17800502970678_17795.jpg",
      logoUrl: "https://img.etb2bimg.com/files/retail_files/file_1786969367851_Asset_6_2_1_1_.svg",
      bgStyle: "dark-editorial",
      fitMode: "cover"
    },

    // 2. TIERED PARTNERS
    {
      id: "etcio-slide-partners",
      type: "etcio-partners",
      name: "Our Partners",
      badge: "INDUSTRY ECOSYSTEM",
      title: "Our Partners & Technology Collaborators",
      subtitle: "Supported by the world's premier cloud, data, and security pioneers driving digital transformation.",
      partnerTiers: [
        {
          tier: "Presenting Partner",
          partners: [
            { name: "Searce | Google Cloud", url: "https://cloud.google.com/", logo: "https://img.etb2bimg.com/files/retail_files/file_17841027647041_Logo_all_original_files_04_1_.webp", maxH: 60 }
          ]
        },
        {
          tier: "In Association With",
          partners: [
            { name: "Apexon", url: "https://www.apexon.com/", logo: "https://img.etb2bimg.com/files/retail_files/file_17869623684962_Apexon_Logo_Colour_CMYK_1_.webp", maxH: 55 }
          ]
        },
        {
          tier: "Gold Partner",
          partners: [
            { name: "Cloudera", url: "https://www.cloudera.com/", logo: "https://img.etb2bimg.com/files/retail_files/file_17875720943072_cldr_corp_logo_color_rgb_101_1_.webp", maxH: 55 }
          ]
        },
        {
          tier: "Silver Partners",
          partners: [
            { name: "Lightstorm", url: "https://www.lightstorm.net/", logo: "https://img.etb2bimg.com/files/retail_files/file_17872116501937_Lightstorm_Logo_Horizontal_Lockup_FullColour_CMYK.webp", maxH: 50 },
            { name: "EY", url: "https://www.ey.com/en_in", logo: "https://img.etb2bimg.com/files/retail_files/file_1787205567115_EY_Logo_Beam_STFWC_Horizontal_Small_RGB_OffBlack_Yellow_EN.webp", maxH: 50 }
          ]
        },
        {
          tier: "Associate Partner",
          partners: [
            { name: "Snowflake", url: "https://www.snowflake.com/en/", logo: "https://img.etb2bimg.com/files/retail_files/file_17881635949305_snowflake_logo_color_rgb.webp", maxH: 48 }
          ]
        },
        {
          tier: "Supporting Partners",
          partners: [
            { name: "Megaport", url: "https://www.megaport.com/", logo: "https://img.etb2bimg.com/files/retail_files/file_17875743650198_Megaport_Logo_RBG_WEB_01.webp", maxH: 38 },
            { name: "Western Digital", url: "https://www.westerndigital.com/", logo: "https://img.etb2bimg.com/files/retail_files/file_17878359103497_WD_Logo_1_1_.webp", maxH: 38 },
            { name: "Cloudthat", url: "https://www.cloudthat.com/", logo: "https://img.etb2bimg.com/files/retail_files/file_17878360877414_CT_and_AWS_Premier_badge_Grey_01.svg", maxH: 38 }
          ]
        }
      ]
    },

    // 3. EDITORIAL OVERVIEW
    {
      id: "etcio-slide-overview",
      type: "split-overview",
      name: "Summit Overview",
      badge: "EDITORIAL FOCUS",
      title: "Cloud 4.0: Intelligent, Secure & Sustainable Infrastructure",
      subtitle: "Cloud is undergoing its most significant transformation yet. What began as a platform for scalable infrastructure has evolved into a strategic engine for innovation, resilience, and business growth.",
      leftHeading: "The Current Enterprise Challenge",
      leftPoints: [
        "Infrastructure complexity outpaces developer velocity in multi-cloud operations.",
        "Generative AI workloads exponentially increase energy and compute costs.",
        "Stricter DPDP compliance and sovereign data mandates require re-architecting data residency.",
        "Fragmented security tooling increases vulnerability surface across hybrid environments."
      ],
      rightHeading: "The Cloud 4.0 Strategic Imperative",
      rightPoints: [
        "Autonomous operations powered by embedded AI self-healing systems.",
        "Zero-trust security engineered as the default fabric, not an afterthought.",
        "FinOps maturity ensuring every cloud dollar drives measurable enterprise EBITDA.",
        "Sustainable and sovereign cloud fabrics tailored specifically for India's digital scale."
      ],
      highlightMetric: "25%",
      highlightLabel: "of Indian CIOs will have executive compensation linked directly to sustainable cloud impact by 2027."
    },

    // 4. EVENT PROMINENCE STATS (4-COLUMN GRID)
    {
      id: "etcio-slide-stats",
      type: "etcio-stats",
      name: "Event Prominence",
      badge: "AT A GLANCE",
      title: "Event Prominence & Executive Scale",
      subtitle: "Join the subcontinent's most influential conclave of technology decision-makers.",
      stats: [
        { value: "10+", label: "Topical Sessions", desc: "Keynotes, fireside chats, and masterclasses" },
        { value: "25+", label: "Eminent Speakers", desc: "Top CIOs, CTOs, CISOs & Cloud Architects" },
        { value: "150+", label: "Enterprise Delegates", desc: "Senior IT leaders across BFSI, Tech, Healthcare" },
        { value: "6+", label: "Hours of Networking", desc: "Executive peer dialogues & technology exhibitions" }
      ]
    },

    // 5. KEY PILLARS OF CLOUD 4.0
    {
      id: "etcio-slide-pillars",
      type: "etcio-pillars",
      name: "Key Pillars",
      badge: "CORE ARCHITECTURE",
      title: "Key Pillars of Cloud 4.0",
      subtitle: "The six foundational architectural pillars defining the next generation of cloud maturity.",
      pillars: [
        {
          title: "Intelligent Infrastructure",
          desc: "Cloud is evolving from a compute backbone to an intelligence backbone powering real-time enterprise AI.",
          tag: "Pillar 01",
          icon: "cpu"
        },
        {
          title: "Secure-by-Design Cloud",
          desc: "In distributed cloud environments, zero-trust security and continuous compliance must be foundational, not reactive.",
          tag: "Pillar 02",
          icon: "shield"
        },
        {
          title: "Sustainable & Efficient Cloud",
          desc: "Future-ready cloud must scale intelligently, economically through FinOps and responsibly via carbon reduction.",
          tag: "Pillar 03",
          icon: "leaf"
        },
        {
          title: "Sovereign & Resilient Cloud",
          desc: "Trust, data residency, DPDP compliance, and fault-tolerant multi-region failover are core boardroom imperatives.",
          tag: "Pillar 04",
          icon: "lock"
        },
        {
          title: "Autonomous Operations",
          desc: "Operational complexity demands platform systems that can observe, optimise, and heal themselves at scale.",
          tag: "Pillar 05",
          icon: "zap"
        },
        {
          title: "Cross-Layer Enablers",
          desc: "Platform engineering, modern data lakehouses, and edge intelligence connecting distributed enterprise workloads.",
          tag: "Pillar 06",
          icon: "layers"
        }
      ]
    },

    // 6. CLOUD PRIORITIES RESHAPING INDIA
    {
      id: "etcio-slide-priorities",
      type: "etcio-priorities",
      name: "Strategic Priorities",
      badge: "NATIONAL ROADMAP",
      title: "Cloud Priorities Reshaping India",
      subtitle: "The urgent strategic imperatives guiding technology investments for Indian enterprises in 2026 and beyond.",
      priorities: [
        {
          title: "Modernising Legacy Without Breaking the Business",
          desc: "Legacy core systems still hold back speed and AI adoption; modernising incrementally is essential."
        },
        {
          title: "Green Cloud: Can Scale and Sustainability Coexist?",
          desc: "Enterprises need to scale responsibly while navigating energy consumption and sustainability audits."
        },
        {
          title: "Zero Trust in a Hybrid/Multi-Cloud World",
          desc: "Multi-cloud and agentic AI workloads are expanding the enterprise cyber attack surface exponentially."
        },
        {
          title: "Building Sovereign Cloud for India",
          desc: "Data residency, DPDP enforcement, and critical infrastructure protection are top boardroom priorities."
        },
        {
          title: "Revisiting Cloud Strategy: What Stays & What Moves",
          desc: "Enterprises are actively repatriating select high-throughput workloads to hybrid and on-premises colocation."
        },
        {
          title: "Multi-Cloud: Strategic Freedom or Operational Chaos?",
          desc: "Multi-cloud gives vendor leverage but demands sophisticated cross-cloud governance and FinOps tooling."
        },
        {
          title: "Who Will Run the Cloud of 2030?",
          desc: "The cloud operating model of tomorrow demands platform engineering, site reliability automation, and AI-literate talent."
        }
      ]
    },

    // 7. WHO SHOULD ATTEND
    {
      id: "etcio-slide-who-attend",
      type: "etcio-who-attend",
      name: "Who Should Attend",
      badge: "EXECUTIVE AUDIENCE",
      title: "Who Should Attend",
      subtitle: "Curated exclusively for C-suite leaders, senior technology decision-makers, and enterprise architects.",
      roles: [
        "Chief Information Officer (CIO)",
        "Chief Technology Officer (CTO)",
        "Chief Digital Officer (CDO)",
        "Chief Data Officer (CDO)",
        "Chief Information Security Officer (CISO)",
        "Head of Cloud Architecture",
        "Head of IT Infrastructure & DevOps",
        "VP / Director of Enterprise Engineering"
      ]
    },

    // 8. EMINENT SPEAKERS
    {
      id: "etcio-slide-speakers",
      type: "speakers-grid",
      name: "Our Speakers",
      badge: "KEYNOTE FACULTY",
      title: "Eminent Leaders & Speakers",
      subtitle: "Hear firsthand from the trailblazers pioneering India's sovereign cloud, AI infrastructure, and cyber resilience.",
      speakers: [
        {
          name: "Dr. Rajesh Kumar",
          role: "Group Chief Technology Officer",
          company: "Leading Financial Conglomerate",
          topic: "Building Resilient Cloud Foundations for BFSI",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=faces"
        },
        {
          name: "Priya Sundaram",
          role: "Chief Information Officer",
          company: "Global Healthcare Enterprise",
          topic: "Data Sovereignty & HIPAA/DPDP Cloud Compliance",
          avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=faces"
        },
        {
          name: "Vikram Malhotra",
          role: "Head of Cloud & Infrastructure",
          company: "Top E-Commerce Platform",
          topic: "Scaling to 10M Concurrent Transactions on Multi-Cloud",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=faces"
        },
        {
          name: "Ananya Deshmukh",
          role: "Chief Digital Officer",
          company: "Manufacturing & Supply Chain Conglomerate",
          topic: "Edge Computing & Autonomous Smart Factory Operations",
          avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=faces"
        }
      ]
    },

    // 9. SECRETARIAT & CONTACT
    {
      id: "etcio-slide-contact",
      type: "etcio-contact",
      name: "Contact Us",
      badge: "SUMMIT SECRETARIAT",
      title: "Contact the Summit Secretariat",
      subtitle: "Connect directly with our dedicated teams for speaking, sponsorship, and delegate registration inquiries.",
      contacts: [
        {
          channel: "Speaking Opportunities",
          name: "Editorial Content Team",
          email: "speakers@economictimes.com",
          phone: "+91 22 6635 3535",
          ctaText: "Propose a Keynote"
        },
        {
          channel: "Partnership & Sponsorship",
          name: "Strategic Brand Alliances",
          email: "partnerships@economictimes.com",
          phone: "+91 124 418 7000",
          ctaText: "Download Partnership Deck"
        },
        {
          channel: "Delegate Registrations",
          name: "VIP Delegate Desk",
          email: "delegates@economictimes.com",
          phone: "+91 80 4050 2000",
          ctaText: "Register as VIP Delegate"
        }
      ]
    }
  ];
}

/**
 * Creates a standalone ETCIO section slide by archetype type
 */
export function createEtcioSection(type) {
  const timestamp = Date.now();
  switch (type) {
    case "etcio-banner":
      return {
        id: `slide-banner-${timestamp}`,
        type: "etcio-banner",
        layoutVariant: "etcio-official",
        bannerType: "desktop",
        name: "Summit Banner (1350×600)",
        badge: "CLOUD SUMMIT 2026",
        hashtag: "#ETCIOCS26",
        title: "Cloud 4.0: Intelligent, Secure & Sustainable Infrastructure",
        subtitle: "India's premier enterprise cloud conclave.",
        date: "2nd September, 2026",
        venue: "Taj Santacruz, Mumbai",
        primaryCta: "Book Your Seat",
        secondaryCta: "View Agenda",
        bgImage: "https://img.etb2bimg.com/files/data_file_17800502970678_17795.jpg",
        fitMode: "cover"
      };

    case "etcio-branding-banner":
      return {
        id: `slide-branding-banner-${timestamp}`,
        type: "etcio-banner",
        layoutVariant: "etcio-branding",
        bannerType: "branding",
        name: "Branding Banner (571×340)",
        badge: "ETCIO SPOTLIGHT",
        hashtag: "#ETCIOCS26",
        title: "Enterprise Cloud Innovation Showcase",
        subtitle: "Exclusive executive spotlight & strategic cloud briefing.",
        date: "2nd September, 2026",
        venue: "Taj Santacruz, Mumbai",
        primaryCta: "Explore Showcase",
        secondaryCta: "Download Brief",
        bgImage: "https://img.etb2bimg.com/files/data_file_17800502970678_17795.jpg",
        fitMode: "cover"
      };

    case "etcio-partners":
      return {
        id: `slide-partners-${timestamp}`,
        type: "etcio-partners",
        name: "Our Partners",
        badge: "INDUSTRY ECOSYSTEM",
        title: "Our Partners & Sponsors",
        subtitle: "Supported by global leaders in enterprise cloud and infrastructure.",
        partnerTiers: [
          {
            tier: "Presenting Partner",
            partners: [{ name: "Searce | Google Cloud", url: "https://cloud.google.com/", logo: "https://img.etb2bimg.com/files/retail_files/file_17841027647041_Logo_all_original_files_04_1_.webp", maxH: 60 }]
          },
          {
            tier: "Gold Partner",
            partners: [{ name: "Cloudera", url: "https://www.cloudera.com/", logo: "https://img.etb2bimg.com/files/retail_files/file_17875720943072_cldr_corp_logo_color_rgb_101_1_.webp", maxH: 55 }]
          },
          {
            tier: "Supporting Partners",
            partners: [
              { name: "Snowflake", url: "https://www.snowflake.com/", logo: "https://img.etb2bimg.com/files/retail_files/file_17881635949305_snowflake_logo_color_rgb.webp", maxH: 40 },
              { name: "Megaport", url: "https://www.megaport.com/", logo: "https://img.etb2bimg.com/files/retail_files/file_17875743650198_Megaport_Logo_RBG_WEB_01.webp", maxH: 40 }
            ]
          }
        ]
      };

    case "etcio-stats":
      return {
        id: `slide-stats-${timestamp}`,
        type: "etcio-stats",
        name: "Event Prominence",
        badge: "SCALE & REACH",
        title: "Event Prominence",
        subtitle: "Key benchmarks and executive participation.",
        stats: [
          { value: "10+", label: "Topical Sessions", desc: "Keynotes & deep-dive panels" },
          { value: "25+", label: "Speakers", desc: "Industry leading CXOs" },
          { value: "150+", label: "Delegates", desc: "Enterprise decision makers" },
          { value: "6+", label: "Hours of Networking", desc: "Dedicated peer exchange" }
        ]
      };

    case "etcio-pillars":
      return {
        id: `slide-pillars-${timestamp}`,
        type: "etcio-pillars",
        name: "Key Pillars",
        badge: "CORE ARCHITECTURE",
        title: "Key Pillars of Cloud 4.0",
        subtitle: "The foundational elements driving next-generation enterprise infrastructure.",
        pillars: [
          { title: "Intelligent Infrastructure", desc: "Compute transformed into AI backbone.", tag: "Pillar 01" },
          { title: "Secure-by-Design Cloud", desc: "Foundational zero-trust architecture.", tag: "Pillar 02" },
          { title: "Sustainable & Efficient Cloud", desc: "FinOps optimization and green compute.", tag: "Pillar 03" },
          { title: "Sovereign & Resilient Cloud", desc: "Data residency & regulatory compliance.", tag: "Pillar 04" }
        ]
      };

    case "etcio-priorities":
      return {
        id: `slide-priorities-${timestamp}`,
        type: "etcio-priorities",
        name: "Strategic Priorities",
        badge: "EXECUTIVE AGENDA",
        title: "Cloud Priorities Reshaping India",
        subtitle: "Strategic roadmap for enterprise technology leaders.",
        priorities: [
          { title: "Modernising Legacy Without Breaking the Business", desc: "Incremental architecture evolution." },
          { title: "Green Cloud & Carbon Neutral Scale", desc: "Balancing enterprise compute growth with sustainability." },
          { title: "Zero Trust in Hybrid Multi-Cloud", desc: "Comprehensive continuous identity validation." },
          { title: "Sovereignty & DPDP Readiness", desc: "Guaranteed national data residency." }
        ]
      };

    case "etcio-who-attend":
      return {
        id: `slide-who-attend-${timestamp}`,
        type: "etcio-who-attend",
        name: "Who Should Attend",
        badge: "ATTENDEE PROFILE",
        title: "Who Should Attend",
        subtitle: "Curated for senior enterprise technology decision makers.",
        roles: [
          "Chief Information Officer (CIO)",
          "Chief Technology Officer (CTO)",
          "Chief Digital Officer (CDO)",
          "Chief Information Security Officer (CISO)",
          "Head of Cloud Architecture",
          "Head of IT Infrastructure"
        ]
      };

    case "etcio-contact":
      return {
        id: `slide-contact-${timestamp}`,
        type: "etcio-contact",
        name: "Contact Secretariat",
        badge: "CONNECT WITH US",
        title: "Contact the Summit Secretariat",
        subtitle: "Get in touch for delegate queries, speaking, or brand partnerships.",
        contacts: [
          { channel: "Speaking Inquiries", name: "Editorial Desk", email: "speakers@economictimes.com", phone: "+91 22 6635 3535", ctaText: "Submit Proposal" },
          { channel: "Partnerships", name: "Alliances Desk", email: "partnerships@economictimes.com", phone: "+91 124 418 7000", ctaText: "Partner with Us" },
          { channel: "Delegates", name: "Delegate Relations", email: "delegates@economictimes.com", phone: "+91 80 4050 2000", ctaText: "Register Now" }
        ]
      };

    default:
      return null;
  }
}
