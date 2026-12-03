import React from "react";
import Link from "next/link";
import {
  Globe,
  Layers,
  Cpu,
  Rocket,
  Sparkles,
  Workflow,
  GitFork,
  MessageSquare,
  Mail,
  BarChart3,
  Cable,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";
import { TRUST_CAPABILITIES } from "@/data/companyData";

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  Layers,
  Cpu,
  Rocket,
  Sparkles,
  Workflow,
  GitFork,
  MessageSquare,
  Mail,
  BarChart3,
  Cable,
  LayoutDashboard,
};

export const CapabilitiesGrid: React.FC = () => {
  return (
    <section className="py-20 bg-[#090B0E] border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-50 tracking-tight">
            What We Engineer
          </h2>
          <p className="text-zinc-400 text-base">
            Focused web platforms, internal software, and automated pipelines built without bloated templates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TRUST_CAPABILITIES.map((item) => {
            const Icon = ICON_MAP[item.icon] || Globe;
            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between p-6 rounded-xl bg-[#11141A] border border-zinc-800/90 hover:border-emerald-500/40 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-zinc-400">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-zinc-100 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-zinc-800/70">
                  <Link
                    href="/services"
                    className="text-xs font-mono text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5"
                  >
                    <span>View service scope</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
