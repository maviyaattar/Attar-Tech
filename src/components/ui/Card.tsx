import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: boolean;
  glowColor?: "blue" | "cyan" | "emerald" | "purple";
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  hoverGlow = true,
  glowColor = "blue",
  ...props
}) => {
  const glowBorder = {
    blue: "hover:border-blue-500/40 hover:shadow-blue-500/10",
    cyan: "hover:border-cyan-500/40 hover:shadow-cyan-500/10",
    emerald: "hover:border-emerald-500/40 hover:shadow-emerald-500/10",
    purple: "hover:border-purple-500/40 hover:shadow-purple-500/10",
  };

  return (
    <div
      className={`relative rounded-xl bg-[#0B0F19]/90 border border-slate-800/80 p-6 backdrop-blur-md transition-all duration-300 ${
        hoverGlow
          ? `hover:-translate-y-1 hover:shadow-xl ${glowBorder[glowColor]}`
          : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
