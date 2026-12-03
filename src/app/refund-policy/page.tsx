import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { COMPANY_INFO } from "@/data/companyData";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Maviya Attar Technologies",
  description: "Milestone-based refund and cancellation guidelines for custom software and engineering services.",
  alternates: {
    canonical: `${COMPANY_INFO.domain}/refund-policy`,
  },
};

export default function RefundPolicyPage() {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4 border-b border-slate-800 pb-8">
        <Badge variant="blue" size="sm">Milestone Terms</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-white">Refund & Cancellation Policy</h1>
        <p className="text-xs font-mono text-slate-400">
          Last Updated: August 2026 • Professional Services & Custom Software Delivery Guidelines.
        </p>
      </div>

      <div className="prose prose-invert max-w-none text-sm text-slate-300 space-y-8 leading-relaxed">
        <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-800/40 text-blue-300 text-xs font-mono">
          📌 Note: Maviya Attar Technologies delivers bespoke software engineering, website development, and workflow automation services tailored to unique client requirements. All work is structured around transparent milestone approvals.
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">1. Milestone-Based Project Architecture</h2>
          <p>
            To ensure complete alignment and eliminate misunderstandings, our custom software and development projects are divided into discrete, reviewable milestones (e.g., Discovery & Architecture ➔ Design & Prototyping ➔ Core Build & Integrations ➔ Final Testing & Deployment).
          </p>
          <p>
            Payments are linked directly to milestone deliverables. Prior to beginning each milestone, requirements are approved by both parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">2. Project Cancellation Prior to Milestone Initiation</h2>
          <p>
            If a client decides to cancel a project before work on an upcoming milestone has commenced, any unearned advance deposits allocated specifically to uninitiated future milestones will be refunded in full within 7–10 business days.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">3. Completed & Approved Milestones</h2>
          <p>
            Due to the direct expenditure of specialized engineering, architectural, and design hours, milestone payments for phases that have been completed, delivered, and formally approved by the client are non-refundable. All intellectual property and source code completed up to the cancellation point will be handed over to the client.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white">4. Post-Launch Warranty & Bug Fix Period</h2>
          <p>
            All custom software, web applications, and automation systems include a standard <strong>14 to 30-day post-launch warranty period</strong> during which any functional defects, broken workflows, or bugs deviating from agreed specifications are resolved free of charge.
          </p>
        </section>

        <section className="space-y-3 pt-6 border-t border-slate-800">
          <h2 className="text-base font-bold text-white">Inquiries Regarding Billing & Milestones</h2>
          <p className="text-xs font-mono text-slate-400">
            Maviya Attar Technologies<br />
            Founder / Lead Developer: Maviya Attar<br />
            Solapur, Maharashtra 413001, India<br />
            Email: {COMPANY_INFO.email} • WhatsApp: {COMPANY_INFO.phone}
          </p>
        </section>
      </div>
    </div>
  );
}
