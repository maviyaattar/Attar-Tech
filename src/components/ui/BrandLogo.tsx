import React from "react";
import Link from "next/link";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
}

export const BrandIcon: React.FC<{ className?: string; size?: number }> = ({
  className = "",
  size = 32,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block flex-shrink-0 ${className}`}
      aria-label="Maviya Attar Technologies Logo"
    >
      <defs>
        <linearGradient id="matBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="matDarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0B1329" />
        </linearGradient>
        <filter id="subtleGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer Triangle Dark Framework (MAT Monogram) */}
      <path
        d="M50 8 L90 85 H74 L64 65 H36 L26 85 H10 L50 8Z"
        fill="#0F172A"
        stroke="#1E293B"
        strokeWidth="1.5"
      />

      {/* Top Inner Triangle - Electric Blue Accent */}
      <path
        d="M50 24 L61 48 H39 L50 24Z"
        fill="url(#matBlueGrad)"
      />

      {/* Central T Bar & Vertical Pillar */}
      <path
        d="M28 52 H72 V60 H56 V85 H44 V60 H28 V52Z"
        fill="#0A0F1D"
        stroke="#1E293B"
        strokeWidth="1"
      />

      {/* Left Wing Electric Blue Accent */}
      <path
        d="M23 70 L34 70 L28 82 L17 82 L23 70Z"
        fill="url(#matBlueGrad)"
      />

      {/* Right Wing Electric Blue Accent */}
      <path
        d="M77 70 L66 70 L72 82 L83 82 L77 70Z"
        fill="url(#matBlueGrad)"
      />
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = "",
  showText = true,
  size = "md",
  href = "/",
}) => {
  const sizeMap = {
    sm: { icon: 26, title: "text-sm", sub: "text-[10px]" },
    md: { icon: 34, title: "text-base", sub: "text-[11px]" },
    lg: { icon: 42, title: "text-lg", sub: "text-xs" },
    xl: { icon: 52, title: "text-xl", sub: "text-sm" },
  };

  const currentSize = sizeMap[size];

  const content = (
    <div className={`flex items-center gap-3 group transition-transform duration-200 ${className}`}>
      {/* Brand Mark with glowing ambient backdrop */}
      <div className="relative flex items-center justify-center">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/30 to-cyan-500/20 rounded-lg blur-md opacity-60 group-hover:opacity-100 transition duration-300" />
        <div className="relative p-1 bg-[#090D16] border border-slate-800/80 rounded-lg shadow-inner">
          <BrandIcon size={currentSize.icon} />
        </div>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold tracking-tight text-white flex items-center gap-1.5 leading-none ${currentSize.title}`}>
            <span>Maviya Attar</span>
            <span className="text-blue-500 font-semibold">Technologies</span>
          </span>
          <span className={`text-slate-400 font-mono tracking-wider uppercase mt-1 ${currentSize.sub}`}>
            Software • Automation • AI
          </span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg">
        {content}
      </Link>
    );
  }

  return content;
};
