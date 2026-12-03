import React from "react";
import Link from "next/link";
import { Metadata } from "next";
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
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { ServiceItem } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Accordion } from "@/components/ui/Accordion";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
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

interface ServiceDetailTemplateProps {
  service: ServiceItem;
}

export const ServiceDetailTemplate: React.FC<ServiceDetailTemplateProps> = ({ service }) => {
  const Icon = ICON_MAP[service.iconName] || Globe;

  const serviceJsonLd = {
    "@type": "Service",
    name: service.title,
    provider: {
      "@type": "Organization",
      name: COMPANY_INFO.name,
      url: COMPANY_INFO.domain,
    },
    serviceType: service.shortTitle,
    description: service.description,
    areaServed: [
      { "@type": "City", name: "Solapur" },
      { "@type": "State", name: "Maharashtra" },
      { "@type": "Country", name: "India" },
    ],
  };

  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.domain },
      { "@type": "ListItem", position: 2, name: "Services", item: `${COMPANY_INFO.domain}/services` },
      { "@type": "ListItem", position: 3, name: service.shortTitle, item: `${COMPANY_INFO.domain}/services/${service.slug}` },
    ],
  };

  return (
    <div className="py-12 sm:py-20 space-y-24">
      <JsonLd type="Service" data={serviceJsonLd} />
      <JsonLd type="BreadcrumbList" data={breadcrumbJsonLd} />

      {/* Hero Header */}
      <section className="relative pt-20 pb-12 overflow-hidden tech-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-8">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span>/</span>
            <span className="text-blue-400">{service.shortTitle}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2">
                <Badge variant="blue" size="md">{service.badge}</Badge>
                <span className="text-xs font-mono text-slate-400 hidden sm:inline">Solapur & Global Delivery</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                {service.title}
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
                {service.tagline}
              </p>

              <div className="p-4 rounded-xl bg-[#090E1B] border border-blue-500/20 text-xs font-mono text-blue-300">
                ⚡ {service.heroSnippet}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  variant="glow"
                  size="lg"
                  icon={ArrowRight}
                >
                  Request Project Estimate
                </Button>
                <WhatsAppButton
                  size="lg"
                  message={`Hello Maviya Attar Technologies, I'd like to discuss ${service.title}.`}
                  label="Inquire via WhatsApp"
                />
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="relative p-8 rounded-3xl bg-[#0B1020] border border-blue-500/30 shadow-2xl">
                <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/30 to-cyan-500/20 rounded-3xl blur-xl" />
                <div className="relative p-6 rounded-2xl bg-[#060810] border border-slate-800 text-center space-y-4">
                  <div className="p-4 rounded-2xl bg-blue-950/60 border border-blue-800/60 text-blue-400 inline-block">
                    <Icon className="w-12 h-12" />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-xs font-mono text-slate-400 uppercase">Architecture</span>
                    <span className="text-base font-bold text-white">100% Production Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Benefits */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Why Custom {service.shortTitle}?
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              {service.description}
            </p>

            <div className="space-y-3 pt-4">
              <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-slate-200">
                Key Strategic Benefits
              </h3>
              <ul className="space-y-3">
                {service.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Deliverables Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#090D18] border border-slate-800 space-y-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
              <h3 className="text-base font-bold text-white">What You Receive (Deliverables)</h3>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
              {service.deliverables.map((d, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-blue-400 font-mono font-bold">✓</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            {/* Tech Stack Pills */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <span className="block text-xs font-mono text-slate-400 uppercase">Technologies Used</span>
              <div className="flex flex-wrap gap-1.5">
                {service.techStack.map((tech, idx) => (
                  <span key={idx} className="text-xs font-mono bg-[#060810] border border-slate-800 text-slate-300 px-2.5 py-1 rounded-md">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Breakdown */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <Badge variant="cyan" size="md">Core Capabilities</Badge>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            What We Build & Integrate
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.features.map((feat, idx) => (
            <Card key={idx} className="bg-[#090D1A] border-slate-800 p-6 space-y-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                {feat.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed pl-4">
                {feat.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Process Steps */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <Badge variant="emerald" size="md">Execution Roadmap</Badge>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            How We Execute Your Project
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {service.processSteps.map((p) => (
            <div key={p.step} className="p-5 rounded-2xl bg-[#080B15] border border-slate-800 flex flex-col justify-between space-y-3">
              <span className="text-2xl font-black font-mono text-blue-400">{p.step}</span>
              <div>
                <h4 className="text-sm font-bold text-white mb-1">{p.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <Badge variant="purple" size="md">Frequently Asked Questions</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Common Questions About {service.shortTitle}
          </h2>
        </div>

        <Accordion items={service.faqs} />
      </section>

      {/* CTA Box */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/60 border border-blue-500/30 p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
            Ready to Build Your {service.shortTitle}?
          </h3>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Get a transparent timeline, architecture recommendation, and price estimate directly from senior developer Maviya Attar.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              variant="glow"
              size="lg"
              icon={ArrowRight}
            >
              Start Project Inquiry
            </Button>
            <WhatsAppButton
              size="lg"
              message={`Hello, I'd like to get an estimate for ${service.title}.`}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
