"use client";

import React, { useState } from "react";
import { Terminal, Github, Linkedin, Mail, Code, Sparkles, Send } from "lucide-react";

export const PortfolioDemo: React.FC = () => {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<Array<{ cmd: string; output: string }>>([
    { cmd: "whoami", output: "DevForge // Senior Staff Engineer & Systems Architect" },
    { cmd: "skills", output: "Next.js, TypeScript, PostgreSQL, n8n, Rust, Docker, Distributed Systems" },
  ]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = command.trim().toLowerCase();
    if (!clean) return;

    let output = "";
    if (clean === "help") {
      output = "Available commands: whoami, skills, projects, contact, clear";
    } else if (clean === "skills") {
      output = "Next.js, React, TypeScript, Node.js, Python, PostgreSQL, Prisma, n8n, Redis, Docker, AWS";
    } else if (clean === "whoami") {
      output = "DevForge // Senior Staff Engineer building high-throughput web applications and AI workflows.";
    } else if (clean === "projects") {
      output = "1. Omni-Workflow Engine (n8n/Next.js)\n2. CloudPulse Telemetry (Distributed Mesh)\n3. Vision OCR Extractor (Claude/FastAPI)";
    } else if (clean === "contact") {
      output = "Email: contact@maviyaattar.dev | WhatsApp: +91 9272486121";
    } else if (clean === "clear") {
      setHistory([]);
      setCommand("");
      return;
    } else {
      output = `Command not recognized: '${clean}'. Type 'help' for available commands.`;
    }

    setHistory((prev) => [...prev, { cmd: command, output }]);
    setCommand("");
  };

  return (
    <div className="bg-[#050811] text-slate-200 min-h-screen font-mono p-6 flex flex-col justify-between">
      <header className="border-b border-slate-800 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-bold text-white">devforge@solapur-vps:~</span>
          <span className="text-[10px] bg-slate-900 text-slate-400 border border-slate-800 px-2 py-0.5 rounded">
            Portfolio Demo
          </span>
        </div>
        <div className="flex gap-4 text-xs text-slate-400">
          <span className="text-emerald-400 font-bold">STATUS: AVAILABLE FOR CONTRACTS</span>
        </div>
      </header>

      {/* Terminal View */}
      <main className="max-w-4xl mx-auto w-full my-8 bg-[#090D1A] border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="text-xs text-slate-400 pb-3 border-b border-slate-800 flex justify-between">
          <span>Interactive Terminal Emulator</span>
          <span>Type &apos;help&apos; for commands</span>
        </div>

        <div className="space-y-3 text-xs leading-relaxed max-h-[50vh] overflow-y-auto">
          {history.map((h, i) => (
            <div key={i} className="space-y-1">
              <div className="text-blue-400 font-bold flex items-center gap-1.5">
                <span className="text-emerald-400">$</span> {h.cmd}
              </div>
              <div className="text-slate-300 pl-4 whitespace-pre-wrap">{h.output}</div>
            </div>
          ))}
        </div>

        <form onSubmit={handleCommand} className="flex items-center gap-2 pt-3 border-t border-slate-800">
          <span className="text-emerald-400 font-bold">$</span>
          <input
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            placeholder="Type 'projects' or 'skills'..."
            className="flex-1 bg-transparent text-xs text-white focus:outline-none font-mono"
            autoFocus
          />
          <button type="submit" className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300">
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </main>

      <footer className="text-center text-xs text-slate-400 border-t border-slate-800 pt-4">
        DevForge Portfolio Template • Solapur, Maharashtra
      </footer>
    </div>
  );
};
