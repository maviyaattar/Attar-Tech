import React from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { COMPANY_INFO } from "@/data/companyData";

export const LeadCta: React.FC = () => {
  return (
    <section className="py-20 bg-[#090B0E]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#11141A] border border-zinc-800 p-8 sm:p-12 text-center space-y-6">
          <div className="space-y-3 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-50 tracking-tight">
              Start a Project with Maviya Attar Technologies
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              From custom business software and fast websites to n8n workflows and WhatsApp automation. Share your requirements and we will scope the architecture directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Button href="/contact" variant="primary" size="lg" icon={ArrowRight}>
              Contact Us
            </Button>
            <WhatsAppButton
              size="lg"
              label="Chat on WhatsApp"
              message="Hello Maviya Attar Technologies, I'd like to discuss a project."
            />
          </div>

          <div className="pt-6 border-t border-zinc-800/80 flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm font-mono text-zinc-400">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-2 hover:text-zinc-100 transition-colors"
            >
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="text-zinc-700 hidden sm:inline">/</span>
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 hover:text-zinc-100 transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <span className="text-zinc-700 hidden sm:inline">/</span>
            <span>Solapur, Maharashtra, India</span>
          </div>
        </div>
      </div>
    </section>
  );
};
