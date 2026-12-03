import React from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "@/data/companyData";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export const ProcessTimeline: React.FC = () => {
  return (
    <section className="py-24 bg-[#05070D] relative border-t border-slate-800/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <Badge variant="blue" size="md">
            Engineering Methodology
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Our 6-Step Execution Process
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Structured, transparent, and disciplined engineering milestones from initial discovery to production deployment.
          </p>
        </div>

        {/* 6-Step Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((step) => (
            <Card
              key={step.number}
              className="relative bg-[#090D18]/90 border-slate-800 hover:border-blue-500/40 p-6 flex flex-col justify-between"
            >
              <div>
                {/* Step Top */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-extrabold font-mono text-gradient-blue">
                    {step.number}
                  </span>
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
                    Phase: {step.phase}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-2.5">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-400 leading-relaxed mb-5">
                  {step.description}
                </p>
              </div>

              {/* Key Deliverables */}
              <div className="pt-4 border-t border-slate-800/80 space-y-2">
                <span className="block text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Key Deliverables
                </span>
                <ul className="space-y-1.5">
                  {step.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
