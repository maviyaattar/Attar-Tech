import React from "react";
import { Metadata } from "next";
import { TemplateFilterGrid } from "@/components/templates/TemplateFilterGrid";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "Business & Corporate Website Templates | Modern Professional Layouts",
  description:
    "Explore professional corporate website templates for software companies, agencies, local businesses, and enterprises built by Maviya Attar Technologies.",
  keywords: [
    "business website templates",
    "corporate website templates",
    "software company templates",
    "agency website design",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/templates/business-websites`,
  },
};

export default function BusinessWebsitesTemplates() {
  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.domain },
      { "@type": "ListItem", position: 2, name: "Templates", item: `${COMPANY_INFO.domain}/templates` },
      { "@type": "ListItem", position: 3, name: "Business Websites", item: `${COMPANY_INFO.domain}/templates/business-websites` },
    ],
  };

  return (
    <div className="pt-24 pb-20 space-y-16">
      <JsonLd type="BreadcrumbList" data={breadcrumbJsonLd} />

      <section className="relative py-12 text-center tech-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Badge variant="blue" size="md">Category: Business & Corporate</Badge>
          <h1 className="text-4xl sm:text-5xl font-black text-white">Business Website Templates</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            High-trust corporate layouts, service showcases, capability matrixes, and multi-step inquiry funnels.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TemplateFilterGrid initialCategory="business" />
      </section>
    </div>
  );
}
