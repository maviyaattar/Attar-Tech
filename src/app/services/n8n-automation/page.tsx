import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/servicesData";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { COMPANY_INFO } from "@/data/companyData";

const service = SERVICES_DATA.find((s) => s.slug === "n8n-automation")!;

export const metadata: Metadata = {
  title: "n8n Workflow Automation Services | Zero Per-Task Fees & Self-Hosted",
  description:
    "Cut 80%+ of recurring Zapier bills with enterprise-grade, self-hosted n8n workflow engineering, custom API nodes, and resilient error recovery.",
  keywords: [
    "n8n automation services",
    "self hosted n8n developer",
    "Zapier to n8n migration",
    "workflow automation services India",
    "n8n agency Solapur",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/services/n8n-automation`,
  },
};

export default function N8nAutomationPage() {
  if (!service) return notFound();
  return <ServiceDetailTemplate service={service} />;
}
