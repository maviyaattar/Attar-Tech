import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Code2,
  MapPin,
  Bot,
  Zap,
  UserCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { LeadCta } from "@/components/home/LeadCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "About Maviya Attar Technologies | Engineering & Founder Vision",
  description:
    "Learn about Maviya Attar Technologies, our technical engineering standards, and founder Maviya Attar based in Solapur, Maharashtra, India.",
  keywords: [
    "Maviya Attar",
    "Maviya Attar Technologies",
    "software developer in Solapur",
    "technology company Solapur Maharashtra",
    "about MAT",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/about`,
  },
};

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.domain },
      { "@type": "ListItem", position: 2, name: "About", item: `${COMPANY_INFO.domain}/about` },
    ],
  };

  return (
    <div className="pt-24 pb-20 space-y-24">
      <JsonLd type="BreadcrumbList" data={breadcrumbJsonLd} />

      {/* Hero */}
      <section className="relative py-16 text-center tech-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Badge variant="blue" size="md">
            Engineering Philosophy
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Technology Engineered to <span className="text-gradient-blue">Solve Real Problems</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto">
            Maviya Attar Technologies is an independent engineering firm based in Solapur, Maharashtra, delivering world-class software, automations, and AI systems.
          </p>
        </div>
      </section>

      {/* Founder Story & Mission */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="cyan" size="sm">Founder Note</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Why We Started Maviya Attar Technologies
            </h2>
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Too many businesses are held hostage by sluggish WordPress websites that crash under traffic, agency middlemen who charge exorbitant retainers for simple edits, and manual copy-paste workflows that waste hundreds of hours every month.
              </p>
              <p>
                We founded <strong className="text-white">Maviya Attar Technologies</strong> with a single guiding principle: <span className="text-blue-400 font-semibold">build software and automation systems that directly create business leverage.</span>
              </p>
              <p>
                When you partner with us, you work directly with senior engineering talent. Every database schema, Next.js route, n8n workflow, and AI prompt is crafted with precision, full documentation, and zero vendor lock-in.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Button href="/contact" variant="glow" size="md" icon={ArrowRight}>
                Start a Conversation
              </Button>
              <WhatsAppButton size="md" />
            </div>
          </div>

          {/* Location & Credibility Card */}
          <div className="lg:col-span-5 p-8 rounded-3xl bg-[#090E1B] border border-slate-800 space-y-6 shadow-2xl">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-slate-400">Headquarters</span>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-400" />
                Solapur, Maharashtra, India
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Proudly rooted in Solapur, Maharashtra, with the technical velocity and engineering standards to deploy systems for modern companies across India and worldwide.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#060810] border border-slate-800/80 space-y-3 font-mono text-xs text-slate-300">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Founder & Lead:</span>
                <span className="text-white font-bold">{COMPANY_INFO.founder}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Email:</span>
                <span className="text-blue-400">{COMPANY_INFO.email}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Phone / WhatsApp:</span>
                <span className="text-emerald-400">{COMPANY_INFO.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Engineering Stack:</span>
                <span className="text-slate-200">Next.js • n8n • AI • Node</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <Badge variant="emerald" size="md">Our Standards</Badge>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Engineering Principles We Live By
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-[#090D1A] border-slate-800 p-6 space-y-3">
            <div className="p-3 rounded-xl bg-blue-950/60 border border-blue-800/60 text-blue-400 w-fit">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Sub-Second Performance</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Every millisecond of page load delay reduces conversion rates. We write lightweight, optimized code that achieves 95+ Google Lighthouse scores out of the box.
            </p>
          </Card>

          <Card className="bg-[#090D1A] border-slate-800 p-6 space-y-3">
            <div className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 w-fit">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Automation-First Mindset</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              If a task can be automated reliably with code, webhooks, or AI, humans should not be doing it manually. We engineer systems that operate 24/7 on autopilot.
            </p>
          </Card>

          <Card className="bg-[#090D1A] border-slate-800 p-6 space-y-3">
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 w-fit">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Zero Vendor Lock-in</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              You receive 100% full ownership of your repository, documentation, database schemas, and cloud accounts. We believe in earning your trust through great work.
            </p>
          </Card>
        </div>
      </section>

      <LeadCta />
    </div>
  );
}
