"use client";

import React, { useState } from "react";
import { GitFork, DollarSign, Clock, ArrowRight, Zap, CheckCircle2 } from "lucide-react";

export const AutomationAgencyDemo: React.FC = () => {
  const [hoursPerWeek, setHoursPerWeek] = useState(25);
  const [hourlyWage, setHourlyWage] = useState(800); // INR or converted

  const annualSavings = Math.round(hoursPerWeek * hourlyWage * 50 * 0.85);
  const hoursSavedAnnual = Math.round(hoursPerWeek * 50 * 0.85);

  return (
    <div className="bg-[#060911] text-slate-100 min-h-screen font-sans">
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-600 text-slate-950 font-bold">
            <GitFork className="w-4 h-4" />
          </div>
          <span className="font-extrabold text-white tracking-tight">AutoFlow Solutions</span>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded ml-2">
            Automation Agency Demo
          </span>
        </div>
        <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-lg text-xs">
          Get Free Workflow Audit
        </button>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-16 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/60 border border-emerald-800/60 px-3 py-1 rounded-full">
            Zero Zapier Bills • 100% n8n Automation
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Automate Manual Work. <span className="text-emerald-400">Scale Profit.</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base">
            We build custom, self-hosted n8n pipelines that connect your CRM, WhatsApp, accounting, and forms into a 24/7 autonomous engine.
          </p>
        </div>

        {/* Interactive ROI Calculator */}
        <div className="bg-[#090E1B] border border-emerald-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
          <div className="text-center space-y-1 border-b border-slate-800 pb-4">
            <h3 className="text-xl font-bold text-white">Interactive Automation Savings Calculator</h3>
            <p className="text-xs text-slate-400">Estimate how much time and payroll your business reclaims every year.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-200 mb-2">
                  <span>Weekly Manual Task Hours:</span>
                  <span className="text-emerald-400 font-mono font-bold text-sm">{hoursPerWeek} hrs/week</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-200 mb-2">
                  <span>Average Hourly Staff Cost:</span>
                  <span className="text-emerald-400 font-mono font-bold text-sm">₹{hourlyWage}/hr</span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="3000"
                  step="50"
                  value={hourlyWage}
                  onChange={(e) => setHourlyWage(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#04070D] border border-slate-800 p-6 space-y-4 text-center">
              <span className="text-xs font-mono uppercase text-slate-400">Estimated Annual Impact</span>
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono">
                ₹{annualSavings.toLocaleString("en-IN")}
              </div>
              <div className="text-xs text-slate-300 font-mono">
                + <span className="text-white font-bold">{hoursSavedAnnual.toLocaleString()} hours</span> freed for core business growth
              </div>
              <button className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-emerald-500/20">
                Book 15-Min Pipeline Review
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
