import React from "react";
import { Metadata } from "next";
import { TemplateFilterGrid } from "@/components/templates/TemplateFilterGrid";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "High-Converting Landing Page Templates | Fast Next.js & Tailwind",
  description:
    "Explore conversion-focused landing page templates engineered for PPC ads, product launches, SaaS waitlists, and lead generation by Maviya Attar Technologies.",
  keywords: [
    "landing page templates",
    "PPC landing pages",
    "high conversion landing page development",
    "Next.js landing page",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/templates/landing-pages`,
  },
};

export default function LandingPageTemplates() {
  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.domain },
      { "@type": "ListItem", position: 2, name: "Templates", item: `${COMPANY_INFO.domain}/templates` },
      { "@type": "ListItem", position: 3, name: "Landing Pages", item: `${COMPANY_INFO.domain}/templates/landing-pages` },
    ],
  };

  return (
    <div className="pt-24 pb-20 space-y-16">
      <JsonLd type="BreadcrumbList" data={breadcrumbJsonLd} />

      <section className="relative py-12 text-center tech-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Badge variant="cyan" size="md">Category: Landing Pages</Badge>
          <h1 className="text-4xl sm:text-5xl font-black text-white">High-Converting Landing Page Templates</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Engineered for high conversion intent, sub-second load times, and direct lead capture integrations.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TemplateFilterGrid initialCategory="startup" />
      </section>
    </div>
  );
}
