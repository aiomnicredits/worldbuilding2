export interface NavItem {
  label: string;
  href: string;
}

export interface MetricItem {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  sublabel: string;
}

export interface OrbitCard {
  id: string;
  title: string;
  category: string;
  tag: string;
  image: string;
  metric: string;
  accent: string;
  angle: number; // degrees around the ring
  radiusX: number; // percentage/px multiplier
  radiusY: number;
  rotateZ: number;
}

export interface ServiceCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  timeline: string;
}

export interface ProcessPhase {
  id: string;
  step: string;
  label: string;
  shortLabel: string;
  duration: string;
  status: string;
  statusColor: string;
  badgeBg: string;
  badgeText: string;
  progress: number;
  summary: string;
  deliverables: string[];
  owner: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  project: string;
  rating: number;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  priceInr: string;
  priceUsd: string;
  cadence: string;
  featured?: boolean;
  badge?: string;
  ctaLabel: string;
  features: string[];
  timeline: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#solutions" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const HERO_QUICK_ACTIONS = [
  {
    label: "Build a Website",
    prompt: "I need a modern, high-converting website for my business with SEO and fast load speeds.",
    service: "Website Development",
  },
  {
    label: "Develop a Mobile App",
    prompt: "We want to launch a custom iOS and Android mobile app with sleek UI and real-time sync.",
    service: "Mobile App Development",
  },
  {
    label: "Custom IT Software",
    prompt: "Looking for custom SaaS, ERP/CRM, or workflow automation software tailored to our operations.",
    service: "Custom Software & SaaS",
  },
];

export const METRICS: MetricItem[] = [
  {
    value: 150,
    suffix: "+",
    label: "Projects Delivered",
    sublabel: "Web, mobile & enterprise systems",
  },
  {
    value: 50,
    suffix: "+",
    label: "Happy Clients",
    sublabel: "Startups to global enterprises",
  },
  {
    value: 10,
    suffix: "+",
    label: "Core IT Services",
    sublabel: "Full-stack product engineering",
  },
  {
    value: 4.9,
    suffix: "/5",
    decimals: 1,
    label: "Client Rating",
    sublabel: "Verified delivery satisfaction",
  },
];

export const ORBIT_CARDS: OrbitCard[] = [
  {
    id: "web-apps",
    title: "Web Apps",
    category: "Next.js & React",
    tag: "LIVE",
    image: "/images/service-web.jpg",
    metric: "99.9% Uptime",
    accent: "#111111",
    angle: 0,
    radiusX: 1,
    radiusY: 0.78,
    rotateZ: -3,
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps",
    category: "iOS & Android",
    tag: "NATIVE",
    image: "/images/service-mobile.jpg",
    metric: "4.9★ Store",
    accent: "#0F766E",
    angle: 36,
    radiusX: 1.02,
    radiusY: 0.85,
    rotateZ: 4,
  },
  {
    id: "ecommerce",
    title: "E-Commerce",
    category: "D2C Storefronts",
    tag: "GROWTH",
    image: "/images/service-ecommerce.jpg",
    metric: "+42% Conv.",
    accent: "#B45309",
    angle: 72,
    radiusX: 1.05,
    radiusY: 0.8,
    rotateZ: -5,
  },
  {
    id: "saas-dashboards",
    title: "SaaS Dashboards",
    category: "Analytics & BI",
    tag: "REALTIME",
    image: "/images/service-saas.jpg",
    metric: "<120ms API",
    accent: "#1D4ED8",
    angle: 108,
    radiusX: 0.98,
    radiusY: 0.86,
    rotateZ: 3,
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    category: "LLM Workflows",
    tag: "SMART",
    image: "/images/orbit-analytics.jpg",
    metric: "8x Faster",
    accent: "#4338CA",
    angle: 144,
    radiusX: 1.04,
    radiusY: 0.82,
    rotateZ: -4,
  },
  {
    id: "cloud-systems",
    title: "Cloud Systems",
    category: "AWS & DevOps",
    tag: "SCALE",
    image: "/images/service-cloud.jpg",
    metric: "Auto-Scaled",
    accent: "#0369A1",
    angle: 180,
    radiusX: 1.0,
    radiusY: 0.78,
    rotateZ: 5,
  },
  {
    id: "ui-ux",
    title: "UI/UX Systems",
    category: "Design Tokens",
    tag: "CRAFT",
    image: "/images/service-uiux.jpg",
    metric: "Figma → Code",
    accent: "#BE123C",
    angle: 216,
    radiusX: 1.03,
    radiusY: 0.84,
    rotateZ: -3,
  },
  {
    id: "crm-erp",
    title: "CRM / ERP",
    category: "Internal Ops",
    tag: "ENTERPRISE",
    image: "/images/orbit-team.jpg",
    metric: "100% Custom",
    accent: "#15803D",
    angle: 252,
    radiusX: 1.06,
    radiusY: 0.8,
    rotateZ: 4,
  },
  {
    id: "fintech-portal",
    title: "Client Portals",
    category: "Secure Access",
    tag: "SOC-READY",
    image: "/images/orbit-collab.jpg",
    metric: "RBAC + SSO",
    accent: "#334155",
    angle: 288,
    radiusX: 0.99,
    radiusY: 0.86,
    rotateZ: -4,
  },
  {
    id: "api-hubs",
    title: "API & Integrations",
    category: "Payments & Sync",
    tag: "CONNECTED",
    image: "/images/orbit-tech.jpg",
    metric: "Zero Friction",
    accent: "#7C2D12",
    angle: 324,
    radiusX: 1.02,
    radiusY: 0.82,
    rotateZ: 2,
  },
];

export const SERVICES: ServiceCard[] = [
  {
    id: "web-dev",
    title: "Website Development",
    subtitle: "Custom React, Next.js & responsive business sites",
    description:
      "Fast, accessible, SEO-architected marketing sites and editorial corporate platforms engineered for high conversion.",
    image: "/images/service-web.jpg",
    tags: ["Next.js", "React", "SEO"],
    timeline: "3–5 weeks",
  },
  {
    id: "mobile-dev",
    title: "Mobile App Development",
    subtitle: "Native & cross-platform iOS/Android apps",
    description:
      "Fluid 60fps consumer and enterprise mobile apps built with React Native, Flutter, or native Swift & Kotlin stacks.",
    image: "/images/service-mobile.jpg",
    tags: ["iOS", "Android", "Flutter"],
    timeline: "6–12 weeks",
  },
  {
    id: "saas-software",
    title: "Custom Software & SaaS",
    subtitle: "Enterprise web apps, ERPs, CRMs & admin dashboards",
    description:
      "Multi-tenant SaaS products, role-based dashboards, automated billing, and internal operational tools built to scale.",
    image: "/images/service-saas.jpg",
    tags: ["SaaS", "ERP / CRM", "APIs"],
    timeline: "8–16 weeks",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Solutions",
    subtitle: "High-converting online stores with payment gateways",
    description:
      "Headless storefronts, Razorpay/Stripe checkout, real-time inventory sync, and blazing-fast mobile shopping flows.",
    image: "/images/service-ecommerce.jpg",
    tags: ["Shopify", "Headless", "Payments"],
    timeline: "4–8 weeks",
  },
  {
    id: "ui-ux",
    title: "UI/UX & Product Design",
    subtitle: "Interactive prototypes, dark/light design systems",
    description:
      "Research-backed UX flows, Figma component libraries, and motion-first prototypes ready for rapid engineering handoff.",
    image: "/images/service-uiux.jpg",
    tags: ["Figma", "Prototyping", "Design Systems"],
    timeline: "2–4 weeks",
  },
  {
    id: "cloud-ai",
    title: "Cloud, API & AI Integration",
    subtitle: "Automation, third-party APIs & scalable hosting",
    description:
      "AI copilots, workflow automation, CI/CD pipelines, and resilient cloud infrastructure across AWS, GCP, and Vercel.",
    image: "/images/service-cloud.jpg",
    tags: ["AI Agents", "AWS", "DevOps"],
    timeline: "3–10 weeks",
  },
];

export const PROCESS_FEATURES: string[] = [
  "Agile sprints with weekly live demos",
  "Dedicated IT & design team",
  "Clean, scalable, SEO-ready architecture",
  "Post-launch maintenance & support",
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    id: "discovery",
    step: "01",
    label: "Discovery & UX",
    shortLabel: "Discovery",
    duration: "Week 1–2",
    status: "In Review",
    statusColor: "#D97706",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-700",
    progress: 25,
    summary:
      "Stakeholder workshops, system architecture mapping, user journeys, and clickable Figma prototypes.",
    deliverables: [
      "Product Requirements & Architecture Spec",
      "Information Architecture & Wireframes",
      "Interactive High-Fidelity Design System",
    ],
    owner: "Product Lead & UX Architect",
  },
  {
    id: "development",
    step: "02",
    label: "Development",
    shortLabel: "Build",
    duration: "Week 3–7",
    status: "Active Sprint",
    statusColor: "#2563EB",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-700",
    progress: 62,
    summary:
      "Modular frontend, resilient APIs, database modeling, and automated CI previews shared every Friday.",
    deliverables: [
      "Production Next.js / Mobile Codebase",
      "REST / GraphQL APIs & Auth Integration",
      "Weekly Staging Link & Live Sprint Demo",
    ],
    owner: "Senior Full-Stack Squad",
  },
  {
    id: "qa",
    step: "03",
    label: "QA & Testing",
    shortLabel: "QA",
    duration: "Week 8",
    status: "Verified",
    statusColor: "#7C3AED",
    badgeBg: "bg-violet-50",
    badgeText: "text-violet-700",
    progress: 86,
    summary:
      "Cross-device responsiveness, Core Web Vitals tuning, security hardening, and automated regression checks.",
    deliverables: [
      "Automated E2E & API Load Test Report",
      "Lighthouse Performance & SEO Audit",
      "Security, Accessibility & UAT Sign-off",
    ],
    owner: "QA Automation Engineer",
  },
  {
    id: "deployment",
    step: "04",
    label: "Deployment & Support",
    shortLabel: "Launch",
    duration: "Week 9+",
    status: "Live & Monitored",
    statusColor: "#059669",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-700",
    progress: 100,
    summary:
      "Zero-downtime cloud rollout, observability dashboards, team handover training, and proactive SLA support.",
    deliverables: [
      "Cloud Deployment, SSL & CDN Tuning",
      "Real-time Error & Uptime Monitoring",
      "Dedicated Maintenance & Growth Roadmap",
    ],
    owner: "DevOps & Support Lead",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "World Building rebuilt our entire customer web platform and mobile app in under ten weeks. Our checkout conversions jumped by 42% within the first month, and their weekly sprint demos made the entire build effortless.",
    name: "Aarav Mehta",
    role: "Founder & CEO",
    company: "FinEdge Logistics",
    project: "Custom SaaS & Mobile App",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "From architecture planning to final launch, their engineers thought like product owners. They delivered a crisp Next.js storefront integrated with our ERP and payment stack with zero downtime during peak traffic.",
    name: "Priya Nair",
    role: "VP of Digital Commerce",
    company: "Kora Living",
    project: "Headless E-Commerce",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "Rarely do you find an IT partner with this level of visual taste and backend discipline. The internal analytics dashboard they engineered saved our operations team over 18 hours of manual reporting every week.",
    name: "Rohan Deshmukh",
    role: "Chief Operating Officer",
    company: "Helios Health Systems",
    project: "Enterprise CRM & Dashboard",
    rating: 5,
  },
  {
    id: "t4",
    quote:
      "Responsive communication, transparent pricing, and clean code our in-house developers genuinely enjoy working on. World Building feels like an extension of our own engineering leadership.",
    name: "Neha Kulkarni",
    role: "Head of Product",
    company: "VervePay India",
    project: "Design System & Web Portal",
    rating: 5,
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter Website",
    tagline: "For ambitious businesses launching a sharp, high-converting web presence.",
    priceInr: "₹45,000",
    priceUsd: "$599",
    cadence: "one-time project",
    ctaLabel: "Start Starter Site",
    timeline: "2–4 Weeks",
    features: [
      "Custom responsive business website (up to 6 pages)",
      "Modern UI/UX design aligned with your brand",
      "Technical SEO, schema & speed optimization",
      "Contact form & instant WhatsApp integration",
      "Analytics setup & smooth mobile launch",
    ],
  },
  {
    id: "growth",
    name: "Growth App & Web",
    tagline: "Full-stack web application or mobile app built to scale revenue and ops.",
    priceInr: "₹1,45,000",
    priceUsd: "$1,799",
    cadence: "starting package",
    featured: true,
    badge: "Most Popular",
    ctaLabel: "Launch Growth Build",
    timeline: "6–10 Weeks",
    features: [
      "Custom web application or cross-platform mobile app",
      "Secure admin dashboard & role-based access",
      "Third-party API, CRM & payment gateway integration",
      "Agile sprints with weekly live progress demos",
      "3 months post-launch maintenance & priority support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise Custom IT",
    tagline: "Tailored SaaS platforms, ERPs, AI automation & dedicated product squads.",
    priceInr: "Custom",
    priceUsd: "Custom",
    cadence: "scoped proposal",
    ctaLabel: "Book Architecture Call",
    timeline: "Dedicated Roadmap",
    features: [
      "Full-scale SaaS, custom ERP/CRM & cloud systems",
      "Dedicated engineering, QA & product design team",
      "AI workflow automation & legacy modernization",
      "High-availability AWS / GCP / Vercel architecture",
      "Dedicated account lead with priority SLA",
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What IT and software services does World Building provide?",
    answer:
      "World Building delivers end-to-end software engineering — including responsive websites (React/Next.js), iOS and Android mobile apps, custom SaaS platforms, ERP/CRM systems, e-commerce storefronts, UI/UX design systems, cloud infrastructure, API integrations, and AI-powered workflow automation.",
  },
  {
    id: "faq-2",
    question: "How long does it take to build a website or mobile app?",
    answer:
      "A high-converting marketing or corporate website typically launches in 2 to 5 weeks. Custom web applications, e-commerce platforms, and cross-platform mobile apps generally take 6 to 12 weeks depending on scope, integrations, and approval cycles. Every project includes a clear milestone timeline upfront.",
  },
  {
    id: "faq-3",
    question: "Do you provide post-launch maintenance and hosting?",
    answer:
      "Yes. We handle managed cloud deployment (Vercel, AWS, GCP), SSL, monitoring, automated backups, security patches, and ongoing feature enhancements. Our Growth package includes 3 months of post-launch support, and Enterprise clients receive flexible priority SLA plans.",
  },
  {
    id: "faq-4",
    question: "Can you redesign or upgrade my existing website?",
    answer:
      "Absolutely. We audit your existing site's UX, performance, SEO health, and codebase, then rebuild or modernize it without losing search equity, customer data, or critical workflows — often improving load speeds by 2–4x and noticeably lifting conversions.",
  },
  {
    id: "faq-5",
    question: "How do we get started with a project?",
    answer:
      "Use the project prompt bar at the top of the page or click 'Start a Project' to share your idea, timeline, and goals. Our solution architect responds within 24 hours with a tailored scope, clear estimate, and a link to book a quick discovery call.",
  },
];

export const FOOTER_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#solutions" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const FOOTER_SERVICES = [
  "Website Development",
  "Mobile App Development",
  "Custom Software & SaaS",
  "E-Commerce Solutions",
  "UI/UX & Product Design",
  "Cloud & AI Integration",
];
