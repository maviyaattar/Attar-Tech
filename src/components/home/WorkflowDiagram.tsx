"use client";

import React, { useState } from "react";
import {
  Globe,
  GitFork,
  Sparkles,
  MessageSquare,
  Database,
  BellRing,
  ArrowRight,
  Play,
  CheckCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const WorkflowDiagram: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(2);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const steps = [
    {
      id: 1,
      title: "Inbound Trigger",
      sub: "Lead submits inquiry",
      icon: Globe,
      color: "text-blue-400",
      bg: "bg-blue-950/40 border-blue-800/60",
      description: "A customer fills out a form on your Next.js website or clicks a Meta WhatsApp Ad.",
      payload: "{ name: 'Rahul S.', budget: '₹50,000+', service: 'Custom SaaS' }",
    },
    {
      id: 2,
      title: "n8n Webhook Ingestion",
      sub: "Zero-latency gateway",
      icon: GitFork,
      color: "text-cyan-400",
      bg: "bg-cyan-950/40 border-cyan-800/60",
      description: "Self-hosted n8n instance receives payload in 12ms, validates parameters, and removes duplicates.",
      payload: "{ event: 'lead_inbound', latency: '12ms', rate_limit: 'passed' }",
    },
    {
      id: 3,
      title: "AI Lead Scoring",
      sub: "LLM qualification",
      icon: Sparkles,
      color: "text-purple-400",
      bg: "bg-purple-950/40 border-purple-800/60",
      description: "AI analyzes intent, tags customer priority, and formats tailored conversational talking points.",
      payload: "{ intentScore: 94, tier: 'Enterprise', suggestedSlot: 'Tomorrow 3pm' }",
    },
    {
      id: 4,
      title: "WhatsApp Dispatch",
      sub: "Instant customer greeting",
      icon: MessageSquare,
      color: "text-emerald-400",
      bg: "bg-emerald-950/40 border-emerald-800/60",
      description: "Official WhatsApp Cloud API sends personalized greeting & portfolio link in under 3 seconds.",
      payload: "{ waStatus: 'delivered', template: 'instant_lead_welcome', read: true }",
    },
    {
      id: 5,
      title: "Database Sync & Alert",
      sub: "CRM & Sales Telegram",
      icon: Database,
      color: "text-amber-400",
      bg: "bg-amber-950/40 border-amber-800/60",
      description: "Record written to PostgreSQL database and sales team notified on phone with full dossier.",
      payload: "{ db_id: 'rec_9824', crm_status: 'synced', alert: 'Telegram dispatched' }",
    },
  ];

  const handleSimulate = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      if (current <= 5) {
        setActiveStep(current);
      } else {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 700);
  };

  const selected = steps.find((s) => s.id === activeStep) || steps[0];

  return (
    <section className="py-24 bg-[#05070D] relative border-t border-slate-800/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="emerald" size="md">
              Automation Architecture
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              How Our Business Automation Works
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Interactive simulation of an omnichannel lead capture, AI qualification, and instant WhatsApp dispatch engine.
            </p>
          </div>

          <button
            onClick={handleSimulate}
            disabled={isSimulating}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all active:scale-95 disabled:opacity-50"
          >
            <Play className={`w-4 h-4 ${isSimulating ? "animate-spin" : ""}`} />
            <span>{isSimulating ? "Simulating Workflow..." : "Run Live Simulation"}</span>
          </button>
        </div>

        {/* Interactive Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-8">
          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`p-4 rounded-xl text-left border transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  isActive
                    ? `${step.bg} shadow-lg shadow-black/60 scale-[1.02]`
                    : "bg-[#090D18]/80 border-slate-800/80 hover:border-slate-700 opacity-70 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg ${step.bg} ${step.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono font-bold text-slate-400">
                    0{step.id}
                  </span>
                </div>

                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-100 line-clamp-1">
                    {step.title}
                  </h3>
                  <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                    {step.sub}
                  </span>
                </div>

                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Panel */}
        <div className="rounded-2xl bg-[#080C17] border border-slate-800 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold uppercase text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-3 py-1 rounded-full">
                Step 0{selected.id} of 05 Active
              </span>
              <span className="text-xs text-slate-400 font-mono">Execution Target: &lt; 3.0s</span>
            </div>

            <h3 className="text-2xl font-bold text-white">
              {selected.title}
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {selected.description}
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle className="w-3.5 h-3.5" /> End-to-End Encrypted
              </span>
              <span className="flex items-center gap-1 text-blue-400">
                <CheckCircle className="w-3.5 h-3.5" /> Automated Retries
              </span>
              <span className="flex items-center gap-1 text-cyan-400">
                <CheckCircle className="w-3.5 h-3.5" /> Zero Per-Task Fee
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#04060A] border border-slate-800/90 rounded-xl p-4 font-mono text-xs overflow-x-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-slate-400 mb-2">
              <span>Live Payload Inspector</span>
              <span className="text-emerald-400 font-semibold">200 OK</span>
            </div>
            <pre className="text-slate-300">
              <code>{selected.payload}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};
