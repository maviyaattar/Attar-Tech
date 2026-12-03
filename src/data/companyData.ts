export const COMPANY_INFO = {
  name: "Maviya Attar Technologies",
  shortName: "MAT",
  founder: "Maviya Attar",
  tagline: "Software. Automation. AI. Digital Products.",
  heroHeading: "Build. Automate. Scale.",
  heroSubheading:
    "Custom software, modern websites, AI solutions, SaaS products, and business automation — engineered around your business goals.",
  domain: "https://tech.maviyaattar.dev",
  email: "contact@maviyaattar.dev",
  phone: "+91 9272486121",
  whatsappNumber: "919272486121",
  whatsappUrl: "https://wa.me/919272486121?text=Hello%20Maviya%20Attar%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project.",
  location: {
    city: "Solapur",
    state: "Maharashtra",
    country: "India",
    fullAddress: "Solapur, Maharashtra 413001, India",
  },
  socials: {
    github: "https://github.com/maviyaattar",
    linkedin: "https://linkedin.com/in/maviyaattar",
    twitter: "https://twitter.com/maviyaattar",
  },
};

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  {
    name: "Services",
    href: "/services",
    dropdown: [
      { name: "Web Development", href: "/services/web-development", desc: "Next.js, full-stack web apps, portals & landing pages" },
      { name: "Software Development", href: "/services/software-development", desc: "Custom business software, APIs, dashboards & tools" },
      { name: "Automation & Workflows", href: "/services/automation", desc: "Process automation, CRM sync & webhook integrations" },
      { name: "AI Solutions", href: "/services/ai-solutions", desc: "AI integrations, LLM workflows, chatbots & vision" },
      { name: "SaaS Development", href: "/services/saas-development", desc: "MVP build, multi-tenant auth, billing & admin portals" },
      { name: "n8n Automation", href: "/services/n8n-automation", desc: "Self-hosted & cloud workflow automation architectures" },
      { name: "WhatsApp Automation", href: "/services/whatsapp-automation", desc: "Official WhatsApp Business API & 24/7 lead bots" },
      { name: "Bulk Email Systems", href: "/services/bulk-email", desc: "Transactional & high-deliverability email pipelines" },
      { name: "Marketing Technology", href: "/services/marketing", desc: "High-conversion landing pages & attribution tracking" },
    ],
  },
  {
    name: "Templates",
    href: "/templates",
    dropdown: [
      { name: "All Templates", href: "/templates", desc: "Browse full marketplace of interactive demo templates" },
      { name: "Landing Pages", href: "/templates/landing-pages", desc: "High-converting single-page & campaign templates" },
      { name: "Business Websites", href: "/templates/business-websites", desc: "Corporate, agency & professional business layouts" },
      { name: "SaaS & App Layouts", href: "/templates/saas", desc: "SaaS landing pages, web apps & dashboard UI demos" },
      { name: "E-Commerce", href: "/templates/ecommerce", desc: "Modern storefronts & direct-to-consumer catalogs" },
    ],
  },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const TRUST_CAPABILITIES = [
  {
    id: "websites",
    title: "High-Performance Websites",
    description: "Lightning-fast Next.js websites built with sub-second page loads, SEO-first architecture, and mobile responsiveness.",
    icon: "Globe",
    badge: "Web Core",
  },
  {
    id: "fullstack",
    title: "Full-Stack Applications",
    description: "Robust end-to-end web apps with secure API layers, database design, modern authentication, and real-time features.",
    icon: "Layers",
    badge: "Architecture",
  },
  {
    id: "custom-software",
    title: "Custom Business Software",
    description: "Tailor-made internal business software, operations portals, ERP tooling, and inventory management systems.",
    icon: "Cpu",
    badge: "Enterprise",
  },
  {
    id: "saas",
    title: "SaaS Product Engineering",
    description: "From architecture to MVP launch: multi-tenant authentication, recurring subscription billing, and telemetry.",
    icon: "Rocket",
    badge: "Scale",
  },
  {
    id: "ai-solutions",
    title: "AI Integrations & Agents",
    description: "Custom generative AI pipelines, LLM-powered assistants, document intelligence, and semantic search.",
    icon: "Sparkles",
    badge: "AI Powered",
  },
  {
    id: "business-automation",
    title: "Business Process Automation",
    description: "Eliminate repetitive manual tasks by connecting disparate tools, webhooks, databases, and reporting systems.",
    icon: "Workflow",
    badge: "Efficiency",
  },
  {
    id: "n8n",
    title: "n8n Workflow Engineering",
    description: "Self-hosted, cost-effective workflow automation with custom nodes, robust error-handling, and complex branching.",
    icon: "GitFork",
    badge: "Zero Lock-in",
  },
  {
    id: "whatsapp",
    title: "WhatsApp Automation",
    description: "WhatsApp Business API integrations for automated lead qualification, instant notifications, and customer self-service.",
    icon: "MessageSquare",
    badge: "Conversational",
  },
  {
    id: "email",
    title: "Bulk & Transactional Email",
    description: "Dedicated email infrastructure, transactional triggers, SPF/DKIM/DMARC deliverability, and automated drip sequences.",
    icon: "Mail",
    badge: "Deliverability",
  },
  {
    id: "marketing-tech",
    title: "MarTech & Conversion Systems",
    description: "Conversion rate optimized landing pages, Meta Pixel / GA4 server-side tracking, and automated lead capture funnels.",
    icon: "BarChart3",
    badge: "Growth",
  },
  {
    id: "api-integrations",
    title: "API Integrations & Sync",
    description: "Custom REST & GraphQL integrations connecting CRMs, payment gateways, ERPs, and cloud storage.",
    icon: "Cable",
    badge: "Connectivity",
  },
  {
    id: "internal-tools",
    title: "Custom Internal Dashboards",
    description: "Interactive administrative control panels, metric analytics dashboards, and data visualization interfaces.",
    icon: "LayoutDashboard",
    badge: "Operations",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    phase: "Discover",
    title: "Understand the Business & Requirements",
    description:
      "We begin with a deep dive into your business workflow, technical bottlenecks, target audience, and precise system specifications. No guesswork — everything is mapped to real business objectives.",
    deliverables: ["Requirement Specification Document", "Architecture Feasibility Check", "Scope & Milestone Blueprint"],
  },
  {
    number: "02",
    phase: "Plan",
    title: "Architecture, UX & Execution Plan",
    description:
      "We design the technical architecture, database schemas, API contracts, user flows, and wireframes. We choose the right stack for longevity and zero vendor lock-in.",
    deliverables: ["System Architecture Blueprint", "Database Schema & API Specs", "Wireframes & UI Component Map"],
  },
  {
    number: "03",
    phase: "Design",
    title: "Visual Identity & Product Experience",
    description:
      "Every screen, interaction, and component is crafted with pixel precision. Clean typography, dark/light contrast, accessible UI states, and responsive breakpoints.",
    deliverables: ["High-Fidelity Interactive Prototypes", "Design System & Component Library", "Responsive Layout Specs"],
  },
  {
    number: "04",
    phase: "Build",
    title: "Modern Engineering & Systems Integration",
    description:
      "We write clean, typed, modular code using modern standards (Next.js, TypeScript, Node.js, n8n, Cloud APIs). Every API, workflow, and webhook is integrated seamlessly.",
    deliverables: ["Production Codebase", "Webhook & API Orchestration", "Database Migrations & Security Rules"],
  },
  {
    number: "05",
    phase: "Test",
    title: "Quality, Security & Performance Testing",
    description:
      "Comprehensive cross-device validation, Lighthouse speed optimization, edge-case handling, load testing, form validation, and end-to-end workflow verification.",
    deliverables: ["Cross-Device Responsive Audit", "Lighthouse 95+ Performance Audit", "Security & Error-Handling Verification"],
  },
  {
    number: "06",
    phase: "Launch",
    title: "Deployment, Analytics & Optimization",
    description:
      "Zero-downtime deployment to production infrastructure (Vercel, Cloudflare, VPS, AWS), SSL setup, DNS configuration, Google Search Console indexing, and analytics setup.",
    deliverables: ["Live Production Deployment", "Search Engine Indexing & Sitemap", "Monitoring, Analytics & Handover"],
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Custom-Built, Never Generic Templates",
    description:
      "We write clean, purposeful code tailored to your exact business operations instead of bloated, slow off-the-shelf site builders.",
    icon: "Code2",
  },
  {
    title: "Automation-First Mindset",
    description:
      "We don't just build static screens. We build systems that automate manual tasks, sync data across platforms, and capture leads 24/7.",
    icon: "Bot",
  },
  {
    title: "High Performance & Core Web Vitals",
    description:
      "Sub-second load times, optimized assets, zero layout shifts, and clean semantic markup designed to rank higher on Google.",
    icon: "Zap",
  },
  {
    title: "Direct Founder Engineering",
    description:
      "Work directly with senior developer Maviya Attar. No junior middleman layers, no agency miscommunications, and rapid iteration.",
    icon: "UserCheck",
  },
  {
    title: "Zero Vendor Lock-in",
    description:
      "You own 100% of your code, configurations, database, and accounts. Clean documentation and architecture make handoff seamless.",
    icon: "ShieldCheck",
  },
  {
    title: "Solapur Base with Global Delivery",
    description:
      "Proudly established in Solapur, Maharashtra with world-class engineering standards serving modern businesses locally and worldwide.",
    icon: "MapPin",
  },
];
