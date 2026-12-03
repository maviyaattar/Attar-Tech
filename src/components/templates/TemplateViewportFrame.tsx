"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Monitor,
  Tablet,
  Smartphone,
  Maximize2,
  ArrowLeft,
  MessageSquare,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { TemplateItem } from "@/types";
import { TemplateRenderer } from "./TemplateRenderer";
import { COMPANY_INFO } from "@/data/companyData";

interface TemplateViewportFrameProps {
  template: TemplateItem;
}

export const TemplateViewportFrame: React.FC<TemplateViewportFrameProps> = ({
  template,
}) => {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile" | "fullscreen">("desktop");

  const viewportClasses = {
    desktop: "w-full max-w-7xl mx-auto rounded-2xl border border-slate-800 shadow-2xl overflow-hidden my-6",
    tablet: "w-full max-w-[768px] mx-auto rounded-3xl border-4 border-slate-800 shadow-2xl overflow-hidden my-6",
    mobile: "w-full max-w-[390px] mx-auto rounded-[3rem] border-8 border-slate-800 shadow-2xl overflow-hidden my-6",
    fullscreen: "w-full min-h-screen",
  };

  const waMessage = encodeURIComponent(
    `Hello Maviya Attar Technologies, I'd like to get the "${template.title}" template customized for my business.`
  );
  const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${waMessage}`;

  return (
    <div className="min-h-screen bg-[#04060B] flex flex-col justify-between">
      {/* Control Top Bar */}
      <header className="sticky top-0 z-40 bg-[#070A14]/95 border-b border-slate-800 px-4 sm:px-6 py-3 flex items-center justify-between backdrop-blur-xl gap-4">
        {/* Left: Back & Title */}
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/templates/${template.slug}`}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-1 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Details</span>
          </Link>

          <div className="truncate">
            <h1 className="text-sm font-bold text-white truncate">{template.title}</h1>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.2 rounded inline-block">
              {template.categoryLabel}
            </span>
          </div>
        </div>

        {/* Center: Device Viewport Switcher */}
        <div className="hidden md:flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setViewport("desktop")}
            className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
              viewport === "desktop" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
            }`}
            title="Desktop View (1440px)"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Desktop</span>
          </button>
          <button
            onClick={() => setViewport("tablet")}
            className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
              viewport === "tablet" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
            }`}
            title="Tablet View (768px)"
          >
            <Tablet className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Tablet</span>
          </button>
          <button
            onClick={() => setViewport("mobile")}
            className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
              viewport === "mobile" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
            }`}
            title="Mobile View (390px)"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Mobile</span>
          </button>
          <button
            onClick={() => setViewport("fullscreen")}
            className={`p-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
              viewport === "fullscreen" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
            }`}
            title="Full Width"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30 hover:bg-[#25D366]/20 transition-all flex items-center gap-1.5 text-xs font-semibold"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-[#25D366]" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          <Link
            href={`/contact?template=${encodeURIComponent(template.title)}`}
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-blue-600/30"
          >
            Request This Template
          </Link>
        </div>
      </header>

      {/* Interactive Frame Body */}
      <main className="flex-1 p-2 sm:p-4 flex items-center justify-center overflow-x-auto">
        <div className={viewportClasses[viewport]}>
          <TemplateRenderer slug={template.slug} />
        </div>
      </main>
    </div>
  );
};
