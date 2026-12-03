import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/servicesData";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { COMPANY_INFO } from "@/data/companyData";

const service = SERVICES_DATA.find((s) => s.slug === "automation")!;

export const metadata: Metadata = {
  title: "Business Process Automation Services | n8n & Webhooks",
  description:
    "Automate repetitive manual tasks, sync disparate business tools, and streamline workflows with resilient webhook and automation pipelines.",
  keywords: [
    "automation company in Solapur",
    "business automation services",
    "process automation",
    "workflow automation",
    "CRM synchronization",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/services/automation`,
  },
};

export default function AutomationPage() {
  if (!service) return notFound();
  return <ServiceDetailTemplate service={service} />;
}
