import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Eye,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  LayoutGrid,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import { TEMPLATES_DATA } from "@/data/templatesData";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

interface TemplatePageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return TEMPLATES_DATA.map((t) => ({
    slug: t.slug,
  }));
}

export function generateMetadata({ params }: TemplatePageProps): Metadata {
  const template = TEMPLATES_DATA.find((t) => t.slug === params.slug);
  if (!template) return { title: "Template Not Found" };

  return {
    title: `${template.title} | Website Template Preview`,
    description: template.description,
    keywords: [
      template.title,
      template.categoryLabel,
      "website template",
      "Next.js template demo",
      ...template.techStack,
    ],
    openGraph: {
      title: `${template.title} | Maviya Attar Technologies`,
      description: template.description,
      images: [{ url: template.previewImage, width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `${COMPANY_INFO.domain}/templates/${template.slug}`,
    },
  };
}

export default function TemplateDetailPage({ params }: TemplatePageProps) {
  const template = TEMPLATES_DATA.find((t) => t.slug === params.slug);
  if (!template) return notFound();

  const relatedTemplates = TEMPLATES_DATA.filter((t) => t.slug !== template.slug).slice(0, 3);

  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.domain },
      { "@type": "ListItem", position: 2, name: "Templates", item: `${COMPANY_INFO.domain}/templates` },
      { "@type": "ListItem", position: 3, name: template.title, item: `${COMPANY_INFO.domain}/templates/${template.slug}` },
    ],
  };

  return (
    <div className="pt-24 pb-20 space-y-20">
      <JsonLd type="BreadcrumbList" data={breadcrumbJsonLd} />

      {/* Hero & Preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-8">
          <Link href="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link href="/templates" className="hover:text-white">Templates</Link>
          <span>/</span>
          <span className="text-blue-400">{template.categoryLabel}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2">
              <Badge variant="purple" size="md">{template.categoryLabel}</Badge>
              {template.badge && (
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2.5 py-0.5 rounded-full">
                  {template.badge}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {template.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              {template.description}
            </p>

            {/* Highlights */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                Template Highlights
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {template.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button
                href={`/templates/${template.slug}/preview`}
                variant="glow"
                size="lg"
                icon={Eye}
              >
                Launch Live Interactive Preview
              </Button>

              <Button
                href={`/contact?template=${encodeURIComponent(template.title)}`}
                variant="secondary"
                size="lg"
              >
                Request This Template
              </Button>
            </div>
          </div>

          {/* Thumbnail & Quick Specs */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl group">
              <Image
                src={template.previewImage}
                alt={template.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <Link
                  href={`/templates/${template.slug}/preview`}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <Eye className="w-4 h-4" />
                  <span>Click for Full Interactive Demo</span>
                </Link>
              </div>
            </div>

            {/* Stats */}
            {template.stats && (
              <div className="grid grid-cols-3 gap-2 text-center">
                {template.stats.map((s, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#090D18] border border-slate-800">
                    <span className="block text-[10px] text-slate-400 font-mono uppercase">{s.label}</span>
                    <span className="text-xs font-bold text-white font-mono mt-0.5 block">{s.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features & Tech Stack Specs */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#090D1A] border border-slate-800 space-y-6">
            <h3 className="text-xl font-bold text-white">Included Features & Modules</h3>
            <ul className="space-y-3">
              {template.features.map((f, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="text-blue-400 font-mono font-bold">0{idx + 1}.</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-[#090D1A] border border-slate-800 space-y-6">
            <h3 className="text-xl font-bold text-white">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {template.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono bg-[#060810] border border-slate-700/80 text-blue-300 px-3 py-1.5 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800/80 space-y-3 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Production Ready Source Code</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>Sub-Second Google Core Web Vitals</span>
              </div>
            </div>

            <div className="pt-4">
              <WhatsAppButton
                size="md"
                message={`Hello, I want to inquire about deploying the "${template.title}" template.`}
                label="Ask Questions on WhatsApp"
                className="w-full justify-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Templates */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white">More Templates</h3>
          <Link href="/templates" className="text-xs font-mono text-blue-400 hover:underline">
            View All 10 Templates →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedTemplates.map((t) => (
            <Link
              key={t.id}
              href={`/templates/${t.slug}`}
              className="group p-4 rounded-2xl bg-[#090D18] border border-slate-800 hover:border-blue-500/40 transition-all space-y-3"
            >
              <div className="relative h-40 w-full rounded-xl overflow-hidden bg-slate-950">
                <Image
                  src={t.previewImage}
                  alt={t.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-400">{t.categoryLabel}</span>
                <h4 className="text-sm font-bold text-white group-hover:text-blue-400 truncate">{t.title}</h4>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
