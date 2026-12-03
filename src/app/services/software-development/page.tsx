import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/servicesData";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { COMPANY_INFO } from "@/data/companyData";

const service = SERVICES_DATA.find((s) => s.slug === "software-development")!;

export const metadata: Metadata = {
  title: "Custom Software Development Company in Solapur | ERP & Internal Tools",
  description:
    "Tailor-made business software, ERP portals, secure APIs, and database architecture engineered to streamline operations and eliminate spreadsheet chaos.",
  keywords: [
    "software company in Solapur",
    "software development company in Solapur",
    "custom software development",
    "internal tools development",
    "ERP software Solapur",
    "database architecture",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/services/software-development`,
  },
};

export default function SoftwareDevelopmentPage() {
  if (!service) return notFound();
  return <ServiceDetailTemplate service={service} />;
}
