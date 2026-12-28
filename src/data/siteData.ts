export type NavItem = {
  label: string;
  to: string;
};

export type ServiceSlug =
  | "website-development"
  | "application-development"
  | "iot-ai-solutions"
  | "digital-marketing-branding"
  | "ieee-ats-resume-services";

export type ServiceItem = {
  slug: ServiceSlug;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  overview: string;
  capabilities: string[];
  deliverables: string[];
  idealFor: string[];
  relatedProjectSlugs: string[];
  imageSrc: string;
  imageAlt: string;
};

export type PortfolioCategory = "All" | "Web" | "Apps" | "IoT-AI" | "Branding";

export type CaseStudy = {
  slug: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  label: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  domains: string[];
  featured: boolean;
  imageSrc: string;
  imageAlt: string;
};

export type JourneyStage = {
  step: string;
  era: string;
  title: string;
  description: string;
};

export type TeamMember = {
  name: string;
  role: string;
  initials: string;
  focus: string;
};

export type ApproachStep = {
  number: string;
  title: string;
  description: string;
  outputs: string[];
};

export type AudienceItem = {
  number: string;
  title: string;
  description: string;
  engagements: string[];
  linkLabel: string;
  linkTo: string;
};

export type InsightCategory = "All" | "Web" | "AI/IoT" | "Branding" | "Careers";

export type InsightArticle = {
  slug: string;
  title: string;
  category: Exclude<InsightCategory, "All">;
  readTime: string;
  summary: string;
  body: string[];
  keyTakeaways: string[];
  imageSrc: string;
  imageAlt: string;
};

export const COMPANY = {
  name: "CEFABEX INNOVATIONS",
  shortName: "CEFABEX",
  tagline: "BUILD. REACH. GROW.",
  heroHeadline: "Ideas Have Potential. We Help Them Become Reality.",
  phone: "+91 9600371766",
  phoneHref: "tel:+919600371766",
  email: "cefabex.cfb@gmail.com",
  emailHref: "mailto:cefabex.cfb@gmail.com",
  whatsappHref: "https://wa.me/919600371766",
  instagramHandle: "@cefabex.cfb",
  instagramHref: "https://www.instagram.com/cefabex.cfb/",
  youtubeName: "Cefabex Innovations",
  youtubeHref: "https://www.youtube.com/results?search_query=Cefabex+Innovations",
  location: "Kanyakumari, Tamil Nadu",
  emblemLogoSrc:
    "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798476513224-fty975zi.png",
  fullLogoSrc:
    "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798476513225-sj5w7snj.png",
  foundedYear: "2024",
  copyright: "© 2026 CEFABEX INNOVATIONS. All rights reserved.",
};

export const FOUNDER = {
  name: "Fathima Rahna R",
  role: "Founder & Managing Director",
  focus: "Business Development & Operations",
  photoSrc:
    "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798476513226-c12nf8v3.jpg",
  photoAlt: "Fathima Rahna R, Founder & Managing Director at CEFABEX INNOVATIONS",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Insights", to: "/insights" },
  { label: "Contact", to: "/contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "website-development",
    number: "01",
    title: "Website Development",
    shortTitle: "Web Development",
    summary: "Corporate websites, digital platforms, and scalable e-commerce storefronts engineered for speed and clarity.",
    description:
      "We design and engineer fast, accessible corporate websites and e-commerce platforms structured around clear user journeys, clean architecture, and long-term maintainability.",
    overview:
      "A company website is often the primary point of evaluation for partners, customers, and investors. We build responsive, performance-oriented web systems—from structured corporate sites and editorial portfolios to full-scale global e-commerce platforms—without bloat or fragile templates.",
    capabilities: [
      "Corporate websites & multi-page architecture",
      "Global e-commerce storefronts & checkout flows",
      "Frontend engineering with modern TypeScript frameworks",
      "Responsive layout systems & accessibility foundations",
      "Technical SEO structure & Core Web Vitals optimization",
      "Content management & deployment pipelines",
    ],
    deliverables: [
      "Information architecture & page specifications",
      "Custom responsive UI system",
      "Production frontend & backend integration",
      "Performance, accessibility & cross-device review",
      "Launch handover & technical documentation",
    ],
    idealFor: ["Startups", "Businesses", "Institutions"],
    relatedProjectSlugs: ["enterprise-ecommerce", "corporate-websites"],
    imageSrc: "https://img.b2bpic.net/free-photo/monochromatic-urban-minimal-landscape_23-2151012366.jpg",
    imageAlt: "Monochromatic urban minimal landscape",
  },
  {
    slug: "application-development",
    number: "02",
    title: "Application Development",
    shortTitle: "App Development",
    summary: "Custom web and mobile applications built for operational workflows, tracking, and reliable scale.",
    description:
      "From queue management systems to environmental asset platforms, we engineer custom software applications tailored to real operational demands.",
    overview:
      "Off-the-shelf software rarely matches how specialized teams operate. Cefabex Innovations architects end-to-end applications—combining intuitive frontend interfaces with resilient backend services, role-based access, and structured data models.",
    capabilities: [
      "Operational & workflow web applications",
      "Cross-platform mobile app engineering",
      "RESTful API & backend systems design",
      "Database modeling & real-time state updates",
      "Admin dashboards & structured reporting",
      "Authentication & role-based permissions",
    ],
    deliverables: [
      "Functional requirements & system diagram",
      "Interactive interface prototypes",
      "Full-stack application codebase",
      "API & database schema documentation",
      "Deployment configuration & maintenance guide",
    ],
    idealFor: ["Startups", "Businesses", "Institutions"],
    relatedProjectSlugs: ["queue-management-app", "registered-trees"],
    imageSrc: "https://img.b2bpic.net/free-photo/cozy-workplace-with-laptop_23-2147833274.jpg",
    imageAlt: "Cozy workplace with laptop",
  },
  {
    slug: "iot-ai-solutions",
    number: "03",
    title: "IoT and AI Solutions",
    shortTitle: "IoT & AI Solutions",
    summary: "Connected hardware, autonomous robotics, assistive sensor systems, and applied AI/ML engineering.",
    description:
      "We bridge physical hardware and intelligent software—building autonomous rovers, assistive smart devices, sensor integrations, and research-driven AI/ML systems.",
    overview:
      "Complex physical problems demand tight coordination between electronics, firmware, machine learning, and control interfaces. Our multidisciplinary team takes hardware-software concepts from research and patent exploration through working prototypes and connected platforms.",
    capabilities: [
      "IoT device architecture & sensor integration",
      "Autonomous robotics & actuator control systems",
      "Assistive hardware engineering & haptic feedback",
      "Applied AI/ML modeling & data pipelines",
      "Patent-oriented technical research & prototyping",
      "Edge-to-cloud telemetry & monitoring interfaces",
    ],
    deliverables: [
      "Hardware architecture & sensor specification",
      "Embedded firmware & control logic",
      "AI/ML model pipeline & evaluation notes",
      "Companion monitoring web or mobile interface",
      "Research documentation & demonstration prototype",
    ],
    idealFor: ["Startups", "Businesses", "Institutions & Students"],
    relatedProjectSlugs: ["iot-autonomous-rover", "smart-walking-stick"],
    imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-circuit-board-close-up_23-2149174363.jpg",
    imageAlt: "Flat lay circuit board close-up",
  },
  {
    slug: "digital-marketing-branding",
    number: "04",
    title: "Digital Marketing and Branding",
    shortTitle: "Marketing & Branding",
    summary: "Cohesive brand identity systems, visual communication, and structured digital reach strategies.",
    description:
      "We shape disciplined visual identities and targeted digital marketing systems that help organizations communicate clearly and build lasting recognition.",
    overview:
      "Strong engineering deserves equally clear communication. We develop unified brand systems—typography, visual direction, collateral, and digital campaign frameworks—so every touchpoint reflects credibility and intent.",
    capabilities: [
      "Brand identity systems & visual direction",
      "Graphic design & corporate collateral",
      "Digital marketing strategy & channel planning",
      "Social media content systems & creative assets",
      "Campaign landing pages & conversion structure",
      "Brand guidelines for consistent execution",
    ],
    deliverables: [
      "Brand visual system & typography guide",
      "Logo usage & asset toolkit",
      "Campaign creative library",
      "Digital reach & content roadmap",
      "Platform-ready graphic templates",
    ],
    idealFor: ["Startups", "Businesses"],
    relatedProjectSlugs: ["brand-identity-digital-marketing", "corporate-websites"],
    imageSrc: "https://img.b2bpic.net/free-photo/minimalist-interior-design_23-2148605170.jpg",
    imageAlt: "Minimalist interior design",
  },
  {
    slug: "ieee-ats-resume-services",
    number: "05",
    title: "IEEE and ATS Resume Services",
    shortTitle: "IEEE & ATS Resumes",
    summary: "Structured technical documentation, IEEE-formatted papers, and ATS-ready career resumes.",
    description:
      "We support researchers, engineers, and graduates with rigorous IEEE paper formatting, technical documentation refinement, and cleanly engineered ATS-compatible resumes.",
    overview:
      "Clarity and formatting standards decide whether technical work and talent get read. We craft concise, well-structured IEEE manuscripts and parser-friendly ATS resumes that foreground measurable contributions and domain skills without visual clutter.",
    capabilities: [
      "IEEE paper structure & formatting alignment",
      "Technical documentation & abstract clarity",
      "ATS-compliant resume architecture",
      "Role-targeted keyword & skill alignment",
      "Portfolio & project summary structuring",
      "Editable source delivery for future updates",
    ],
    deliverables: [
      "Formatted IEEE manuscript document",
      "ATS-optimized resume in clean PDF & editable format",
      "Section-by-section structure refinement",
      "Technical terminology & readability review",
      "Revision cycle based on feedback",
    ],
    idealFor: ["Institutions & Students", "Startups"],
    relatedProjectSlugs: ["ieee-ats-resumes"],
    imageSrc: "https://img.b2bpic.net/free-photo/blank-grid-patterned-notebook-page-with-stationary_53876-165407.jpg",
    imageAlt: "Blank grid patterned notebook page with stationary",
  },
];

export const PROJECTS: CaseStudy[] = [
  {
    slug: "queue-management-app",
    title: "Queue Management App",
    category: "Apps",
    label: "Operational Software",
    summary: "Digital ticketing and real-time queue orchestration built to streamline visitor flow and service counters.",
    overview:
      "One of Cefabex Innovations' foundational software deployments, the Queue Management App replaces manual waiting lines with a structured digital queue and counter-dispatch workflow.",
    challenge:
      "High-volume service environments experience unpredictable congestion, unclear wait expectations, and fragmented coordination between reception desks and active counters.",
    approach:
      "We engineered a lightweight, intuitive queueing application separating visitor token issuance, live status tracking, and staff counter controls—allowing operators to advance, pause, or route queues cleanly from a unified interface.",
    deliverables: [
      "Digital token generation & queue sequencing",
      "Operator counter dashboard & status controls",
      "Live waiting-status display view",
      "Clean, low-friction responsive interface",
    ],
    domains: ["Application Development", "Workflow Systems", "UI/UX Architecture"],
    featured: true,
    imageSrc: "https://img.b2bpic.net/free-photo/modern-clean-interior-design_23-2151929380.jpg",
    imageAlt: "Modern and clean interior design",
  },
  {
    slug: "iot-autonomous-rover",
    title: "IoT Autonomous Rover",
    category: "IoT-AI",
    label: "Robotics & Hardware",
    summary: "Connected robotic rover integrating sensor arrays, autonomous navigation logic, and remote telemetry.",
    overview:
      "Engineered at the intersection of embedded systems and control software, the IoT Autonomous Rover explores practical hardware automation with modular sensing and networked operation.",
    challenge:
      "Bridging mechanical chassis control, onboard sensor inputs, and reliable remote command requires disciplined firmware design and clear separation of control states.",
    approach:
      "Our team built an integrated hardware-software architecture combining microcontroller-driven actuation, obstacle-aware navigation logic, and an IoT communication layer for live status inspection and manual override.",
    deliverables: [
      "Rover hardware & sensor integration layout",
      "Embedded navigation & motor control firmware",
      "IoT telemetry & remote command link",
      "System testing documentation",
    ],
    domains: ["IoT Engineering", "Embedded Firmware", "Autonomous Robotics"],
    featured: true,
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-ferromagnetic-metal_23-2148253627.jpg",
    imageAlt: "Close-up ferromagnetic metal",
  },
  {
    slug: "smart-walking-stick",
    title: "Smart Walking Stick",
    category: "IoT-AI",
    label: "Assistive Technology",
    summary: "Sensor-enabled assistive mobility device delivering real-time environmental cues for safer navigation.",
    overview:
      "Designed as a human-centered assistive hardware project, the Smart Walking Stick integrates compact sensors into an everyday mobility aid to detect obstacles and alert the user immediately.",
    challenge:
      "Assistive electronics must remain compact, reliable, and immediately intuitive in real-world outdoor and indoor environments without overwhelming the user.",
    approach:
      "We paired proximity sensing modules with low-latency alert feedback inside a streamlined enclosure, prioritizing ergonomic handling, dependable power delivery, and straightforward calibration.",
    deliverables: [
      "Proximity sensor integration & calibration logic",
      "Immediate feedback alert mechanism",
      "Compact hardware assembly & enclosure planning",
      "Field-readiness verification workflow",
    ],
    domains: ["Assistive IoT", "Sensor Systems", "Human-Centered Hardware"],
    featured: true,
    imageSrc: "https://img.b2bpic.net/free-photo/silver-aesthetic-wallpaper-with-hair-clips_23-2149871680.jpg",
    imageAlt: "Silver aesthetic wallpaper with hair clips",
  },
  {
    slug: "registered-trees",
    title: "Registered Trees",
    category: "Apps",
    label: "Environmental Platform",
    summary: "Digital registry platform built to document, track, and manage urban forestry and planted trees.",
    overview:
      "Registered Trees demonstrates how structured web and application software can support sustainability initiatives—turning tree records into organized, accessible digital entries.",
    challenge:
      "Plantation drives and environmental programs frequently lose visibility after planting due to scattered notes, inconsistent records, and lack of centralized tracking.",
    approach:
      "We designed a structured registration platform with clean data entry, tree profile tracking, and organized viewing interfaces to help stewards maintain accurate, long-term environmental logs.",
    deliverables: [
      "Digital tree registration workflow",
      "Structured record & status database",
      "Accessible web interface for contributors",
      "Scalable schema for regional expansion",
    ],
    domains: ["Application Development", "Environmental Tech", "Data Architecture"],
    featured: true,
    imageSrc: "https://img.b2bpic.net/free-photo/window-wall-with-shadows_181624-128.jpg",
    imageAlt: "Window on a wall with shadows",
  },
  {
    slug: "enterprise-ecommerce",
    title: "Global E-Commerce Platforms",
    category: "Web",
    label: "Commerce Engineering",
    summary: "Modern e-commerce storefronts architected for international reach, clean merchandising, and reliable checkout.",
    overview:
      "Cefabex Innovations builds full-featured e-commerce platforms tailored for brands selling across regions—balancing crisp editorial presentation with fast browsing and dependable storefront architecture.",
    challenge:
      "Growing commerce businesses need storefronts that stay fast under rich catalogs, present products clearly on mobile devices, and simplify day-to-day catalog management.",
    approach:
      "We structure commerce builds with modular product layouts, streamlined cart and checkout experiences, clear navigation hierarchies, and performance-tuned media delivery.",
    deliverables: [
      "Responsive storefront & catalog architecture",
      "Product detail & checkout flow design",
      "Mobile-first browsing optimization",
      "Deployment & handover documentation",
    ],
    domains: ["Website Development", "E-Commerce", "Frontend Engineering"],
    featured: true,
    imageSrc: "https://img.b2bpic.net/free-photo/vertical-low-angle-shot-high-rise-triangular-building_181624-2914.jpg",
    imageAlt: "Vertical low angle shot of a high rise triangular building",
  },
  {
    slug: "corporate-websites",
    title: "Corporate Websites",
    category: "Web",
    label: "Web Architecture",
    summary: "Clean, authoritative corporate sites designed to present companies with precision and credibility.",
    overview:
      "We partner with growing enterprises and emerging ventures to craft disciplined corporate websites that communicate value clearly across every screen size.",
    challenge:
      "Generic templates dilute brand authority and obscure core capabilities under noisy visuals and inconsistent hierarchy.",
    approach:
      "Every corporate site is structured around clear typography, generous whitespace, deliberate content pacing, and responsive component systems built for effortless maintenance.",
    deliverables: [
      "Multi-page corporate information architecture",
      "Editorial typography & layout system",
      "Contact & inquiry integration",
      "Technical SEO & accessibility baseline",
    ],
    domains: ["Website Development", "Corporate Design", "Information Architecture"],
    featured: false,
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-architecture-window-building-pattern_1203-2435.jpg",
    imageAlt: "Beautiful architecture window building pattern",
  },
  {
    slug: "brand-identity-digital-marketing",
    title: "Brand Identity & Digital Marketing",
    category: "Branding",
    label: "Identity & Reach",
    summary: "Visual identity systems, graphic communication, and structured digital marketing collateral.",
    overview:
      "Our branding and marketing practice equips companies with coherent visual systems and disciplined messaging that translate seamlessly across web, social, and corporate touchpoints.",
    challenge:
      "Inconsistent graphics and fragmented digital messaging weaken audience trust and slow brand recognition.",
    approach:
      "We align typography, monochrome and brand-safe visual systems, graphic design assets, and digital outreach plans into a repeatable identity framework.",
    deliverables: [
      "Core visual identity & graphic direction",
      "Digital campaign & social asset templates",
      "Marketing channel structure",
      "Consistent brand communication guidelines",
    ],
    domains: ["Branding", "Graphic Design", "Digital Marketing"],
    featured: false,
    imageSrc: "https://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-13581.jpg",
    imageAlt: "Photo of metal texture pattern",
  },
  {
    slug: "ieee-ats-resumes",
    title: "IEEE & ATS Resume Engineering",
    category: "Branding",
    label: "Technical Documentation",
    summary: "Publication-ready IEEE paper formatting and clean, parser-friendly ATS resume systems.",
    overview:
      "Supporting students, researchers, and engineering professionals, this practice translates complex academic and career work into precise, standards-compliant documents.",
    challenge:
      "Strong technical projects and qualifications are frequently overlooked due to dense formatting, broken document hierarchy, or non-compliant layouts.",
    approach:
      "We apply rigorous formatting standards—clean IEEE column structure, citation consistency, and structured ATS resume architecture—delivering crisp, readable final documents.",
    deliverables: [
      "IEEE-compliant formatted paper structure",
      "ATS-friendly resume design & layout",
      "Clarity editing for technical summaries",
      "PDF & editable source files",
    ],
    domains: ["IEEE Documentation", "ATS Resume Design", "Career Readiness"],
    featured: false,
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-papers-with-leaves-shadow_23-2148838817.jpg",
    imageAlt: "High angle of papers with leaves shadow",
  },
];

export const JOURNEY: JourneyStage[] = [
  {
    step: "01",
    era: "2024",
    title: "Foundation of CEFABEX INNOVATIONS",
    description:
      "CEFABEX INNOVATIONS was established in 2024 with a clear mission: turn ambitious technical ideas into reliable, real-world systems across software, hardware, and design.",
  },
  {
    step: "02",
    era: "Stage 02",
    title: "First Queue-Management App",
    description:
      "Our earliest software milestone delivered a practical queue-management application, establishing our engineering standards for operational clarity and clean user workflows.",
  },
  {
    step: "03",
    era: "Stage 03",
    title: "IoT Autonomous Rover & Smart Walking Stick",
    description:
      "Expanding into connected hardware, we engineered the IoT autonomous rover and the sensor-enabled smart walking stick—proving our ability to pair physical devices with intelligent control logic.",
  },
  {
    step: "04",
    era: "Stage 04",
    title: "AI/ML & Patent Research",
    description:
      "Dedicated research tracks deepened our capabilities in applied AI/ML modeling, technical documentation, IEEE formatting, and patent-oriented innovation.",
  },
  {
    step: "05",
    era: "Stage 05",
    title: "Registered Trees",
    description:
      "We launched the Registered Trees platform initiative, applying digital architecture to environmental stewardship and structured urban tree tracking.",
  },
  {
    step: "06",
    era: "Stage 06",
    title: "Global E-Commerce & Enterprise Systems",
    description:
      "Scaling our web and brand practices, we expanded into global e-commerce storefronts, corporate websites, and cohesive digital marketing systems.",
  },
  {
    step: "07",
    era: "Today",
    title: "Global Multidisciplinary Partner",
    description:
      "Today, CEFABEX INNOVATIONS operates as a multidisciplinary technology partner uniting web, application, IoT/AI, branding, and technical documentation expertise under one roof.",
  },
];

export const TEAM: TeamMember[] = [
  { name: "S. Kamalesh", role: "Technology & Innovation Lead", initials: "SK", focus: "Technology & Innovation" },
  { name: "Siva Sai", role: "CTO", initials: "SS", focus: "Systems Architecture" },
  { name: "Naresh Kumar", role: "AI & ML", initials: "NK", focus: "Machine Learning & Research" },
  { name: "Sanjay Karthik", role: "AI & ML", initials: "SK", focus: "Applied AI & Modeling" },
  { name: "Pradeep Kumar", role: "Frontend", initials: "PK", focus: "Interface Engineering" },
  { name: "Tharani", role: "Backend", initials: "TH", focus: "APIs & Infrastructure" },
  { name: "Abishek", role: "Digital Marketing", initials: "AB", focus: "Growth & Reach" },
  { name: "Karthika", role: "Graphic Designer", initials: "KA", focus: "Visual Identity" },
];

export const VALUES = [
  {
    number: "01",
    title: "Clarity Over Noise",
    description: "Every interface, line of code, and visual system is stripped of unnecessary complexity so users and stakeholders see what matters immediately.",
  },
  {
    number: "02",
    title: "Engineering Rigor",
    description: "From sensor firmware to web architecture, we favor disciplined structure, clean documentation, and maintainable systems over shortcuts.",
  },
  {
    number: "03",
    title: "Real-World Utility",
    description: "Ideas gain value when executed. We measure our work by whether it operates dependably for the people who rely on it.",
  },
  {
    number: "04",
    title: "Multidisciplinary Thinking",
    description: "Hardware, software, AI, and brand communication sit under one roof—eliminating handoff friction and fragmented execution.",
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: "01",
    title: "Understand the Need",
    description:
      "We clarify objectives, users, technical constraints, and real-world context—turning raw ideas into a well-defined problem statement and clear plan.",
    outputs: ["Discovery & goal alignment", "Technical feasibility", "Scoped roadmap"],
  },
  {
    number: "02",
    title: "Build the Solution",
    description:
      "We design and engineer the system with disciplined structure—uniting clean interfaces, reliable software, connected hardware, or cohesive branding.",
    outputs: ["System & UI architecture", "End-to-end engineering", "Quality verification"],
  },
  {
    number: "03",
    title: "Create the Impact",
    description:
      "We launch, document, and hand over a dependable solution built to operate smoothly, strengthen credibility, and support lasting growth.",
    outputs: ["Deployment & launch", "Clear documentation", "Measurable readiness"],
  },
];

export const AUDIENCES: AudienceItem[] = [
  {
    number: "01",
    title: "Startups & Entrepreneurs",
    description:
      "Turn early concepts into credible digital products, sharp brand foundations, and scalable architectures ready for launch.",
    engagements: ["MVP web & app engineering", "Brand identity & launch presence", "Prototype development"],
    linkLabel: "Start Your Project",
    linkTo: "/contact",
  },
  {
    number: "02",
    title: "Small & Medium Businesses",
    description:
      "Strengthen market presence and streamline operations with fast websites, commerce storefronts, workflow apps, and digital reach.",
    engagements: ["Corporate & e-commerce websites", "Custom operational apps", "Digital marketing & branding"],
    linkLabel: "Explore Services",
    linkTo: "/services",
  },
  {
    number: "03",
    title: "Educational Institutions",
    description:
      "Support technical programs, institutional platforms, and research initiatives with disciplined software, IoT, AI, and documentation.",
    engagements: ["Institutional web platforms", "IoT & AI lab solutions", "IEEE paper formatting"],
    linkLabel: "Explore Services",
    linkTo: "/services",
  },
  {
    number: "04",
    title: "Students & Innovators",
    description:
      "Move technical concepts from idea to demonstration with hands-on IoT/AI builds, structured IEEE papers, and ATS-ready resumes.",
    engagements: ["IoT, robotics & AI builds", "IEEE technical documentation", "ATS resume engineering"],
    linkLabel: "View Portfolio",
    linkTo: "/portfolio",
  },
  {
    number: "05",
    title: "Event Organizers",
    description:
      "Deliver clear digital touchpoints for registrations, schedules, queue flows, and visual communication across conferences and programs.",
    engagements: ["Event websites & microsites", "Queue & registration apps", "Digital campaign creatives"],
    linkLabel: "Start Your Project",
    linkTo: "/contact",
  },
  {
    number: "06",
    title: "Organizations Seeking Digital Transformation",
    description:
      "Modernize legacy processes with connected software, applied AI workflows, cohesive brand systems, and maintainable web architecture.",
    engagements: ["Workflow digitization", "Applied AI & IoT integration", "Platform modernization"],
    linkLabel: "Explore Services",
    linkTo: "/services",
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "architecture-of-fast-corporate-websites",
    title: "The Architecture of Fast, Credible Corporate Websites",
    category: "Web",
    readTime: "4 min read",
    summary: "Why disciplined typography, clean component structure, and intentional whitespace outperform visual clutter.",
    body: [
      "A corporate website operates as an architectural space online. Visitors form an impression within seconds based not on decorative effects, but on clarity of hierarchy, speed of response, and whether the information structure feels calm and deliberate.",
      "High-performing corporate sites begin with restraint: limiting color systems to disciplined neutral grounds, restricting font families to two complementary roles, and keeping page sections focused on one clear idea each.",
      "Beneath the visual surface, maintainable component architecture matters just as much. Separating content structure from layout primitives ensures future pages, service expansions, and case studies stay consistent without expensive rewrites.",
      "When engineering speed and editorial clarity align, a website stops competing for attention and starts earning trust.",
    ],
    keyTakeaways: [
      "Restrained color and two-font systems strengthen corporate credibility.",
      "Clear information hierarchy reduces friction for decision-makers.",
      "Clean component separation supports long-term scalability.",
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/3d-rendering-black-white-background_23-2150498680.jpg",
    imageAlt: "3d rendering of black and white background",
  },
  {
    slug: "designing-ecommerce-for-clarity-and-conversion",
    title: "Designing Global E-Commerce Platforms Without Visual Noise",
    category: "Web",
    readTime: "5 min read",
    summary: "Structuring catalogs, product pages, and checkout flows so international customers buy with confidence.",
    body: [
      "Expanding an e-commerce storefront across markets exposes every weakness in its layout. Overloaded banners, inconsistent typography, and slow mobile images erode trust long before checkout.",
      "A calm merchandising layout places product photography, concise specifications, and pricing clarity at the center. Navigation should reflect how customers think about categories—not internal inventory codes.",
      "Checkout reliability depends on removing unnecessary fields, keeping validation feedback direct and readable, and ensuring every interactive control behaves predictably across mobile connections.",
    ],
    keyTakeaways: [
      "Prioritize mobile browsing speed and crisp product imagery.",
      "Keep navigation shallow and category labels intuitive.",
      "Streamline checkout to the essential fields and clear confirmation states.",
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/monochromatic-urban-minimal-landscape_23-2151012378.jpg",
    imageAlt: "Monochromatic urban minimal landscape",
  },
  {
    slug: "bridging-sensors-and-software-in-iot",
    title: "Bridging Sensors and Software in Practical IoT Systems",
    category: "AI/IoT",
    readTime: "6 min read",
    summary: "Key architectural principles for turning hardware prototypes like autonomous rovers into reliable connected systems.",
    body: [
      "Hardware projects often stall at the gap between a working sensor test on a bench and a dependable connected system. Treating electronics, firmware, and software interfaces as separate silos multiplies integration risk.",
      "Successful IoT architecture establishes clear data contracts early: what each sensor measures, how frequently readings transmit, and what fallback behavior activates when connectivity drops.",
      "Whether building an autonomous rover or an assistive device such as a smart walking stick, prioritizing safety, predictable latency, and human-readable telemetry turns complex engineering into trustworthy tools.",
    ],
    keyTakeaways: [
      "Define sensor-to-interface data contracts before full integration.",
      "Design safe offline and fallback states for physical hardware.",
      "Keep operator and user feedback immediate and unambiguous.",
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/geometrically-patterned-fabric_53876-90085.jpg",
    imageAlt: "Geometrically patterned fabric",
  },
  {
    slug: "from-research-concept-to-applied-ai-prototype",
    title: "Moving From Research Concept to Applied AI/ML Prototype",
    category: "AI/IoT",
    readTime: "5 min read",
    summary: "How disciplined problem scoping and clean data pipelines keep AI initiatives grounded in real utility.",
    body: [
      "Applied AI delivers value only when tied to a well-defined operational problem. Jumping straight to complex models without examining data quality or deployment constraints creates fragile demos.",
      "Start with a baseline: articulate the decision the model assists, establish clear evaluation criteria, and map how human operators review or override predictions.",
      "Combining AI/ML research rigor with practical software delivery bridges the distance between academic exploration, patent documentation, and usable systems.",
    ],
    keyTakeaways: [
      "Scope the real-world decision before selecting model architecture.",
      "Build reproducible evaluation pipelines from day one.",
      "Pair model outputs with clear human-readable interfaces.",
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/abstract-flow-background_1048-6604.jpg",
    imageAlt: "Abstract flow background",
  },
  {
    slug: "why-monochrome-restraint-builds-brand-authority",
    title: "Why Restraint Builds Stronger Brand Authority",
    category: "Branding",
    readTime: "4 min read",
    summary: "How disciplined typography, spacing, and consistent visual systems signal maturity across digital touchpoints.",
    body: [
      "Emerging organizations frequently try to signal energy through excessive color, competing typefaces, and heavy gradients. Established companies achieve the opposite effect through consistency and calm.",
      "A disciplined brand system defines clear rules for logo placement, typographic scale, spacing rhythm, and imagery tone. When every pitch deck, web page, and social graphic obeys the same grammar, recognition compounds automatically.",
      "Visual restraint lets the substance of your engineering, products, and ideas take center stage.",
    ],
    keyTakeaways: [
      "Consistency across channels builds institutional trust.",
      "Use whitespace intentionally to sharpen message hierarchy.",
      "Document simple visual rules every team member can follow.",
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/window-that-lights-up-room_1160-386.jpg",
    imageAlt: "Window that lights up a room",
  },
  {
    slug: "aligning-brand-identity-with-digital-marketing",
    title: "Aligning Brand Identity With Digital Marketing Execution",
    category: "Branding",
    readTime: "4 min read",
    summary: "Connecting visual positioning to consistent campaign execution so outreach reinforces long-term credibility.",
    body: [
      "Digital marketing loses efficiency when campaign visuals drift away from the core brand identity. Audiences may click once, only to land on a website that feels disconnected from the message that brought them there.",
      "Aligning both disciplines starts with shared messaging pillars and modular graphic templates. Campaigns inherit the same typographic discipline and tone of voice as the flagship website.",
      "Over time, coherence lowers the cognitive effort required to remember what your company builds and stands for.",
    ],
    keyTakeaways: [
      "Keep campaign creatives visually aligned with landing pages.",
      "Build repeatable design templates for steady publishing.",
      "Lead digital messaging with clear outcomes and capabilities.",
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/empty-photo-frames-table-interior-design_23-2149454946.jpg",
    imageAlt: "Empty photo frames on table interior design",
  },
  {
    slug: "structuring-an-ats-ready-technical-resume",
    title: "Structuring an ATS-Ready Technical Resume That Reads Cleanly",
    category: "Careers",
    readTime: "4 min read",
    summary: "Practical formatting principles that help both parsing software and engineering recruiters evaluate your work quickly.",
    body: [
      "Many strong technical candidates are filtered out simply because their resumes rely on multi-column graphic templates, embedded icons, or dense paragraphs that automated tracking systems fail to parse cleanly.",
      "An effective ATS resume uses a single-column vertical hierarchy, standard section headings, consistent date formatting, and concise bullet points centered on technical contribution and scope.",
      "Clean structure respects both software parsers and the human reviewer scanning the page for clarity and engineering depth.",
    ],
    keyTakeaways: [
      "Avoid decorative graphics, progress bars, and complex nested tables.",
      "Use standard section headings and crisp action-oriented bullets.",
      "Tailor technical skill groupings directly to the target role.",
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/open-spiral-notepad-surrounded-with-stationeries-apple-smart-watch-office-desk_23-2148178636.jpg",
    imageAlt: "An open spiral notepad surrounded with stationeries,apple and smart watch on office desk",
  },
  {
    slug: "preparing-ieee-papers-with-editorial-precision",
    title: "Preparing IEEE Technical Papers With Editorial Precision",
    category: "Careers",
    readTime: "5 min read",
    summary: "Organizing abstracts, methodology sections, and citations to meet rigorous IEEE formatting expectations.",
    body: [
      "Sound research loses impact when presentation falls short of publication formatting guidelines. Inconsistent heading levels, poorly labeled figures, and incomplete references create unnecessary review friction.",
      "Begin by outlining the core narrative across standard sections: abstract, introduction, related context, system methodology, evaluation, and conclusion. Every figure and table should be legible in grayscale and clearly referenced in the text.",
      "Disciplined formatting signals attention to detail—allowing reviewers to focus immediately on the technical merit of your contribution.",
    ],
    keyTakeaways: [
      "Keep abstracts concise, objective, and focused on scope and results.",
      "Ensure diagrams and charts remain sharp in monochrome print.",
      "Verify citation numbering and reference completeness before submission.",
    ],
    imageSrc: "https://img.b2bpic.net/free-photo/3d-rendering-black-white-background_23-2150498685.jpg",
    imageAlt: "3d rendering of black and white background",
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = ["All", "Web", "Apps", "IoT-AI", "Branding"];
export const INSIGHT_CATEGORIES: InsightCategory[] = ["All", "Web", "AI/IoT", "Branding", "Careers"];

export const HERO_IMAGE = {
  src: "https://img.b2bpic.net/free-photo/greyscale-clouds-reflection-building_422131-25.jpg",
  alt: "Greyscale clouds reflection in a building",
};

export const ABOUT_HERO_IMAGE = {
  src: "https://img.b2bpic.net/free-photo/having-short-rest-with-coffee_1098-17055.jpg",
  alt: "Having short rest with coffee",
};
