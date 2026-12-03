import React from "react";
import { Metadata } from "next";
import { TemplateFilterGrid } from "@/components/templates/TemplateFilterGrid";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "E-Commerce Storefront & DTC Brand Templates | Sub-Second Checkout",
  description:
    "Explore lightning-fast e-commerce website templates with live interactive carts, product variant switchers, and payment integrations by Maviya Attar Technologies.",
  keywords: [
    "ecommerce templates",
    "DTC brand website template",
    "Next.js ecommerce",
    "online store template",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/templates/ecommerce`,
  },
};

export default function EcommerceTemplatesPage() {
  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.domain },
      { "@type": "ListItem", position: 2, name: "Templates", item: `${COMPANY_INFO.domain}/templates` },
      { "@type": "ListItem", position: 3, name: "E-Commerce", item: `${COMPANY_INFO.domain}/templates/ecommerce` },
    ],
  };

  return (
    <div className="pt-24 pb-20 space-y-16">
      <JsonLd type="BreadcrumbList" data={breadcrumbJsonLd} />

      <section className="relative py-12 text-center tech-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Badge variant="emerald" size="md">Category: E-Commerce</Badge>
          <h1 className="text-4xl sm:text-5xl font-black text-white">E-Commerce Storefront Templates</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            High-speed catalog views, slide-in cart drawers, UPI/Card payment simulations, and mobile bottom buy bars.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TemplateFilterGrid initialCategory="ecommerce" />
      </section>
    </div>
  );
}
