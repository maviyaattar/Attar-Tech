import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/data/servicesData";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import { COMPANY_INFO } from "@/data/companyData";

const service = SERVICES_DATA.find((s) => s.slug === "web-development")!;

export const metadata: Metadata = {
  title: "Web & Full-Stack Development Services in Solapur | Next.js & React",
  description:
    "Custom Next.js websites, corporate web portals, and full-stack web applications engineered for speed, conversion, and Google Core Web Vitals dominance by Maviya Attar Technologies.",
  keywords: [
    "web development company in Solapur",
    "website development company in Solapur",
    "full stack development company in Solapur",
    "Next.js developer Solapur",
    "React web development",
    "custom web application development",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/services/web-development`,
  },
};

export default function WebDevelopmentPage() {
  if (!service) return notFound();
  return <ServiceDetailTemplate service={service} />;
}
