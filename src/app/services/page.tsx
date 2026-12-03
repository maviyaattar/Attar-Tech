import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  Globe,
  Cpu,
  Workflow,
  Sparkles,
  Rocket,
  GitFork,
  MessageSquare,
  Mail,
  BarChart3,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/servicesData";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LeadCta } from "@/components/home/LeadCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  Cpu,
  Workflow,
  Sparkles,
  Rocket,
  GitFork,
  MessageSquare,
  Mail,
  BarChart3,
};

export const metadata: Metadata = {
  title: "Engineering Services | Web, Software, AI & Automation",
  description:
    "Explore engineering services by Maviya Attar Technologies: Next.js web development, custom software, n8n workflow automation, WhatsApp bots, and AI systems in Solapur, Maharashtra.",
  alternates: {
    canonical: `${COMPANY_INFO.domain}/services`,
  },
};

export default function ServicesPage() {
  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.domain },
      { "@type": "ListItem", position: 2, name: "Services", item: `${COMPANY_INFO.domain}/services` },
    ],
  };

  return (
    <div className="pt-24 space-y-24">
      <JsonLd type="BreadcrumbList" data={breadcrumbJsonLd} />

      {/* Services Hero */}
      <section className="relative py-16 overflow-hidden tech-grid text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Badge variant="blue" size="md">
            Production Engineering
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Technology Engineered to <span className="text-gradient-blue">Scale Your Business</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto">
            From lightning-fast consumer websites and SaaS platforms to deep business process automations, n8n pipelines, and AI systems.
          </p>
        </div>
      </section>

      {/* 9 Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => {
            const Icon = ICON_MAP[service.iconName] || Globe;
            return (
              <Card
                key={service.id}
                className="bg-[#090D1A] border-slate-800 hover:border-blue-500/40 p-8 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-blue-950/60 border border-blue-800/60 text-blue-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
                      {service.badge}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h2>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {service.tagline}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-slate-800/60 text-xs text-slate-300">
                    {service.benefits.slice(0, 3).map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-xs font-mono font-bold text-blue-400 group-hover:text-cyan-300 flex items-center gap-1.5"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                  >
                    Get Quote
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <LeadCta />
    </div>
  );
}
