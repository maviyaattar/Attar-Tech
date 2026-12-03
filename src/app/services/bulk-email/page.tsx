import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/servicesData";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { COMPANY_INFO } from "@/data/companyData";

const service = SERVICES_DATA.find((s) => s.slug === "bulk-email")!;

export const metadata: Metadata = {
  title: "Bulk & Transactional Email Systems | High Deliverability & SPF/DKIM/DMARC",
  description:
    "Hardened email infrastructure with near 100% primary inbox deliverability, Amazon SES integration, automated drip workflows, and transactional trigger pipelines.",
  keywords: [
    "bulk email automation solutions",
    "transactional email systems",
    "Amazon SES setup",
    "email deliverability optimization",
    "SPF DKIM DMARC configuration",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/services/bulk-email`,
  },
};

export default function BulkEmailPage() {
  if (!service) return notFound();
  return <ServiceDetailTemplate service={service} />;
}
