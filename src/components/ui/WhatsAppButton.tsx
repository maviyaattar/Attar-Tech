"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";

interface WhatsAppButtonProps {
  message?: string;
  className?: string;
  variant?: "floating" | "inline" | "banner";
  label?: string;
  size?: "sm" | "md" | "lg";
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message = "Hello Maviya Attar Technologies, I would like to discuss a project.",
  className = "",
  variant = "inline",
  label = "Chat on WhatsApp",
  size = "md",
}) => {
  const encodedMsg = encodeURIComponent(message);
  const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodedMsg}`;

  if (variant === "floating") {
    return (
      <aside aria-label="WhatsApp quick chat" className="fixed bottom-6 right-6 z-40">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-slate-950 font-bold text-sm px-4 py-3 rounded-full shadow-2xl shadow-[#25D366]/30 transition-all duration-300 hover:scale-105 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366] focus:ring-offset-[#07090E]"
        >
          <div className="relative">
            <span className="animate-ping absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-emerald-300 opacity-75" />
            <MessageSquare className="w-5 h-5 fill-slate-950" />
          </div>
          <span className="hidden sm:inline font-semibold">Direct WhatsApp</span>
        </a>
      </aside>
    );
  }

  const sizeClasses = {
    sm: "px-3.5 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-6 py-3.5 text-base gap-2.5",
  };

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center font-semibold rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-slate-950 shadow-lg shadow-[#25D366]/20 hover:shadow-[#25D366]/40 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${sizeClasses[size]} ${className}`}
    >
      <MessageSquare className="w-4 h-4 fill-slate-950 flex-shrink-0" />
      <span>{label}</span>
    </a>
  );
};
