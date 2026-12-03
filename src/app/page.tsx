import React from "react";
import { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { CapabilitiesGrid } from "@/components/home/CapabilitiesGrid";
import { WorkflowDiagram } from "@/components/home/WorkflowDiagram";
import { TemplatePreviewGrid } from "@/components/home/TemplatePreviewGrid";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { LeadCta } from "@/components/home/LeadCta";

export const metadata: Metadata = {
  title: "Maviya Attar Technologies | Best Software, Web & Automation Company in Solapur",
  description:
    "Maviya Attar Technologies builds custom Next.js websites, business software, n8n workflow automations, WhatsApp bots, and AI systems in Solapur, Maharashtra, India.",
  keywords: [
    "Maviya Attar Technologies",
    "Best Software Company in Solapur",
    "Web Development Company in Solapur",
    "Software Engineer Solapur",
    "n8n Automation Solapur",
    "WhatsApp Business Automation India",
    "Ethical Hacking & Security Solapur",
  ],
  alternates: {
    canonical: "https://tech.maviyaattar.dev",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CapabilitiesGrid />
      <WorkflowDiagram />
      <TemplatePreviewGrid />
      <ProcessTimeline />
      <WhyChooseUs />
      <LeadCta />
    </>
  );
}
