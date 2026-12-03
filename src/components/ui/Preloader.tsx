"use client";

import React, { useEffect, useState } from "react";
import { BrandIcon } from "./BrandLogo";

export const Preloader: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Check if user already saw intro this session or prefers reduced motion
    const hasSeenIntro = sessionStorage.getItem("mat_intro_seen");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (hasSeenIntro || prefersReducedMotion) {
      return;
    }

    setIsVisible(true);

    const step1 = setTimeout(() => setStep(1), 300);
    const step2 = setTimeout(() => setStep(2), 650);
    const step3 = setTimeout(() => setStep(3), 1000);
    const hide = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem("mat_intro_seen", "true");
    }, 1400);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
      clearTimeout(hide);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      onClick={() => setIsVisible(false)}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07090E] transition-opacity duration-500 cursor-pointer select-none"
    >
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/40 to-cyan-500/30 rounded-2xl blur-xl animate-pulse" />
          <div className="relative p-3 bg-[#0B0F19] border border-blue-500/40 rounded-2xl shadow-2xl">
            <BrandIcon size={56} />
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs sm:text-sm tracking-widest uppercase">
          <span
            className={`transition-all duration-300 ${
              step >= 1 ? "text-blue-400 font-bold opacity-100 scale-105" : "text-slate-600 opacity-40"
            }`}
          >
            BUILD
          </span>
          <span className="text-slate-700">→</span>
          <span
            className={`transition-all duration-300 ${
              step >= 2 ? "text-cyan-400 font-bold opacity-100 scale-105" : "text-slate-600 opacity-40"
            }`}
          >
            AUTOMATE
          </span>
          <span className="text-slate-700">→</span>
          <span
            className={`transition-all duration-300 ${
              step >= 3 ? "text-emerald-400 font-bold opacity-100 scale-105" : "text-slate-600 opacity-40"
            }`}
          >
            SCALE
          </span>
        </div>
      </div>
    </div>
  );
};
