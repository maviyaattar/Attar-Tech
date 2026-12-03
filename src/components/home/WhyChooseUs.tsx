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
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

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
    <section className="py-24 bg-[#07090E] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <Badge variant="emerald" size="md">
            The MAT Standard
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Technology Should Solve Business Problems
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Not create more of them. We reject bloated templates, recurring plugin nightmares, and opaque agency markups in favor of pure engineering clarity.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || CheckCircle;
            return (
              <Card
                key={idx}
                className="bg-[#0A0E1A]/80 border-slate-800 hover:border-emerald-500/40 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-800/40 text-emerald-400 w-fit mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Founder Quote Card */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-indigo-950/40 border border-slate-800 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-xl font-bold text-white">
              Direct Engineering Partnership with Founder Maviya Attar
            </h4>
            <p className="text-sm text-slate-300 max-w-2xl">
              Based in Solapur, Maharashtra and delivering high-velocity technical solutions for businesses worldwide. Every line of code and automation pipeline is built to enterprise standards.
            </p>
          </div>

          <div className="flex-shrink-0">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-4 py-2 rounded-xl">
              <MapPin className="w-4 h-4 text-cyan-400" />
              Solapur, Maharashtra, India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
