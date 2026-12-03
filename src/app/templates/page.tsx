import React from "react";
import { Metadata } from "next";
import { TemplateFilterGrid } from "@/components/templates/TemplateFilterGrid";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "Website & SaaS Template Marketplace | Production-Grade Demos",
  description:
    "Browse, test, and customize modern website templates, SaaS dashboards, e-commerce storefronts, and AI landing pages built by Maviya Attar Technologies.",
  keywords: [
    "website templates",
    "SaaS templates",
    "landing page templates",
    "e-commerce templates",
    "Next.js templates",
    "modern website design Solapur",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/templates`,
  },
};

export default function TemplatesHubPage() {
  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.domain },
      { "@type": "ListItem", position: 2, name: "Templates", item: `${COMPANY_INFO.domain}/templates` },
    ],
  };

  return (
    <div className="pt-24 pb-20 space-y-16">
      <JsonLd type="BreadcrumbList" data={breadcrumbJsonLd} />

      {/* Hero */}
      <section className="relative py-12 text-center tech-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Badge variant="purple" size="md">
            Interactive Showcase
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Production Website <span className="text-gradient-blue">Templates & Demos</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Test real interactive demos right in your browser. Every template is fully customizable, responsive, and engineered with modern Next.js.
          </p>
        </div>
      </section>

      {/* Filterable Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TemplateFilterGrid initialCategory="all" />
      </section>
    </div>
  );
}
