"use client";

import React, { useState } from "react";
import { Terminal, Cpu, GitFork, Sparkles, CheckCircle2 } from "lucide-react";

export const TechVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"next" | "n8n" | "ai">("next");

  const tabContents = {
    next: {
      filename: "app/api/pipeline/route.ts",
      code: `import { NextRequest, NextResponse } from "next/server";
import { runWorkflow } from "@/lib/n8n-client";
import { qualifyLeadWithAI } from "@/lib/ai-agent";

export async function POST(req: NextRequest) {
  const payload = await req.json();
  
  // 1. Instant AI Lead Qualification
  const analysis = await qualifyLeadWithAI(payload);
  
  // 2. Trigger n8n Automation & Sync
  const result = await runWorkflow("crm-sync-dispatch", {
    ...payload,
    score: analysis.intentScore,
    priority: analysis.tier
  });

  return NextResponse.json({ success: true, latency: "42ms" });
}`,
      stats: [
        { label: "Rendering", value: "Hybrid SSR / Edge" },
        { label: "Lighthouse", value: "99/100 Core Vitals" },
        { label: "Response", value: "< 50ms TTFB" },
      ],
    },
    n8n: {
      filename: "workflows/omnichannel_dispatch.json",
      code: `{
  "nodes": [
    { "name": "Webhook Inbound", "type": "n8n-nodes-base.webhook" },
    { "name": "AI Sentiment & Intent", "type": "@n8n/ai-transform" },
    { "name": "PostgreSQL Record Upsert", "type": "n8n-nodes-base.postgres" },
    { "name": "WhatsApp Cloud API Send", "type": "n8n-nodes-base.httpRequest" },
    { "name": "Telegram Ops Alert", "type": "n8n-nodes-base.telegram" }
  ],
  "connections": { "Webhook Inbound": { "main": [["AI Sentiment & Intent"]] } },
  "executionMode": "unlimited-self-hosted"
}`,
      stats: [
        { label: "Executions", value: "Unlimited / 0 Task Fees" },
        { label: "Uptime", value: "99.98% High Availability" },
        { label: "Sync Speed", value: "Sub-second Webhooks" },
      ],
    },
    ai: {
      filename: "agents/knowledge_orchestrator.py",
      code: `from langchain.chains import RetrievalQA
from langchain_community.vectorstores import PGVector
from langchain_anthropic import ChatAnthropic

def execute_reasoning_agent(query: str, tenant_id: str):
    # Vector embeddings with strict zero-hallucination bounds
    vector_store = PGVector(connection_string=DB_URL, collection=tenant_id)
    retriever = vector_store.as_retriever(search_kwargs={"k": 5})
    
    qa_chain = RetrievalQA.from_chain_type(
        llm=ChatAnthropic(model="claude-3-5-sonnet", temperature=0.1),
        retriever=retriever,
        return_source_documents=True
    )
    return qa_chain.invoke({"query": query})`,
      stats: [
        { label: "Accuracy", value: "Zero Hallucination Bounds" },
        { label: "Data Privacy", value: "100% Private Cloud" },
        { label: "Model Agnostic", value: "Claude / OpenAI / Llama" },
      ],
    },
  };

  const current = tabContents[activeTab];

  return (
    <div className="relative rounded-2xl bg-[#090D18] border border-slate-800/90 shadow-2xl overflow-hidden backdrop-blur-xl">
      {/* Visualizer Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#06080F] border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
          </div>
          <span className="text-xs font-mono text-slate-400 ml-2 hidden sm:inline">
            {current.filename}
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => setActiveTab("next")}
            className={`flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md transition-all ${
              activeTab === "next"
                ? "bg-blue-600 text-white font-semibold shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Next.js</span>
          </button>
          <button
            onClick={() => setActiveTab("n8n")}
            className={`flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md transition-all ${
              activeTab === "n8n"
                ? "bg-cyan-600 text-white font-semibold shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <GitFork className="w-3.5 h-3.5" />
            <span>n8n Engine</span>
          </button>
          <button
            onClick={() => setActiveTab("ai")}
            className={`flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md transition-all ${
              activeTab === "ai"
                ? "bg-indigo-600 text-white font-semibold shadow-sm"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Agent</span>
          </button>
        </div>
      </div>

      {/* Code Viewer Body */}
      <div className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed bg-[#080C16]">
        <pre className="text-slate-300">
          <code>{current.code}</code>
        </pre>
      </div>

      {/* Live Metric Pills */}
      <div className="grid grid-cols-3 border-t border-slate-800/80 bg-[#060810]/90 divide-x divide-slate-800/80">
        {current.stats.map((stat, i) => (
          <div key={i} className="p-3 text-center sm:text-left sm:px-4">
            <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-mono">
              {stat.label}
            </span>
            <span className="text-xs sm:text-sm font-bold text-slate-200 flex items-center gap-1 mt-0.5 justify-center sm:justify-start">
              <CheckCircle2 className="w-3 h-3 text-emerald-400 hidden sm:inline" />
              <span>{stat.value}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
