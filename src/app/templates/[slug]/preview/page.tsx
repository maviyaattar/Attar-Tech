import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { TEMPLATES_DATA } from "@/data/templatesData";
import { TemplateViewportFrame } from "@/components/templates/TemplateViewportFrame";

interface PreviewPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return TEMPLATES_DATA.map((t) => ({
    slug: t.slug,
  }));
}

export function generateMetadata({ params }: PreviewPageProps): Metadata {
  const template = TEMPLATES_DATA.find((t) => t.slug === params.slug);
  if (!template) return { title: "Preview Not Found" };

  return {
    title: `Live Interactive Demo: ${template.title}`,
    description: `Test and interact with the ${template.title} demo template in responsive desktop, tablet, and mobile views.`,
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default function TemplatePreviewPage({ params }: PreviewPageProps) {
  const template = TEMPLATES_DATA.find((t) => t.slug === params.slug);
  if (!template) return notFound();

  return <TemplateViewportFrame template={template} />;
}
