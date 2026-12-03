import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/servicesData";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { COMPANY_INFO } from "@/data/companyData";

const service = SERVICES_DATA.find((s) => s.slug === "whatsapp-automation")!;

export const metadata: Metadata = {
  title: "WhatsApp Business API Automation & Chatbot Services | Solapur, India",
  description:
    "Engage leads in under 3 seconds, qualify inquiries automatically, send transactional invoices, and sync conversations with your CRM via official WhatsApp Cloud API.",
  keywords: [
    "WhatsApp automation services",
    "WhatsApp Business API integration",
    "WhatsApp chatbot developer Solapur",
    "WhatsApp lead automation India",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/services/whatsapp-automation`,
  },
};

export default function WhatsAppAutomationPage() {
  if (!service) return notFound();
  return <ServiceDetailTemplate service={service} />;
}
