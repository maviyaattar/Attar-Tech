import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "Privacy Policy | Maviya Attar Technologies",
  description: "Privacy policy and data protection practices of Maviya Attar Technologies.",
  alternates: {
    canonical: `${COMPANY_INFO.domain}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4 border-b border-slate-800 pb-8">
        <Badge variant="blue" size="sm">Legal & Compliance</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-white">Privacy Policy</h1>
        <p className="text-xs font-mono text-slate-400">
          Last Updated: August 2026 • Governed by the laws of India (DPDP Act) & GDPR principles.
        </p>
      </div>

      <div className="prose prose-invert max-w-none text-sm text-slate-300 space-y-8 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">1. Introduction</h2>
          <p>
            Maviya Attar Technologies (&quot;MAT&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), founded by Maviya Attar and located in Solapur, Maharashtra, India, is committed to safeguarding your privacy. This Privacy Policy explains how we collect, use, disclose, and protect personal and project data when you visit our website (<a href={COMPANY_INFO.domain} className="text-blue-400">{COMPANY_INFO.domain}</a>) or engage our custom software, automation, and web development services.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">2. Information We Collect</h2>
          <p>We only collect information that is strictly necessary for providing project quotes, technical consultations, and client services:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-300">
            <li><strong>Contact Details:</strong> Your name, company name, email address, phone/WhatsApp number, and location.</li>
            <li><strong>Project Scope Information:</strong> Technical requirements, budget ranges, architecture notes, and software preferences submitted via our project configurator.</li>
            <li><strong>Technical Analytics:</strong> Anonymized browser information, device type, and visit duration used strictly for performance optimization (via Google Analytics / server logs).</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">3. How We Use Your Information</h2>
          <p>Your data is used solely to:</p>
          <ul className="list-disc pl-5 space-y-1 text-slate-300">
            <li>Respond to your technical inquiries and compile project estimates.</li>
            <li>Coordinate development milestones, codebase deliveries, and support.</li>
            <li>Comply with statutory tax and accounting obligations in India.</li>
            <li>We do NOT sell, rent, or trade your personal data to third parties under any circumstances.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">4. Data Security & Storage</h2>
          <p>
            We implement enterprise-grade security controls including TLS 1.3 encryption for all data in transit and restricted, role-based access for stored data. Proprietary client source codes, credentials, and databases are managed under strict confidentiality agreements.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">5. Your Data Rights</h2>
          <p>
            You have the right to request access to, correction of, or permanent deletion of your personal data from our systems. To exercise these rights, please contact senior developer Maviya Attar at <a href={`mailto:${COMPANY_INFO.email}`} className="text-blue-400 font-semibold">{COMPANY_INFO.email}</a>.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-slate-800">
          <h2 className="text-base font-bold text-white">Contact Regarding Privacy</h2>
          <p className="text-xs font-mono text-slate-400">
            Maviya Attar Technologies<br />
            Attn: Maviya Attar (Founder & Developer)<br />
            Solapur, Maharashtra 413001, India<br />
            Email: {COMPANY_INFO.email} • WhatsApp: {COMPANY_INFO.phone}
          </p>
        </section>
      </div>
    </div>
  );
}
