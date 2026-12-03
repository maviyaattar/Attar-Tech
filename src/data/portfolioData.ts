import { PortfolioItem } from "@/types";

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: "lead-automation-n8n",
    slug: "lead-automation-n8n",
    title: "Omnichannel Lead Ingestion & WhatsApp Dispatch Engine",
    clientType: "Demonstration Project",
    category: "Workflow Automation & AI",
    problem:
      "Businesses losing inbound leads from Facebook Ads and web forms due to average response times exceeding 4 hours, manual spreadsheet copying, and delayed sales team notification.",
    solution:
      "Engineered an automated n8n pipeline that listens to webhooks from Meta Ads and web landing pages, validates and enriches lead contact info, writes records to PostgreSQL, instantly fires an automated WhatsApp acknowledgment to the prospect within 3 seconds, and notifies the sales team via Telegram.",
    architecture:
      "Next.js Form / Meta Webhook ➔ Cloudflare Gateway ➔ Self-Hosted n8n Instance ➔ PostgreSQL Database ➔ WhatsApp Cloud API ➔ Sales Alert Hub",
    keyFeatures: [
      "Sub-3-second end-to-end lead qualification and customer greeting",
      "Automatic duplicate detection and lead scoring",
      "Fallback SMS and email trigger if WhatsApp delivery fails",
      "Encrypted audit logging and error recovery queues",
    ],
    technologies: ["n8n", "Node.js", "WhatsApp Cloud API", "PostgreSQL", "Docker", "Tailwind CSS"],
    liveStatus: "Active Engineering Showcase",
    timeline: "2 Weeks",
    deliverables: ["Self-Hosted n8n Workflow", "Webhook Security Gate", "PostgreSQL Database Schema", "WhatsApp Template Approvals"],
  },
  {
    id: "custom-erp-inventory",
    slug: "custom-erp-inventory",
    title: "Real-Time Multi-Warehouse Inventory & Order Dispatch Portal",
    clientType: "Demonstration Project",
    category: "Custom Software Development",
    problem:
      "A manufacturing firm operating across 3 distribution hubs struggled with stock discrepancies, delayed invoice generation in Excel, and zero visibility into low-stock thresholds.",
    solution:
      "Built a custom Next.js & PostgreSQL internal ERP dashboard featuring multi-location stock tracking, barcode/SKU scanning support, automated GST invoice PDF generation, and automated low-stock reorder triggers.",
    architecture:
      "Next.js App Router (Frontend/API) ➔ Prisma ORM ➔ PostgreSQL on AWS RDS ➔ Automated PDF Generator ➔ Role-Based Access Control (RBAC)",
    keyFeatures: [
      "Multi-hub real-time inventory ledger with audit trails",
      "Instant PDF tax invoice and packing slip generation with UPI QR codes",
      "Role-based access (Warehouse Staff, Sales Manager, Super Admin)",
      "Daily automated reconciliation email reports to management",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "PDFKit"],
    liveStatus: "Active Engineering Showcase",
    timeline: "4 Weeks",
    deliverables: ["Full-Stack Web Portal", "Multi-Tenant Database", "Automated Invoice Service", "User Role Matrix"],
  },
  {
    id: "ai-document-intelligence",
    slug: "ai-document-intelligence",
    title: "AI Document Intelligence & Vendor Invoice Parser",
    clientType: "Demonstration Project",
    category: "AI Solutions & OCR",
    problem:
      "Finance teams spending 25+ hours weekly manually extracting line items, invoice numbers, tax breakdowns, and vendor details from heterogeneous PDF and image invoices.",
    solution:
      "Developed an AI-powered extraction pipeline using Claude/GPT vision APIs with strict structured JSON output validation, verifying tax mathematics and automatically populating accounting tables with 99.4% field accuracy.",
    architecture:
      "Next.js Upload UI ➔ Fastify Processing API ➔ Vision AI Parser ➔ Math & Tax Validation Engine ➔ PostgreSQL Database Export",
    keyFeatures: [
      "Handles scanned PDFs, smartphone photos, and digital receipts",
      "Automatic detection of line items, tax components (CGST/SGST/IGST), and totals",
      "Human-in-the-loop review interface for edge cases",
      "One-click CSV/Excel export for Tally and ERP import",
    ],
    technologies: ["Python", "FastAPI", "OpenAI / Claude API", "Next.js", "PostgreSQL", "Tailwind CSS"],
    liveStatus: "Active Engineering Showcase",
    timeline: "3 Weeks",
    deliverables: ["AI Extraction Pipeline", "Review Dashboard UI", "REST API Endpoints", "Structured Output Guardrails"],
  },
  {
    id: "high-conversion-saas-landing",
    slug: "high-conversion-saas-landing",
    title: "Sub-Second Next.js Marketing & Onboarding Portal",
    clientType: "Demonstration Project",
    category: "Web Development & MarTech",
    problem:
      "A B2B software venture suffering from slow page load speeds (4.8s on 4G networks) on WordPress, resulting in high ad bounce rates and poor Google Core Web Vitals.",
    solution:
      "Re-engineered the complete frontend in Next.js 14 with static generation, responsive image optimization, server-side Meta Conversions API (CAPI), and a 2-step interactive onboarding questionnaire.",
    architecture:
      "Next.js 14 SSG ➔ Edge CDN ➔ Server-Side Meta CAPI Gateway ➔ Tailwind CSS Design System ➔ CRM Webhook",
    keyFeatures: [
      "99/100 Google Lighthouse Performance and SEO score",
      "Sub-0.4s initial contentful paint on mobile devices",
      "Server-side attribution tracking with zero adblocker signal loss",
      "Interactive product simulator and architecture showcase",
    ],
    technologies: ["Next.js 14", "TypeScript", "Tailwind CSS", "Meta CAPI", "Vercel Edge Network"],
    liveStatus: "Active Engineering Showcase",
    timeline: "1.5 Weeks",
    deliverables: ["Production Web Application", "CAPI Server Gateway", "Lighthouse 95+ Certification", "SEO Structured Data"],
  },
];
