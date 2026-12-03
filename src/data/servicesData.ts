import { ServiceItem } from "@/types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web-development",
    slug: "web-development",
    title: "Web & Full-Stack Development",
    shortTitle: "Web Development",
    badge: "Core Engineering",
    tagline: "High-performance websites, portals, and full-stack web applications engineered for speed, conversion, and scale.",
    description:
      "We design and develop custom websites and web applications that outperform generic templates. Using modern frameworks like Next.js, React, and TypeScript, we deliver sub-second load times, responsive perfection, and clean architectures that drive real revenue.",
    iconName: "Globe",
    heroSnippet: "Next.js 14 App Router • TypeScript • Tailwind CSS • SEO Optimized • Sub-second TTFB",
    benefits: [
      "Sub-second load times optimized for Google Core Web Vitals",
      "Pixel-perfect responsive design across mobile, tablet, and ultra-wide screens",
      "Native SEO architecture with JSON-LD structured data and dynamic metadata",
      "Direct integration with WhatsApp, CRMs, payment gateways, and databases",
      "Clean, modular codebase with zero proprietary platform lock-in",
    ],
    deliverables: [
      "Custom Next.js / React Web Application or Website",
      "Fully Responsive Layout (Mobile, Tablet, Desktop)",
      "Technical SEO Setup (Sitemap, Open Graph, JSON-LD Schema)",
      "Form Integrations with Spam Protection and Instant WhatsApp / Email Alerts",
      "Deployment on Vercel / Cloudflare with Custom Domain & SSL",
      "Complete Source Code & Documentation Handover",
    ],
    features: [
      {
        title: "Modern Next.js & React Architecture",
        description: "Server-side rendering (SSR), static site generation (SSG), and client-side hydration for maximum speed and SEO dominance.",
      },
      {
        title: "High-Converting Landing Pages",
        description: "Laser-focused landing pages designed around user psychology, clear visual hierarchy, and persuasive microcopy.",
      },
      {
        title: "E-Commerce & Digital Catalogs",
        description: "Fast, frictionless checkout experiences, payment gateway integration (Stripe, Razorpay, UPI), and automated inventory updates.",
      },
      {
        title: "Client & Customer Portals",
        description: "Secure, authenticated dashboards where your clients can submit requests, view invoices, and track milestones.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Supabase", "Vercel"],
    idealFor: [
      "Businesses needing a credible, modern digital presence",
      "SaaS founders launching high-converting landing pages",
      "Companies replacing outdated WordPress/Wix sites with lightning-fast modern tech",
      "Service providers wanting 24/7 lead capture and automation",
    ],
    processSteps: [
      { step: "01", title: "Information Architecture", description: "Mapping user journeys, wireframing conversion funnels, and structuring page content." },
      { step: "02", title: "UI/UX Design", description: "Crafting modern, accessible, and brand-aligned visual design systems." },
      { step: "03", title: "Frontend & Backend Development", description: "Writing clean, type-safe Next.js code with API routes and database schemas." },
      { step: "04", title: "Performance & SEO Audit", description: "Optimizing Lighthouse scores to 95+, verifying responsiveness, and indexing schemas." },
      { step: "05", title: "Deployment & Analytics", description: "Deploying with SSL, configuring DNS, and integrating GA4 / Search Console." },
    ],
    faqs: [
      {
        question: "Why choose custom Next.js development over WordPress or Wix?",
        answer: "WordPress and drag-and-drop builders suffer from plugin bloat, sluggish load speeds, security vulnerabilities, and limited customization. Next.js delivers 3x faster page loads, flawless security, superior Google SEO rankings, and full ownership without monthly builder fees.",
      },
      {
        question: "Do I own 100% of the website code and design?",
        answer: "Yes. You receive full ownership of the entire repository, codebase, designs, and domain configurations upon completion. There is zero vendor lock-in.",
      },
      {
        question: "How long does a typical web development project take?",
        answer: "Standard landing pages and high-impact business websites are typically delivered within 1 to 2 weeks. Comprehensive full-stack web applications and custom portals generally take 3 to 6 weeks depending on scope.",
      },
    ],
  },
  {
    id: "software-development",
    slug: "software-development",
    title: "Custom Software Development",
    shortTitle: "Software Development",
    badge: "Enterprise Grade",
    tagline: "Tailored business software, internal dashboards, secure APIs, and management systems built to solve operational bottlenecks.",
    description:
      "When off-the-shelf software falls short, Maviya Attar Technologies designs and builds custom software tailored to your specific business logic. From internal operations tools and ERP dashboards to custom database systems, we engineer software that saves hours every day.",
    iconName: "Cpu",
    heroSnippet: "Custom Business Logic • PostgreSQL / MongoDB • REST / GraphQL APIs • Enterprise Security",
    benefits: [
      "Eliminate repetitive manual data entry and spreadsheet chaos",
      "Centralize operations in one unified, real-time dashboard",
      "Role-based access control (RBAC) ensuring data security",
      "Seamless integration with existing tools, payment gateways, and hardware",
      "Scalable database architecture built to handle millions of records",
    ],
    deliverables: [
      "Full Custom Software Application with Tailored Business Logic",
      "Admin Control Panel with Granular Permissions & Audit Logs",
      "RESTful API & Database Architecture",
      "Data Export, Reporting, and Visual Analytics Modules",
      "Automated Database Backups & Secure Cloud Hosting Setup",
    ],
    features: [
      {
        title: "Internal Management & ERP Dashboards",
        description: "Custom portals for inventory tracking, order management, staff dispatch, and vendor administration.",
      },
      {
        title: "Secure API Development & Integrations",
        description: "High-throughput, authenticated REST and GraphQL APIs with automated documentation (Swagger/OpenAPI).",
      },
      {
        title: "Database Modeling & Optimization",
        description: "Optimized relational (PostgreSQL) and document (MongoDB) database architectures with automated indexing and backups.",
      },
      {
        title: "Role-Based Access Control (RBAC)",
        description: "Granular user permission matrices ensuring employees only access data relevant to their role.",
      },
    ],
    techStack: ["Node.js", "TypeScript", "Next.js", "PostgreSQL", "Prisma", "Redis", "Docker", "AWS / VPS"],
    idealFor: [
      "Growing companies outgrowing Excel and Google Sheets",
      "Businesses with unique operational workflows not served by off-the-shelf SaaS",
      "Companies wanting private internal tooling with zero per-user subscription fees",
      "Organizations modernizing legacy desktop or mainframe systems",
    ],
    processSteps: [
      { step: "01", title: "Workflow Mapping", description: "Documenting every step of your internal business operations and edge cases." },
      { step: "02", title: "Database & API Design", description: "Creating normalized schemas, API contracts, and security architecture." },
      { step: "03", title: "Core Software Engineering", description: "Developing backend services, frontend dashboard UI, and business logic." },
      { step: "04", title: "Internal Testing & QA", description: "Simulating heavy workloads, validating data integrity, and conducting user acceptance testing." },
      { step: "05", title: "Deployment & Training", description: "Deploying to secure cloud servers and providing step-by-step documentation." },
    ],
    faqs: [
      {
        question: "Why should we build custom software instead of paying for existing SaaS subscriptions?",
        answer: "SaaS subscriptions charge per-user fees that escalate as you grow, force your team into rigid workflows, and risk vendor price hikes. Custom software is a one-time capital asset built exactly to your workflow, with zero recurring user licensing fees and 100% data sovereignty.",
      },
      {
        question: "Can the custom software integrate with our existing accounting/CRM tools?",
        answer: "Absolutely. We build custom API connectors for Tally, Zoho, Salesforce, Google Workspace, WhatsApp, payment gateways, and custom legacy databases.",
      },
      {
        question: "How is our business data kept secure?",
        answer: "We employ industry-standard encryption in transit (TLS 1.3) and at rest (AES-256), parameterized queries to prevent SQL injection, JWT/session authentication, and automated encrypted backups.",
      },
    ],
  },
  {
    id: "automation",
    slug: "automation",
    title: "Business Process Automation",
    shortTitle: "Automation",
    badge: "Operational Leverage",
    tagline: "Connect your tools, automate repetitive tasks, sync data across platforms, and let your business run on autopilot.",
    description:
      "Manual workflows cost thousands of hours and cause costly human errors. We engineer robust automated pipelines connecting your website, CRM, databases, payment gateways, communication channels, and accounting software into a cohesive, self-running ecosystem.",
    iconName: "Workflow",
    heroSnippet: "Webhook Pipelines • Zero-Latency Data Sync • Error-Resilient Workflows • Auto-Reporting",
    benefits: [
      "Save 20–40+ hours per week of manual data copying and follow-ups",
      "Instant response to new customer inquiries within seconds",
      "100% data consistency across CRMs, spreadsheets, and databases",
      "Automated invoice generation, payment reminders, and status updates",
      "Self-healing workflows with instant Telegram / WhatsApp error alerts",
    ],
    deliverables: [
      "Custom Automated Workflow Orchestration",
      "Webhook Ingestion & Data Transformation Handlers",
      "Multi-Platform Sync (CRM, WhatsApp, Email, Sheets, Invoicing)",
      "Automated Scheduled Jobs & Heartbeat Monitoring",
      "Visual Documentation & Workflow Handoff Guide",
    ],
    features: [
      {
        title: "Lead Capture & Instant Dispatch",
        description: "New website or Meta ad leads are instantly qualified, saved to database, notified to sales team via WhatsApp, and greeted via SMS/Email.",
      },
      {
        title: "E-Commerce & Order Automation",
        description: "Auto-generate tax invoices, send shipping tracking notifications via WhatsApp, update inventory, and notify warehouse staff.",
      },
      {
        title: "Financial & Billing Workflows",
        description: "Automated payment link generation, recurring invoice alerts, payment reconciliation, and accountant report generation.",
      },
      {
        title: "Multi-App Data Synchronization",
        description: "Bi-directional real-time data sync between legacy software, cloud CRMs, Google Sheets, and PostgreSQL databases.",
      },
    ],
    techStack: ["n8n", "Node.js", "Webhooks", "REST APIs", "PostgreSQL", "Redis", "Cloudflare Workers", "Cron"],
    idealFor: [
      "Businesses handling high inquiry or order volumes manually",
      "Agencies managing client onboarding and reporting workflows",
      "Service businesses losing leads due to slow response times",
      "Companies wanting to connect disconnected software tools",
    ],
    processSteps: [
      { step: "01", title: "Workflow Audit", description: "Identifying manual bottlenecks, repetitive tasks, and integration endpoints." },
      { step: "02", title: "Pipeline Architecture", description: "Designing logic trees, fallback conditions, and error-handling mechanisms." },
      { step: "03", title: "Workflow Building & Testing", description: "Connecting APIs, mapping payloads, and validating real payload scenarios." },
      { step: "04", title: "Stress & Exception Testing", description: "Simulating rate limits, network drops, and payload mutations." },
      { step: "05", title: "Live Handover & Monitoring", description: "Activating production pipelines with automated uptime monitoring." },
    ],
    faqs: [
      {
        question: "What happens if a third-party service goes down?",
        answer: "We engineer retry queues and error-handling dead-letter pipelines. If an API temporarily fails, the workflow queues the event, retries automatically with exponential backoff, and sends an alert to your administrator.",
      },
      {
        question: "Do we need to pay for expensive Zapier or Make subscriptions?",
        answer: "No. We specialize in self-hosted and cloud n8n architectures, which allow unlimited executions without the exorbitant per-task pricing of Zapier.",
      },
    ],
  },
  {
    id: "ai-solutions",
    slug: "ai-solutions",
    title: "AI Solutions & Integrations",
    shortTitle: "AI Solutions",
    badge: "Next-Gen Tech",
    tagline: "Deploy custom AI agents, LLM integrations, intelligent document parsing, and vision workflows tailored to your business.",
    description:
      "Move beyond generic AI hype. We build practical, ROI-driven artificial intelligence systems: custom AI knowledge assistants that know your company documentation, automated invoice and document extraction, computer vision classification, and autonomous reasoning agents.",
    iconName: "Sparkles",
    heroSnippet: "RAG Knowledge Bases • Claude / OpenAI APIs • Vision OCR • Custom AI Agents",
    benefits: [
      "24/7 intelligent customer service that resolves queries using your knowledge base",
      "Instant document extraction and data entry from PDFs, images, and invoices",
      "Automated content generation, summarization, and sentiment analysis",
      "Custom fine-tuning and retrieval-augmented generation (RAG) on private data",
      "Private data boundary ensuring your proprietary business data is never leaked",
    ],
    deliverables: [
      "Custom AI Application or Integration Module",
      "Vector Database & RAG Pipeline Setup",
      "Intelligent Chatbot Interface (Web, WhatsApp, or API)",
      "Automated Document / Image Processing Pipeline",
      "Model Evaluation, Guardrails & Security Layer",
    ],
    features: [
      {
        title: "Enterprise RAG & Knowledge Assistants",
        description: "AI assistants connected to your internal manuals, product catalogs, and policies with zero hallucination and source citations.",
      },
      {
        title: "Document OCR & Extraction",
        description: "Extract structured data from scanned invoices, receipts, KYC documents, and handwritten notes directly into your database.",
      },
      {
        title: "Computer Vision & Visual Inspection",
        description: "Image classification, defect detection, and optical character recognition for manufacturing, retail, and security.",
      },
      {
        title: "Autonomous AI Workflow Agents",
        description: "Multi-step reasoning agents capable of searching internal databases, executing actions, and generating verified reports.",
      },
    ],
    techStack: ["OpenAI API", "Anthropic Claude", "LangChain / LlamaIndex", "Pinecone / pgvector", "Python", "Node.js", "FastAPI"],
    idealFor: [
      "Companies with large technical or customer support documentation",
      "Firms processing high volumes of paper/PDF invoices and records",
      "Founders building AI-native SaaS products and applications",
      "Businesses wanting to automate complex text and visual analysis",
    ],
    processSteps: [
      { step: "01", title: "Feasibility & Data Assessment", description: "Evaluating source data quality, model selection, and accuracy thresholds." },
      { step: "02", title: "Vector Pipeline & Chunking", description: "Building data ingestion pipelines, embeddings, and vector indexing." },
      { step: "03", title: "Prompt Engineering & Guardrails", description: "Implementing strict system prompts, fallback boundaries, and sanitization." },
      { step: "04", title: "Integration & Benchmark Testing", description: "Benchmarking accuracy, latency, and token cost optimization." },
      { step: "05", title: "Production Deployment", description: "Deploying API endpoints with monitoring, rate limiting, and observability." },
    ],
    faqs: [
      {
        question: "Is our proprietary company data used to train public AI models?",
        answer: "Never. We use enterprise API endpoints with zero data retention and strict privacy agreements, or self-hosted open-source models (like Llama 3 / Mistral) entirely within your private cloud infrastructure.",
      },
      {
        question: "How do you prevent the AI from giving inaccurate answers (hallucinations)?",
        answer: "We implement Retrieval-Augmented Generation (RAG) with strict prompt constraints, requiring the AI to quote exclusively from your verified documents and return a graceful fallback when information is unavailable.",
      },
    ],
  },
  {
    id: "saas-development",
    slug: "saas-development",
    title: "SaaS Product Engineering",
    shortTitle: "SaaS Development",
    badge: "Scale Architecture",
    tagline: "Turn your software product vision into a scalable, secure, multi-tenant SaaS MVP ready for paying customers.",
    description:
      "We partner with founders and companies to build software-as-a-service products from architecture to launch. We handle multi-tenant authentication, automated recurring billing, role management, API layers, and responsive UI dashboards so you can focus on customer acquisition.",
    iconName: "Rocket",
    heroSnippet: "Multi-Tenant Architecture • Stripe / Razorpay Subscriptions • Auth0 / Clerk • Usage Analytics",
    benefits: [
      "Launch a production-ready MVP in weeks instead of months",
      "Scalable multi-tenant architecture designed for thousands of concurrent users",
      "Built-in subscription billing with tier gating, trials, and invoices",
      "Intuitive user dashboard with dark/light themes and responsive mobile UI",
      "Robust REST/GraphQL API for developer integrations and mobile apps",
    ],
    deliverables: [
      "Production-Ready SaaS Web Application",
      "Multi-Tenant Database & Authentication System",
      "Automated Recurring Billing & Invoicing (Stripe / Razorpay)",
      "Admin Super-User Portal for User & Subscription Management",
      "Automated CI/CD Pipeline & Cloud Deployment",
    ],
    features: [
      {
        title: "Multi-Tenant Database & Auth",
        description: "Secure data isolation per organization, team member invites, and granular role permissions.",
      },
      {
        title: "Subscription & Metered Billing",
        description: "Self-service customer billing portal, automated proration, dunning management, and webhooks.",
      },
      {
        title: "High-Speed Interactive Dashboards",
        description: "Real-time charts, data filtering, CSV/PDF exports, and responsive table views.",
      },
      {
        title: "Developer APIs & Webhooks",
        description: "API key generation, rate limiting, and outbound webhook delivery for your power users.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma / PostgreSQL", "Stripe / Razorpay", "Clerk / Supabase Auth", "AWS / Vercel"],
    idealFor: [
      "Non-technical founders looking for a high-velocity technical execution partner",
      "Agencies packaging their proprietary methodology into a recurring SaaS",
      "Enterprises building internal or customer-facing B2B software products",
    ],
    processSteps: [
      { step: "01", title: "Product Blueprint & MVP Scope", description: "Defining core value proposition, database schema, and MVP feature boundaries." },
      { step: "02", title: "UI/UX & Interactive Design", description: "Designing intuitive user onboarding, dashboard UI, and billing flows." },
      { step: "03", title: "Core Engineering & Billing", description: "Building multi-tenant backend, authentication, Stripe webhooks, and UI." },
      { step: "04", title: "Security & Load Audits", description: "Testing permission leakage, edge-case billing failures, and responsiveness." },
      { step: "05", title: "Go-To-Market Launch", description: "Deploying to production, configuring transactional emails, and handing over codebase." },
    ],
    faqs: [
      {
        question: "How long does it take to launch a SaaS MVP?",
        answer: "A well-scoped SaaS MVP with authentication, core feature workflow, billing, and dashboard typically takes between 4 to 8 weeks.",
      },
      {
        question: "Can we support Indian payment methods like UPI alongside international credit cards?",
        answer: "Yes. We configure multi-currency gateways (Razorpay, Stripe, Cashfree) that support Indian UPI, NetBanking, and global credit/debit cards seamlessly.",
      },
    ],
  },
  {
    id: "n8n-automation",
    slug: "n8n-automation",
    title: "n8n Workflow Automation",
    shortTitle: "n8n Automation",
    badge: "Open Source Power",
    tagline: "Enterprise workflow automation without per-task fees. Self-hosted, private, and unlimited execution power.",
    description:
      "n8n is the premier open-source workflow automation platform. We design, build, host, and maintain high-volume n8n automation systems that replace expensive Zapier setups while giving you complete data privacy and unlimited executions.",
    iconName: "GitFork",
    heroSnippet: "Self-Hosted n8n • Zero Per-Task Costs • Custom JS / Python Nodes • Sub-Second Webhooks",
    benefits: [
      "Eliminate skyrocketing Zapier / Make monthly task bills",
      "Execute millions of automated steps without extra per-task fees",
      "Keep 100% of sensitive customer and financial data on your own servers",
      "Custom JavaScript and Python nodes for complex data transformation",
      "Visual debugging, live execution logs, and automated error recovery",
    ],
    deliverables: [
      "Hardened Self-Hosted or Cloud n8n Installation",
      "Custom Multi-Node Workflow Configurations",
      "Webhook Ingestion Endpoints with Security Authentication",
      "Automated Server Backups & Execution History Pruning",
      "Workflow Source Code & Migration JSON Files",
    ],
    features: [
      {
        title: "Zapier to n8n Migration",
        description: "Seamlessly rebuild your complex Zapier or Make workflows in n8n, slashing 80%+ of your recurring software expenses.",
      },
      {
        title: "Custom API & Database Nodes",
        description: "Connect to obscure legacy software, internal SQL databases, and proprietary hardware APIs via custom HTTP nodes.",
      },
      {
        title: "Real-Time Event Processing",
        description: "Sub-second webhook listeners that ingest, filter, transform, and forward data across multiple systems instantly.",
      },
      {
        title: "AI-Powered n8n Pipelines",
        description: "Integrate LLMs, LangChain nodes, and vector search directly into your automated workflows.",
      },
    ],
    techStack: ["n8n", "Docker", "Node.js", "PostgreSQL", "Ubuntu VPS", "Cloudflare SSL", "Redis"],
    idealFor: [
      "Businesses paying hundreds of dollars monthly on Zapier or Make",
      "Companies with strict data privacy and GDPR/DPDP requirements",
      "Developers needing custom code execution inside workflow automations",
      "E-commerce stores processing thousands of order events daily",
    ],
    processSteps: [
      { step: "01", title: "Architecture Audit", description: "Cataloging all current tools, webhooks, trigger events, and data structures." },
      { step: "02", title: "n8n Infrastructure Setup", description: "Deploying secure, hardened n8n instance on Docker with SSL and automated backups." },
      { step: "03", title: "Workflow Construction", description: "Building nodes, data transforms, conditional routing, and error branches." },
      { step: "04", title: "Execution Stress Testing", description: "Running high-volume test payloads to verify zero drop-offs and resilience." },
      { step: "05", title: "Production Switchover", description: "Redirecting live webhooks and setting up heartbeat notifications." },
    ],
    faqs: [
      {
        question: "Why switch from SaaS automation tools to self-hosted n8n?",
        answer: "Self-hosted n8n removes per-task SaaS limits, gives you complete data ownership, and supports custom JavaScript/Python nodes for complex business logic.",
      },
      {
        question: "Do you provide maintenance for our n8n server?",
        answer: "Yes. We offer server maintenance, version updates, automated database backups, and uptime monitoring so your automation engine runs flawlessly 24/7.",
      },
    ],
  },
  {
    id: "whatsapp-automation",
    slug: "whatsapp-automation",
    title: "WhatsApp Business Automation",
    shortTitle: "WhatsApp Automation",
    badge: "Instant Conversion",
    tagline: "Turn WhatsApp into your highest-converting sales and customer support channel with 24/7 automated flows and API integration.",
    description:
      "In India and worldwide, WhatsApp is where customers are. We build official WhatsApp Business API integrations that instantly engage incoming leads, qualify requirements, collect orders, dispatch payment links, and send transactional alerts with 98% open rates.",
    iconName: "MessageSquare",
    heroSnippet: "Official WhatsApp Cloud API • Automated Qualification • Razorpay Links • CRM Sync",
    benefits: [
      "98% message open rate compared to 15-20% for traditional email",
      "Instant response to new customer inquiries in less than 5 seconds",
      "Automated lead qualification and CRM database insertion",
      "Send payment links, order invoices, and appointment reminders automatically",
      "Human handover mode when complex inquiries require your team's attention",
    ],
    deliverables: [
      "WhatsApp Business Cloud API Verification & Setup",
      "Automated Conversational Flow & Menu System",
      "CRM & Webhook Lead Sync (Google Sheets, Notion, PostgreSQL, Zoho)",
      "Approved Message Template Submissions (Marketing & Utility)",
      "Admin Control Panel & Live Chat Handover Workflow",
    ],
    features: [
      {
        title: "24/7 Lead Capture & Qualification Bot",
        description: "Engage visitors immediately, ask relevant qualification questions, and route warm leads directly to your sales team.",
      },
      {
        title: "Transactional Alerts & Invoicing",
        description: "Automatically send order confirmations, PDF invoices, tracking numbers, and appointment reminders via WhatsApp.",
      },
      {
        title: "Payment Collection on WhatsApp",
        description: "Generate and send dynamic UPI / payment gateway links right inside the chat with instant payment verification.",
      },
      {
        title: "CRM & Multi-Agent Inbox Integration",
        description: "Keep all conversation history synchronized with your CRM while enabling multiple team members to respond from one number.",
      },
    ],
    techStack: ["WhatsApp Cloud API", "Node.js", "n8n", "Meta Developer Platform", "Webhooks", "PostgreSQL"],
    idealFor: [
      "Service providers, clinics, and consultants handling direct customer inquiries",
      "Real estate and high-ticket B2B sales teams needing rapid response times",
      "E-commerce stores wanting to reduce abandoned carts and send tracking updates",
      "Local businesses in Solapur and across India wanting effortless lead generation",
    ],
    processSteps: [
      { step: "01", title: "Meta Verification & API Setup", description: "Registering phone number, verifying Meta Business Manager, and setting up Cloud API." },
      { step: "02", title: "Conversation Tree Design", description: "Mapping natural dialogue flows, decision branches, and fallback conditions." },
      { step: "03", title: "Webhook & CRM Connection", description: "Connecting WhatsApp webhooks to n8n, databases, and notification channels." },
      { step: "04", title: "Template Approval", description: "Submitting high-conversion utility and marketing templates for official Meta approval." },
      { step: "05", title: "Live Launch & Staff Training", description: "Activating live automation and training your team on human handover procedures." },
    ],
    faqs: [
      {
        question: "Can we keep our existing phone number?",
        answer: "Yes, you can use a fresh number or migrate an existing number to the official WhatsApp Business Cloud API. We guide you through the seamless Meta verification process.",
      },
      {
        question: "Will our number get banned?",
        answer: "No. Because we use the official Meta WhatsApp Business API with verified message templates and user opt-in best practices, your account operates 100% within Meta's official compliance policies.",
      },
    ],
  },
  {
    id: "bulk-email",
    slug: "bulk-email",
    title: "Bulk & Transactional Email Systems",
    shortTitle: "Bulk Email",
    badge: "High Deliverability",
    tagline: "Reliable, high-inbox-rate email infrastructure for transactional receipts, automated drip sequences, and marketing campaigns.",
    description:
      "Avoid the spam folder. We build dedicated, high-reputation email sending systems with proper SPF, DKIM, DMARC, and MX configurations. Send millions of transactional and marketing emails with maximum inbox deliverability and comprehensive open/click analytics.",
    iconName: "Mail",
    heroSnippet: "100% SPF/DKIM/DMARC Pass • Amazon SES / Resend • Automated Drips • Spam Score 0/10",
    benefits: [
      "Near 100% primary inbox deliverability with hardened DNS authentication",
      "Extremely low per-email cost using Amazon SES / self-hosted infrastructure",
      "Automated welcome sequences, onboarding drips, and cart recovery emails",
      "Real-time bounce, spam complaint, and unsubscribe suppression list management",
      "Custom HTML responsive email templates that look stunning on Outlook, Gmail, and Apple Mail",
    ],
    deliverables: [
      "Hardened Email Domain DNS Setup (SPF, DKIM, DMARC, BIMI, MX)",
      "High-Throughput SMTP / API Sending Infrastructure",
      "Automated Multi-Stage Drip Campaign Workflows",
      "Responsive, Brand-Aligned HTML Email Templates",
      "Deliverability & Domain Warmup Action Plan",
    ],
    features: [
      {
        title: "DNS & Deliverability Hardening",
        description: "Full configuration of SPF, DKIM (2048-bit), strict DMARC policies, and reverse DNS to guarantee sender authenticity.",
      },
      {
        title: "Transactional API Email Systems",
        description: "Sub-second delivery of password resets, order receipts, login OTPs, and notification alerts via clean APIs.",
      },
      {
        title: "Behavior-Triggered Drip Campaigns",
        description: "Automate user nurturing based on website actions, form completions, and product milestone triggers.",
      },
      {
        title: "Bounce & Reputation Guard",
        description: "Automated real-time suppression of invalid emails and hard bounces to protect your domain reputation forever.",
      },
    ],
    techStack: ["Amazon SES", "Resend", "Postmark", "Node.js", "n8n", "DNS / Cloudflare", "MJML"],
    idealFor: [
      "SaaS companies sending critical transactional notifications and alerts",
      "E-commerce stores running automated lifecycle marketing and abandoned cart drips",
      "Businesses moving away from overpriced email marketing suites (Mailchimp/Klaviyo)",
      "Founders needing reliable, scalable infrastructure from day one",
    ],
    processSteps: [
      { step: "01", title: "Domain & DNS Audit", description: "Checking current domain health, blacklist status, and DNS records." },
      { step: "02", title: "Authentication Configuration", description: "Configuring strict SPF, DKIM, DMARC, and custom return-path records." },
      { step: "03", title: "Infrastructure & API Integration", description: "Connecting SES/Resend to your application backend and automated workflows." },
      { step: "04", title: "Template Design & Testing", description: "Testing responsive HTML emails across 30+ email clients and dark modes." },
      { step: "05", title: "Domain Warmup Protocol", description: "Executing gradual sending volume increases to establish perfect IP reputation." },
    ],
    faqs: [
      {
        question: "Why do our emails currently land in the spam or promotions folder?",
        answer: "Missing or misconfigured SPF/DKIM/DMARC records, shared low-reputation IP addresses, improper HTML formatting, or high bounce rates trigger spam filters. We fix the root DNS and technical reputation issues to ensure inbox delivery.",
      },
      {
        question: "Why use Amazon SES or Resend instead of traditional email suites?",
        answer: "Dedicated APIs like Amazon SES and Resend deliver superior inbox placement, full SPF/DKIM/DMARC control, and high-volume scalability without restrictive subscriber caps.",
      },
    ],
  },
  {
    id: "marketing",
    slug: "marketing",
    title: "Marketing Technology & Growth Systems",
    shortTitle: "Marketing Tech",
    badge: "ROI Driven",
    tagline: "Technology-driven digital marketing: high-converting landing pages, server-side tracking, automated lead funnels, and attribution.",
    description:
      "Modern marketing is a software engineering discipline. We build high-conversion landing page funnels, configure accurate server-side Meta Conversions API (CAPI) and Google Analytics 4 tracking, and build automated lead qualification pipelines that maximize ad return on investment.",
    iconName: "BarChart3",
    heroSnippet: "Server-Side Meta CAPI • GA4 Attribution • Dynamic Landing Pages • 0% Ad Signal Loss",
    benefits: [
      "Eliminate iOS/adblocker tracking loss with server-side Conversion API (CAPI)",
      "High-converting landing pages designed specifically for Meta & Google Ad traffic",
      "Accurate attribution tracking revealing exactly which campaign generated revenue",
      "Automated lead scoring and instant routing to your sales representatives",
      "A/B testing architecture to systematically double conversion rates",
    ],
    deliverables: [
      "Custom High-Speed Ad Landing Page",
      "Server-Side Meta Pixel / Conversions API (CAPI) Setup",
      "Google Analytics 4 & Tag Manager Event Tracking Architecture",
      "Automated CRM & WhatsApp Lead Routing Funnel",
      "Conversion Rate Optimization (CRO) Audit & Recommendations",
    ],
    features: [
      {
        title: "Server-Side Meta CAPI Tracking",
        description: "Bypass browser adblockers and iOS privacy restrictions by streaming conversion events directly from server to Meta.",
      },
      {
        title: "Frictionless Conversion Landing Pages",
        description: "Sub-second loading landing pages with single-goal focus, social proof integration, and sticky mobile CTAs.",
      },
      {
        title: "Automated Lead Enrichment",
        description: "Automatically look up company information, location, and social profiles for incoming leads before your team calls.",
      },
      {
        title: "Live ROAS & Conversion Dashboards",
        description: "Unified analytics showing real cost-per-acquisition, lead conversion rates, and revenue attribution.",
      },
    ],
    techStack: ["Meta Conversions API", "Google Tag Manager", "GA4", "Cloudflare Workers", "Next.js", "n8n"],
    idealFor: [
      "Businesses running Meta or Google Ads suffering from signal loss and inaccurate reporting",
      "Companies wanting to lower cost-per-lead (CPL) through optimized landing pages",
      "Founders wanting a technical, scientific approach to customer acquisition",
    ],
    processSteps: [
      { step: "01", title: "Funnel & Tracking Audit", description: "Reviewing existing ad funnels, pixel tracking discrepancies, and drop-off points." },
      { step: "02", title: "Landing Page Engineering", description: "Developing blazing-fast, conversion-optimized landing pages with zero clutter." },
      { step: "03", title: "Server-Side CAPI Setup", description: "Deploying server-side event gateway for 100% accurate conversion matching." },
      { step: "04", title: "Automation & Routing", description: "Connecting lead forms to instant WhatsApp alerts and CRM database." },
      { step: "05", title: "Optimization & A/B Iteration", description: "Monitoring heatmaps, user recordings, and testing page variants for higher conversions." },
    ],
    faqs: [
      {
        question: "What is the difference between client-side pixel and server-side CAPI?",
        answer: "Client-side pixels run in the user's browser and are blocked by 30-40% of adblockers and Apple iOS privacy features. Server-side CAPI sends the conversion event directly from your server to Facebook, recovering 100% of conversion data and significantly improving ad targeting algorithms.",
      },
      {
        question: "Do you also create the landing page copy and design?",
        answer: "Yes. We craft high-converting copy, compelling value propositions, technical diagrams, and responsive layouts tailored to your target audience.",
      },
    ],
  },
];
