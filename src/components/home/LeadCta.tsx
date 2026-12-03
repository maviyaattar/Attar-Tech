import React from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { COMPANY_INFO } from "@/data/companyData";

export const LeadCta: React.FC = () => {
  return (
    <section className="py-24 bg-[#07090E] relative overflow-hidden border-t border-slate-800/80">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl bg-gradient-to-b from-[#0C1222] to-[#080B15] border border-blue-500/30 p-8 sm:p-12 lg:p-16 text-center space-y-8 shadow-2xl shadow-blue-900/10">
          <div className="space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-4 py-1.5 rounded-full inline-block">
              Let&apos;s Build Together
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Ready to Upgrade Your Software &amp; Automations?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              From custom software systems and AI workflows to lightning-fast websites and WhatsApp bots. Let&apos;s discuss your project scope and launch timeline.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" variant="glow" size="lg" icon={ArrowRight}>
              Start Your Project
            </Button>
            <WhatsAppButton
              size="lg"
              label="Talk to Developer on WhatsApp"
              message="Hello Maviya Attar Technologies, I'd like to discuss my project requirements."
            />
          </div>

          {/* Quick Direct Contacts */}
          <div className="pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-mono text-slate-400">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="text-slate-700 hidden sm:inline">•</span>
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-cyan-400" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <span className="text-slate-700 hidden sm:inline">•</span>
            <span className="text-slate-400">
              Solapur, Maharashtra, India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
