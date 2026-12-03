import React from "react";
import { ArrowRight, Sparkles, LayoutGrid, Zap, Shield, Bot } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { TechVisualizer } from "./TechVisualizer";
import { COMPANY_INFO } from "@/data/companyData";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden tech-grid">
      {/* Background Radial Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/15 via-cyan-500/10 to-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left Content (7 cols) */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2">
              <Badge variant="blue" size="md">
                Production Engineering &amp; Automation
              </Badge>
              <span className="hidden sm:inline-flex text-xs font-mono text-slate-400">
                Solapur, Maharashtra • Global Delivery
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
                <span>Build.</span>{" "}
                <span className="text-gradient-blue">Automate.</span>{" "}
                <span>Scale.</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed">
                {COMPANY_INFO.heroSubheading}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Button href="/contact" variant="glow" size="lg" icon={ArrowRight}>
                Start a Project
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                Explore Our Services
              </Button>
              <Button href="/templates" variant="outline" size="lg" icon={LayoutGrid}>
                View Templates
              </Button>
            </div>

            {/* Trust Points */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-left">
              <div>
                <div className="flex items-center gap-1.5 text-slate-200 font-bold text-sm sm:text-base">
                  <Zap className="w-4 h-4 text-blue-400" />
                  <span>Sub-Second</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Next.js Web Speed</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-slate-200 font-bold text-sm sm:text-base">
                  <Bot className="w-4 h-4 text-cyan-400" />
                  <span>24/7 Autopilot</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">n8n &amp; WhatsApp Sync</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-slate-200 font-bold text-sm sm:text-base">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>100% Owned</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Zero Vendor Lock-in</p>
              </div>
            </div>
          </div>

          {/* Hero Right Interactive Visualizer (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative">
              {/* Floating Badge Above */}
              <div className="absolute -top-4 -left-4 z-20 hidden sm:flex items-center gap-2 bg-[#090E1A]/95 border border-blue-500/30 rounded-xl px-3.5 py-2 shadow-xl backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-xs font-mono text-slate-200 font-semibold">
                  API Response: 42ms
                </span>
              </div>

              {/* Visualizer Frame */}
              <TechVisualizer />

              {/* Floating Badge Below */}
              <div className="absolute -bottom-4 -right-4 z-20 hidden sm:flex items-center gap-2 bg-[#090E1A]/95 border border-cyan-500/30 rounded-xl px-3.5 py-2 shadow-xl backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-xs font-mono text-slate-200 font-semibold">
                  Zero Task Fee Automation
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
