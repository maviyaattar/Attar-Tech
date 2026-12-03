import React from "react";
import { Metadata } from "next";
import { TemplateFilterGrid } from "@/components/templates/TemplateFilterGrid";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "SaaS & Dashboard Templates | Modern Web App UI & Landing Pages",
  description:
    "Explore SaaS product landing pages and interactive admin dashboard templates engineered with Next.js, dark mode, and responsive telemetry by Maviya Attar Technologies.",
  keywords: [
    "SaaS templates",
    "dashboard templates",
    "Next.js SaaS UI",
    "admin dashboard template",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/templates/saas`,
  },
};

export default function SaasTemplatesPage() {
  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.domain },
      { "@type": "ListItem", position: 2, name: "Templates", item: `${COMPANY_INFO.domain}/templates` },
      { "@type": "ListItem", position: 3, name: "SaaS & App Layouts", item: `${COMPANY_INFO.domain}/templates/saas` },
    ],
  };

  return (
    <div className="pt-24 pb-20 space-y-16">
      <JsonLd type="BreadcrumbList" data={breadcrumbJsonLd} />

      <section className="relative py-12 text-center tech-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Badge variant="purple" size="md">Category: SaaS & Apps</Badge>
          <h1 className="text-4xl sm:text-5xl font-black text-white">SaaS & Dashboard Templates</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Feature flow tabs, interactive pricing matrixes, telemetry dashboards, and API key management interfaces.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TemplateFilterGrid initialCategory="saas" />
      </section>
    </div>
  );
}
