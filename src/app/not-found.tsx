import React from "react";
import Link from "next/link";
import { Terminal, Home, LayoutGrid, Cpu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-24 tech-grid">
      <div className="max-w-xl w-full text-center space-y-8 bg-[#090D1A]/90 border border-slate-800 p-8 sm:p-12 rounded-3xl shadow-2xl backdrop-blur-xl">
        <div className="inline-flex items-center gap-2">
          <Badge variant="blue" size="md">Error 404</Badge>
          <span className="text-xs font-mono text-slate-400">Route Not Found</span>
        </div>

        <div className="space-y-3">
          <div className="text-7xl sm:text-8xl font-black font-mono text-gradient-blue">
            404
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Target Endpoint Does Not Exist
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            The page or route you are looking for has been moved, archived, or never existed in this deployment.
          </p>
        </div>

        {/* Action Links */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="glow" size="md" icon={Home} iconPosition="left">
            Back to Home
          </Button>
          <Button href="/services" variant="secondary" size="md">
            Explore Services
          </Button>
          <Button href="/templates" variant="outline" size="md" icon={LayoutGrid}>
            View Templates
          </Button>
        </div>

        <div className="pt-6 border-t border-slate-800/80 text-xs font-mono text-slate-400">
          Need help? <Link href="/contact" className="text-blue-400 hover:underline">Contact Maviya Attar Technologies</Link>
        </div>
      </div>
    </div>
  );
}
