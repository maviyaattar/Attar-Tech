import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "blue" | "cyan" | "emerald" | "purple" | "slate";
  size?: "sm" | "md";
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "blue",
  size = "md",
  className = "",
  dot = true,
}) => {
  const variantStyles = {
    blue: "bg-blue-950/60 text-blue-400 border-blue-800/60",
    cyan: "bg-cyan-950/60 text-cyan-400 border-cyan-800/60",
    emerald: "bg-emerald-950/60 text-emerald-400 border-emerald-800/60",
    purple: "bg-purple-950/60 text-purple-400 border-purple-800/60",
    slate: "bg-slate-900/80 text-slate-300 border-slate-700/80",
  };

  const dotStyles = {
    blue: "bg-blue-400",
    cyan: "bg-cyan-400",
    emerald: "bg-emerald-400",
    purple: "bg-purple-400",
    slate: "bg-slate-400",
  };

  const sizeStyles = {
    sm: "text-[11px] px-2.5 py-0.5 font-mono",
    md: "text-xs px-3 py-1 font-mono",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border shadow-sm backdrop-blur-md uppercase tracking-wider font-medium ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotStyles[variant]}`}
          />
          <span
            className={`relative inline-flex rounded-full h-1.5 w-1.5 ${dotStyles[variant]}`}
          />
        </span>
      )}
      {children}
    </span>
  );
};
