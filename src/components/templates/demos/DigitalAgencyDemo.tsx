"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Sparkles, PhoneCall } from "lucide-react";

export const DigitalAgencyDemo: React.FC = () => {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      title: "FinTech Mobile Banking Core",
      category: "apps",
      tag: "Full-Stack & UX",
      img: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=600&auto=format&fit=crop",
      metric: "Sub-Second Transfers",
    },
    {
      title: "Luxury Electric Vehicle Brand",
      category: "web",
      tag: "Next.js Web Portal",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600&auto=format&fit=crop",
      metric: "100 Lighthouse Score",
    },
    {
      title: "AI Healthcare Diagnostics Portal",
      category: "ai",
      tag: "AI & Vector Search",
      img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600&auto=format&fit=crop",
      metric: "99.4% Extraction Rate",
    },
  ];

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="bg-[#080B12] text-slate-100 min-h-screen font-sans">
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-black text-xl text-white tracking-tighter">HYPERSCALE</span>
          <span className="text-[10px] font-mono text-purple-400 bg-purple-950 px-2 py-0.5 rounded ml-2">
            Agency Demo
          </span>
        </div>
        <button className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold">
          Book Discovery Call
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-16 space-y-12">
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest">
            Creative & Technical Agency
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            We Craft Category-Defining Digital Products
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            High-converting web design, bespoke engineering, and growth infrastructure for brands ready to scale.
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 border-b border-slate-800 pb-4">
          {["all", "web", "apps", "ai"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg ${
                filter === cat ? "bg-purple-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((proj, idx) => (
            <div
              key={idx}
              className="group bg-[#0D1220] border border-slate-800 rounded-2xl overflow-hidden hover:border-purple-500/40 transition-all flex flex-col justify-between"
            >
              <div className="relative h-52 w-full bg-slate-950">
                <Image
                  src={proj.img}
                  alt={proj.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-mono text-purple-300">
                  {proj.metric}
                </div>
              </div>

              <div className="p-6 space-y-2">
                <span className="text-[10px] font-mono uppercase text-slate-400">{proj.tag}</span>
                <h3 className="text-base font-bold text-white group-hover:text-purple-400 flex items-center justify-between">
                  <span>{proj.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </h3>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
