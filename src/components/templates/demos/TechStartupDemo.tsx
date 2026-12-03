"use client";

import React, { useState } from "react";
import { Terminal, Globe, Cpu, Check, Copy, Zap, Server } from "lucide-react";

export const TechStartupDemo: React.FC = () => {
  const [lang, setLang] = useState<"node" | "python" | "go" | "curl">("node");
  const [copied, setCopied] = useState(false);

  const codeSnippets = {
    node: `import { SynthexClient } from "@synthex/sdk";

const client = new SynthexClient({ apiKey: process.env.SYNTHEX_KEY });
const execution = await client.pipelines.deploy({
  region: "in-mum-1",
  nodes: 4,
  autoScale: true
});
console.log("Deployed with 12ms latency:", execution.endpoint);`,
    python: `from synthex import SynthexClient

client = SynthexClient(api_key="sk_live_synthex_982")
execution = client.pipelines.deploy(
    region="in-mum-1",
    nodes=4,
    auto_scale=True
)
print(f"Deployed with 12ms latency: {execution.endpoint}")`,
    go: `package main

import (
  "context"
  "fmt"
  "github.com/synthex/sdk-go"
)

func main() {
  client := synthex.NewClient("sk_live_synthex_982")
  res, _ := client.Deploy(context.Background(), synthex.Config{Region: "in-mum-1", Nodes: 4})
  fmt.Println("Deployed endpoint:", res.Endpoint)
}`,
    curl: `curl -X POST https://api.synthex.cloud/v1/deploy \\
  -H "Authorization: Bearer sk_live_synthex_982" \\
  -H "Content-Type: application/json" \\
  -d '{"region": "in-mum-1", "nodes": 4, "autoScale": true}'`,
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[lang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#05070D] text-slate-100 min-h-screen font-sans">
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-blue-500" />
          <span className="font-extrabold text-white tracking-tight">SYNTHEX INFRA</span>
          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded ml-2">
            Dev Platform Demo
          </span>
        </div>
        <button className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold">
          Documentation
        </button>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-16 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/60 border border-cyan-800/60 px-3 py-1 rounded-full">
            Edge Compute & Developer APIs
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Deploy Edge Pipelines in <span className="text-blue-500">One Line of Code</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base">
            Global low-latency serverless compute with zero cold starts, native telemetry, and multi-language SDKs.
          </p>
        </div>

        {/* Code Snippet Box */}
        <div className="rounded-2xl bg-[#090E1A] border border-slate-800 overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-4 py-3 bg-[#060810] border-b border-slate-800">
            <div className="flex gap-1.5">
              {(["node", "python", "go", "curl"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`text-xs font-mono uppercase px-2.5 py-1 rounded ${
                    lang === l ? "bg-blue-600 text-white font-bold" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <pre className="p-6 text-xs sm:text-sm font-mono text-slate-200 overflow-x-auto leading-relaxed bg-[#070A12]">
            <code>{codeSnippets[lang]}</code>
          </pre>
        </div>
      </main>
    </div>
  );
};
