import React from "react";
import { ArrowRight, LayoutGrid, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TechVisualizer } from "./TechVisualizer";
import { COMPANY_INFO } from "@/data/companyData";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-zinc-800/80 bg-[#090B0E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Solapur, Maharashtra · Software &amp; Automation Studio</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-zinc-50 leading-[1.08]">
              Software, websites, and automation built for real operations.
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
              {COMPANY_INFO.name} engineers custom Next.js web applications, n8n and Python workflow pipelines, WhatsApp Business integrations, and security-hardened software in Solapur, India.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button href="/contact" variant="primary" size="lg" icon={ArrowRight}>
                Discuss a Project
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                Explore Services
              </Button>
              <Button href="/templates" variant="outline" size="lg" icon={LayoutGrid}>
                View Templates
              </Button>
            </div>

            <div className="pt-6 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-zinc-100">Fast Static &amp; Next.js</div>
                  <p className="text-xs text-zinc-400">Clean, SEO-first web architecture</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-zinc-100">Self-Hosted Workflows</div>
                  <p className="text-xs text-zinc-400">n8n, Python &amp; WhatsApp API</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-zinc-100">Full Code Ownership</div>
                  <p className="text-xs text-zinc-400">Zero vendor lock-in</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <TechVisualizer />
          </div>
        </div>
      </div>
    </section>
  );
};
