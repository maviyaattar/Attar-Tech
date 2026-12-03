"use client";

import React, { useState } from "react";
import {
  Shield,
  Layers,
  Cpu,
  Server,
  CheckCircle2,
  ArrowRight,
  Database,
  Lock,
} from "lucide-react";

export const SoftwareCompanyDemo: React.FC = () => {
  const [activeArch, setActiveArch] = useState<"api" | "db" | "security">("api");

  const archSpecs = {
    api: {
      title: "High-Throughput Distributed API Gateway",
      desc: "Handles tens of thousands of requests per second with automatic rate-limiting, edge caching, and JWT verification.",
      specs: ["Sub-30ms Global P99", "Edge TLS Termination", "Automatic Swagger/OpenAPI Generation"],
    },
    db: {
      title: "Multi-Region Relational & Document Storage",
      desc: "Normalized PostgreSQL schemas paired with Redis caching and automatic point-in-time recovery.",
      specs: ["ACID Compliance Guaranteed", "Automated Read-Replicas", "Zero-Loss Failover"],
    },
    security: {
      title: "Zero-Trust Enterprise Compliance",
      desc: "Granular Role-Based Access Control (RBAC), end-to-end payload encryption, and tamper-proof audit trails.",
      specs: ["AES-256 at Rest & TLS 1.3 in Transit", "OWASP Top 10 Hardened", "SOC-2 / GDPR Ready"],
    },
  };

  const current = archSpecs[activeArch];

  return (
    <div className="bg-[#07090F] text-slate-100 min-h-screen font-sans">
      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-[#0A0E1A] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-blue-600 text-white">
            <Cpu className="w-4 h-4" />
          </div>
          <span className="font-bold text-white tracking-tight">ApexLogic Systems</span>
          <span className="text-[10px] font-mono text-blue-400 bg-blue-950 px-2 py-0.5 rounded ml-2">
            Software Co. Demo
          </span>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold">
          Schedule Architecture Review
        </button>
      </header>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-4 py-16 text-center space-y-6">
        <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/60 border border-cyan-800/60 px-3 py-1 rounded-full">
          Mission-Critical Enterprise Software
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          Engineering Resilient <span className="text-blue-500">Core Systems</span>
        </h1>
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
          We architect custom backends, data pipelines, and internal ERP solutions for operations that cannot afford downtime.
        </p>

        {/* Interactive Architecture Explorer */}
        <div className="mt-12 text-left bg-[#0B101E] border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 flex-wrap gap-3">
            <h3 className="text-lg font-bold text-white">
              Interactive System Architecture Blueprint
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveArch("api")}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg font-mono ${
                  activeArch === "api" ? "bg-blue-600 text-white" : "bg-slate-900 text-slate-400"
                }`}
              >
                API Mesh
              </button>
              <button
                onClick={() => setActiveArch("db")}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg font-mono ${
                  activeArch === "db" ? "bg-blue-600 text-white" : "bg-slate-900 text-slate-400"
                }`}
              >
                Database Layer
              </button>
              <button
                onClick={() => setActiveArch("security")}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg font-mono ${
                  activeArch === "security" ? "bg-blue-600 text-white" : "bg-slate-900 text-slate-400"
                }`}
              >
                Security & RBAC
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h4 className="text-xl font-bold text-white">{current.title}</h4>
              <p className="text-sm text-slate-300 leading-relaxed">{current.desc}</p>
              <ul className="space-y-2 pt-2">
                {current.specs.map((s, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-[#060810] border border-slate-800 font-mono text-xs text-slate-300 space-y-2">
              <div className="text-slate-400 text-[11px] pb-2 border-b border-slate-800 flex justify-between">
                <span>Architecture Health</span>
                <span className="text-emerald-400">99.99% Guaranteed</span>
              </div>
              <div className="pt-2 text-blue-400">
                [NODE_01]: Ingest Gateway (Healthy)<br />
                [NODE_02]: Worker Cluster (3 instances running)<br />
                [DATABASE]: PostgreSQL Primary (Write), Read Replicas (x2)<br />
                [CACHE]: Redis In-Memory Mesh (0.8ms query)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
