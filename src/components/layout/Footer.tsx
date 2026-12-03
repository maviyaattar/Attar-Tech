import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight, MessageSquare } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { COMPANY_INFO } from "@/data/companyData";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#05070C] relative overflow-hidden text-slate-400">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          {/* Brand Column (5 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <BrandLogo size="lg" />
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Building software, automation, and digital products for modern businesses.
              Engineered with modern architecture, zero bloat, and long-term scalability.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-[#25D366]" />
                <span>WhatsApp: +91 9272486121</span>
              </a>
            </div>
          </div>

          {/* Services Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-mono">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services/web-development" className="hover:text-blue-400 transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/services/software-development" className="hover:text-blue-400 transition-colors">
                  Software Development
                </Link>
              </li>
              <li>
                <Link href="/services/automation" className="hover:text-blue-400 transition-colors">
                  Business Automation
                </Link>
              </li>
              <li>
                <Link href="/services/ai-solutions" className="hover:text-blue-400 transition-colors">
                  AI Solutions & Agents
                </Link>
              </li>
              <li>
                <Link href="/services/saas-development" className="hover:text-blue-400 transition-colors">
                  SaaS Engineering
                </Link>
              </li>
              <li>
                <Link href="/services/n8n-automation" className="hover:text-blue-400 transition-colors">
                  n8n Workflows
                </Link>
              </li>
              <li>
                <Link href="/services/whatsapp-automation" className="hover:text-blue-400 transition-colors">
                  WhatsApp Automation
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Resources Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-mono">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-blue-400 transition-colors">
                  Portfolio / Work
                </Link>
              </li>
              <li>
                <Link href="/templates" className="hover:text-blue-400 transition-colors">
                  Templates Showcase
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-400 transition-colors">
                  Contact & Inquiry
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-blue-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-blue-400 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-blue-400 transition-colors">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Founder Info (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-mono">
              Direct Contact
            </h4>
            <div className="space-y-3 text-sm">
              <div>
                <span className="block text-xs text-slate-400 font-mono uppercase">Founder / Developer</span>
                <span className="font-semibold text-slate-200">{COMPANY_INFO.founder}</span>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-300">
                  {COMPANY_INFO.location.city}, {COMPANY_INFO.location.state}, {COMPANY_INFO.location.country}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div>
            © {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-slate-300 transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-slate-300 transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
