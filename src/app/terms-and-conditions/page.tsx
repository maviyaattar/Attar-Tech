import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "Terms & Conditions | Maviya Attar Technologies",
  description: "Terms and conditions of service for Maviya Attar Technologies custom software and web development.",
  alternates: {
    canonical: `${COMPANY_INFO.domain}/terms-and-conditions`,
  },
};

export default function TermsPage() {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4 border-b border-slate-800 pb-8">
        <Badge variant="blue" size="sm">Commercial Terms</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-white">Terms & Conditions</h1>
        <p className="text-xs font-mono text-slate-400">
          Last Updated: August 2026 • Jurisdiction: Solapur, Maharashtra, India.
        </p>
      </div>

      <div className="prose prose-invert max-w-none text-sm text-slate-300 space-y-8 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">1. Agreement to Terms</h2>
          <p>
            By accessing this website (<a href={COMPANY_INFO.domain} className="text-blue-400">{COMPANY_INFO.domain}</a>) or commissioning engineering services from Maviya Attar Technologies (&quot;MAT&quot;), you agree to be bound by these Terms and Conditions. If you disagree with any portion of these terms, please do not use our website or services.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">2. Scope of Services & Development Milestones</h2>
          <p>
            All custom development projects (websites, software applications, SaaS systems, n8n automations, and AI integrations) are executed under mutually agreed Statements of Work (SOW) or written specifications outlining deliverables, milestones, turnaround schedules, and payment schedules.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">3. Intellectual Property & Code Ownership</h2>
          <p>
            Upon full settlement of all agreed project milestones and invoices, <strong>100% full ownership of the bespoke source code, database architecture, design assets, and custom configurations transfers exclusively to the Client</strong>. Maviya Attar Technologies retains zero proprietary lock-in. Open-source libraries and frameworks (e.g., Next.js, React, Tailwind, n8n) remain governed by their respective open-source licenses (e.g., MIT, Apache 2.0).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">4. Client Responsibilities & Third-Party Services</h2>
          <p>
            Clients are responsible for providing necessary brand assets, API credentials (e.g., OpenAI API keys, Meta Cloud API access, Stripe/Razorpay accounts, domain registrar access), and timely milestone feedback. Third-party cloud or API consumption fees incurred directly with third-party providers (e.g., Vercel, AWS, WhatsApp Meta API, OpenAI) are paid directly by the client.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">5. Limitation of Liability</h2>
          <p>
            In no event shall Maviya Attar Technologies or founder Maviya Attar be liable for indirect, incidental, or consequential damages arising from the use or inability to use deployed software, server outages of third-party cloud providers, or changes in third-party API policies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">6. Governing Law & Dispute Resolution</h2>
          <p>
            These terms shall be governed by and construed in accordance with the laws of the Republic of India. Any disputes arising in connection with these terms or services shall be subject to the exclusive jurisdiction of the competent courts in <strong>Solapur, Maharashtra, India</strong>.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-slate-800">
          <h2 className="text-base font-bold text-white">Contact & Inquiries</h2>
          <p className="text-xs font-mono text-slate-400">
            Maviya Attar Technologies<br />
            Founder / Developer: Maviya Attar<br />
            Solapur, Maharashtra 413001, India<br />
            Email: {COMPANY_INFO.email} • WhatsApp: {COMPANY_INFO.phone}
          </p>
        </section>
      </div>
    </div>
  );
}
