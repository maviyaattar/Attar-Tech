import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/servicesData";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { COMPANY_INFO } from "@/data/companyData";

const service = SERVICES_DATA.find((s) => s.slug === "marketing")!;

export const metadata: Metadata = {
  title: "Marketing Technology & Growth Engineering | Server-Side Meta CAPI",
  description:
    "Engineering-driven digital growth: high-converting landing pages, server-side Meta Conversions API (CAPI) tracking, Google Analytics 4, and automated lead capture funnels.",
  keywords: [
    "marketing technology",
    "Meta Conversions API setup",
    "server side tracking",
    "high conversion landing page development",
    "growth engineering Solapur",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/services/marketing`,
  },
};

export default function MarketingTechPage() {
  if (!service) return notFound();
  return <ServiceDetailTemplate service={service} />;
}
