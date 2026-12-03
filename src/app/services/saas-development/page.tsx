import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/servicesData";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { COMPANY_INFO } from "@/data/companyData";

const service = SERVICES_DATA.find((s) => s.slug === "saas-development")!;

export const metadata: Metadata = {
  title: "SaaS Product Engineering & MVP Development Services",
  description:
    "Turn your product vision into a scalable, secure, multi-tenant SaaS MVP with built-in subscription billing (Stripe/Razorpay), auth, and modern dashboards.",
  keywords: [
    "SaaS development company",
    "SaaS MVP development",
    "multi tenant software architecture",
    "Next.js SaaS engineering",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/services/saas-development`,
  },
};

export default function SaasDevelopmentPage() {
  if (!service) return notFound();
  return <ServiceDetailTemplate service={service} />;
}
