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
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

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
    <section className="py-24 bg-[#07090E] relative overflow-hidden border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <Badge variant="cyan" size="md">
            Capabilities &amp; Systems
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            What We Engineer &amp; Build
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            From lightning-fast consumer websites and SaaS platforms to deep business process automations and AI systems.
          </p>
        </div>

        {/* Capabilities 12-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRUST_CAPABILITIES.map((item) => {
            const Icon = ICON_MAP[item.icon] || Globe;
            return (
              <Card
                key={item.id}
                className="group relative flex flex-col justify-between h-full bg-[#0A0E1A]/80 hover:bg-[#0E1526]/90 border-slate-800 hover:border-blue-500/40 transition-all duration-300"
              >
                <div>
                  {/* Icon & Badge Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-2.5 rounded-xl bg-blue-950/40 border border-blue-800/40 text-blue-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono font-medium text-slate-400 px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-800/60 flex items-center justify-between">
                  <Link
                    href="/services"
                    className="text-xs font-mono text-blue-400 font-semibold group-hover:underline flex items-center gap-1"
                  >
                    Explore specifications <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
