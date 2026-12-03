import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  Code,
  ArrowRight,
  Layers,
  Cpu,
  Workflow,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { LeadCta } from "@/components/home/LeadCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "Engineering Portfolio & Selected Work | Maviya Attar Technologies",
  description:
    "Explore engineering case studies, demonstration projects, and system architectures built by Maviya Attar Technologies in Solapur, Maharashtra.",
  alternates: {
    canonical: `${COMPANY_INFO.domain}/portfolio`,
  },
};

export default function PortfolioPage() {
  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.domain },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `${COMPANY_INFO.domain}/portfolio` },
    ],
  };

  return (
    <div className="pt-24 pb-20 space-y-20">
      <JsonLd type="BreadcrumbList" data={breadcrumbJsonLd} />

      {/* Hero */}
      <section className="relative py-12 text-center tech-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Badge variant="blue" size="md">
            Selected Work & Architecture Showcases
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Proof Through <span className="text-gradient-blue">Pure Engineering</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            We don&apos;t fabricate client reviews or inflate vanity metrics. Here are real architectural blueprints and demonstration systems illustrating our technical capability.
          </p>
        </div>
      </section>

      {/* Portfolio Case Studies */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {PORTFOLIO_DATA.map((project, idx) => (
          <div
            key={project.id}
            className="rounded-3xl bg-[#090D1B] border border-slate-800/90 p-6 sm:p-10 space-y-8 hover:border-blue-500/40 transition-all shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-800">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
                    {project.category}
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="text-xs font-mono text-slate-400">{project.clientType}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {project.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs font-mono bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 px-3 py-1 rounded-full">
                  {project.liveStatus}
                </span>
              </div>
            </div>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Problem */}
              <div className="space-y-3 p-5 rounded-2xl bg-[#060810] border border-slate-800/80">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500" /> The Engineering Problem
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              {/* Solution */}
              <div className="space-y-3 p-5 rounded-2xl bg-[#060810] border border-slate-800/80">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" /> The Technical Solution
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Architecture Flow */}
            <div className="p-4 rounded-xl bg-[#05070D] border border-blue-500/20 space-y-1">
              <span className="text-[11px] font-mono uppercase text-slate-400 block">
                System Architecture Pipeline
              </span>
              <p className="text-xs font-mono text-blue-300">
                {project.architecture}
              </p>
            </div>

            {/* Features & Deliverables */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-slate-400">Key Features</h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {project.keyFeatures.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-slate-400">Technologies Used</h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-mono text-slate-400">
                Turnaround Estimate: <span className="text-white font-bold">{project.timeline}</span>
              </span>

              <Button
                href={`/contact?service=${encodeURIComponent(project.title)}`}
                variant="glow"
                size="sm"
                icon={ArrowRight}
              >
                Discuss a Similar System
              </Button>
            </div>
          </div>
        ))}
      </section>

      <LeadCta />
    </div>
  );
}
