import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/servicesData";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { COMPANY_INFO } from "@/data/companyData";

const service = SERVICES_DATA.find((s) => s.slug === "ai-solutions")!;

export const metadata: Metadata = {
  title: "AI Development & LLM Integration Services | Maviya Attar Technologies",
  description:
    "Deploy custom AI assistants, Retrieval-Augmented Generation (RAG) knowledge bases, OCR extraction, and autonomous reasoning agents tailored to your business.",
  keywords: [
    "AI development company in Solapur",
    "AI solutions company",
    "LLM integration services",
    "custom AI chatbots",
    "vector database RAG",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/services/ai-solutions`,
  },
};

export default function AiSolutionsPage() {
  if (!service) return notFound();
  return <ServiceDetailTemplate service={service} />;
}
