"use client";

import React, { useState } from "react";
import { Rocket, Sparkles, Check, ArrowRight, Star, Users } from "lucide-react";

export const StartupDemo: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [waitlistPos, setWaitlistPos] = useState(248);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setIsSubmitted(true);
    setWaitlistPos((prev) => prev + 1);
  };

  return (
    <div className="bg-[#05070E] text-slate-100 min-h-screen font-sans flex flex-col justify-between">
      {/* Navbar */}
      <header className="border-b border-slate-800/80 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Rocket className="w-5 h-5 text-blue-500" />
          <span className="font-extrabold text-white text-base tracking-tight">VELOCE</span>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded ml-2">
            Startup Demo
          </span>
        </div>
        <a
          href="#waitlist"
          className="text-xs font-semibold px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg"
        >
          Join Waitlist
        </a>
      </header>

      {/* Hero */}
      <main className="max-w-4xl mx-auto px-4 py-20 text-center space-y-8">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-950/60 to-purple-950/60 border border-blue-800/50 px-4 py-1.5 rounded-full text-xs text-blue-300 font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Backed by Top Tier Angels • Launching Q3 2026
        </div>

        <h1 className="text-4xl sm:text-7xl font-black text-white tracking-tight leading-tight">
          The Future of Work is <span className="text-gradient-blue">Instant.</span>
        </h1>

        <p className="text-slate-400 text-base sm:text-xl max-w-xl mx-auto">
          Eliminate meeting fatigue and async confusion with real-time AI work telemetry.
        </p>

        {/* Waitlist Form */}
        <div id="waitlist" className="max-w-md mx-auto">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email..."
                className="flex-1 bg-[#090D18] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-blue-600/30 flex items-center gap-1.5"
              >
                <span>Join</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800 text-center space-y-1 animate-in fade-in-50">
              <span className="text-xs font-bold text-emerald-400 flex items-center justify-center gap-1.5">
                <Check className="w-4 h-4" /> You&apos;re on the VIP waitlist!
              </span>
              <p className="text-xs text-slate-300">
                Your spot: <span className="font-mono font-bold text-white">#{waitlistPos}</span>. We&apos;ll email you when your invite opens.
              </p>
            </div>
          )}

          <div className="flex items-center justify-center gap-2 mt-4 text-xs text-slate-400 font-mono">
            <Users className="w-3.5 h-3.5 text-blue-400" />
            <span>2,480+ founders and engineers waiting</span>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800/60 py-6 text-center text-xs text-slate-400 font-mono">
        © 2026 Veloce Inc. All rights reserved.
      </footer>
    </div>
  );
};
