import React, { Suspense } from "react";
import { Metadata } from "next";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Badge } from "@/components/ui/Badge";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "Contact Maviya Attar Technologies | Project Enquiry & Estimate",
  description:
    "Get in touch with Maviya Attar Technologies in Solapur, Maharashtra. Request a project estimate for web development, software, n8n automation, or AI integrations.",
  keywords: [
    "contact Maviya Attar",
    "software company contact Solapur",
    "hire web developer Solapur",
    "hire automation developer",
    "project estimate",
  ],
  alternates: {
    canonical: `${COMPANY_INFO.domain}/contact`,
  },
};

export default function ContactPage() {
  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.domain },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${COMPANY_INFO.domain}/contact` },
    ],
  };

  return (
    <div className="pt-24 pb-20 space-y-16">
      <JsonLd type="BreadcrumbList" data={breadcrumbJsonLd} />
      <JsonLd type="LocalBusiness" />

      {/* Hero */}
      <section className="relative py-12 text-center tech-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Badge variant="blue" size="md">
            Direct Engineering Inquiry
          </Badge>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Let&apos;s Build Something <span className="text-gradient-blue">Exceptional</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Fill out the project configurator below or connect directly with senior developer Maviya Attar on WhatsApp.
          </p>
        </div>
      </section>

      {/* Contact Grid: Form & Info */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form (7 cols) */}
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="p-12 text-center text-slate-400 font-mono">Loading Inquiry Form...</div>}>
              <ContactForm />
            </Suspense>
          </div>

          {/* Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#090E1B] border border-slate-800 space-y-6 shadow-2xl">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-white">Direct Communication</h2>
                <p className="text-xs text-slate-400">
                  Direct line to engineering lead Maviya Attar.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#060810] border border-slate-800">
                  <Mail className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 uppercase">Email</span>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="font-semibold text-slate-200 hover:text-white">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#060810] border border-slate-800">
                  <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 uppercase">Phone & WhatsApp</span>
                    <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="font-semibold text-slate-200 hover:text-white">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#060810] border border-slate-800">
                  <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 uppercase">Location</span>
                    <span className="font-semibold text-slate-200">
                      {COMPANY_INFO.location.fullAddress}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#060810] border border-slate-800">
                  <Clock className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-mono text-slate-400 uppercase">Response Time</span>
                    <span className="font-semibold text-slate-200">
                      Typically under 4 business hours
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <WhatsAppButton
                  size="lg"
                  className="w-full justify-center"
                  label="Instant WhatsApp Chat"
                  message="Hello Maviya Attar Technologies, I'd like to discuss a new software project."
                />
              </div>
            </div>

            {/* Privacy note */}
            <div className="p-4 rounded-2xl bg-[#070A14] border border-slate-800 flex items-center gap-3 text-xs text-slate-400">
              <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <span>We never sell or distribute your contact details. All project scopes are protected by strict confidentiality.</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
