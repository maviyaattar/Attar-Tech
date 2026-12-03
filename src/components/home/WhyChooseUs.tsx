import React from "react";
import {
  Code2,
  Bot,
  Zap,
  UserCheck,
  ShieldCheck,
  MapPin,
  CheckCircle,
} from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/companyData";

const ICON_MAP: Record<string, React.ElementType> = {
  Code2,
  Bot,
  Zap,
  UserCheck,
  ShieldCheck,
  MapPin,
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-[#090B0E] border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-50 tracking-tight">
            Engineering Principles
          </h2>
          <p className="text-zinc-400 text-base">
            We avoid bloated CMS plugins and opaque retainers in favor of clean, maintainable codebases you own outright.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || CheckCircle;
            return (
              <div
                key={idx}
                className="bg-[#11141A] border border-zinc-800/90 hover:border-zinc-700 rounded-xl p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 w-fit mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-100 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-xl bg-[#11141A] border border-zinc-800 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold text-zinc-100">
              Direct Engineering with Maviya Attar
            </h3>
            <p className="text-sm text-zinc-400 max-w-2xl">
              Based in Solapur, Maharashtra and delivering custom software, web applications, and automation pipelines for clients across India and globally.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2 rounded-lg shrink-0">
            <MapPin className="w-4 h-4" />
            Solapur, Maharashtra, India
          </span>
        </div>
      </div>
    </section>
  );
};
