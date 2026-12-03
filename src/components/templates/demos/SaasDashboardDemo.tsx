"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Key,
  Bell,
  Search,
  CheckCircle,
  Copy,
  Plus,
  RefreshCw,
  TrendingUp,
  Server,
  Cpu,
} from "lucide-react";

export const SaasDashboardDemo: React.FC = () => {
  const [apiKey, setApiKey] = useState("pk_live_982a7f01c893d56b02");
  const [isCopied, setIsCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const telemetryData = [
    { endpoint: "/v1/inference/generate", status: "200 OK", latency: "38ms", rpm: "1,240 req/min" },
    { endpoint: "/v1/webhooks/inbound", status: "200 OK", latency: "14ms", rpm: "890 req/min" },
    { endpoint: "/v1/auth/session-refresh", status: "200 OK", latency: "22ms", rpm: "430 req/min" },
    { endpoint: "/v1/billing/usage-sync", status: "200 OK", latency: "51ms", rpm: "120 req/min" },
  ];

  const handleGenerateKey = () => {
    const randomHex = Math.random().toString(36).substring(2, 12) + Math.random().toString(36).substring(2, 10);
    setApiKey(`pk_live_${randomHex}`);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="bg-[#080C16] text-slate-200 min-h-screen font-sans flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-[#06080F] px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-lg bg-blue-600 text-white">
            <LayoutDashboard className="w-4 h-4" />
          </div>
          <span className="font-bold text-white text-sm">CloudPulse Console</span>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
            All Systems Operational
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="relative hidden sm:block">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search logs or APIs..."
              className="bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500 w-48"
            />
          </div>
          <button className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
            <Bell className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Dashboard Layout */}
      <div className="flex-1 flex">
        {/* Mini Sidebar */}
        <aside className="w-52 border-r border-slate-800/80 bg-[#07090F] p-4 hidden md:flex flex-col justify-between">
          <div className="space-y-1">
            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold ${
                activeTab === "overview" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" /> Overview
            </button>
            <button
              onClick={() => setActiveTab("telemetry")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold ${
                activeTab === "telemetry" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              <Server className="w-3.5 h-3.5" /> Live Telemetry
            </button>
            <button
              onClick={() => setActiveTab("apikeys")}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold ${
                activeTab === "apikeys" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              <Key className="w-3.5 h-3.5" /> API Keys
            </button>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] space-y-1">
            <span className="text-slate-400">Monthly Usage</span>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-1">
              <div className="bg-blue-500 h-1.5 rounded-full w-2/3" />
            </div>
            <div className="flex justify-between text-slate-400 text-[10px] pt-1">
              <span>670k / 1M</span>
              <span>67%</span>
            </div>
          </div>
        </aside>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[#0B101E] border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase">API Invocations</span>
              <div className="text-2xl font-bold text-white mt-1">1,482,900</div>
              <span className="text-[10px] text-emerald-400 font-mono mt-1 block">↑ 14.2% vs last week</span>
            </div>
            <div className="p-4 rounded-xl bg-[#0B101E] border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase">Avg Response Time</span>
              <div className="text-2xl font-bold text-cyan-400 font-mono mt-1">28.4 ms</div>
              <span className="text-[10px] text-emerald-400 font-mono mt-1 block">Global Edge Mesh</span>
            </div>
            <div className="p-4 rounded-xl bg-[#0B101E] border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase">Success Rate</span>
              <div className="text-2xl font-bold text-emerald-400 font-mono mt-1">99.992%</div>
              <span className="text-[10px] text-slate-400 font-mono mt-1 block">0 Unhandled Exceptions</span>
            </div>
            <div className="p-4 rounded-xl bg-[#0B101E] border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase">Active Nodes</span>
              <div className="text-2xl font-bold text-white font-mono mt-1">18 / 18</div>
              <span className="text-[10px] text-blue-400 font-mono mt-1 block">Self-Healing Enabled</span>
            </div>
          </div>

          {/* Interactive API Key Generator */}
          <div className="p-6 rounded-2xl bg-[#0B101E] border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Key className="w-4 h-4 text-blue-400" />
                  Live API Credentials Manager
                </h3>
                <p className="text-xs text-slate-400">
                  Use this bearer key to authenticate your server-side requests.
                </p>
              </div>
              <button
                onClick={handleGenerateKey}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 w-fit"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Roll New Key
              </button>
            </div>

            <div className="flex items-center gap-2 bg-[#060810] border border-slate-800 rounded-xl p-3">
              <code className="text-xs font-mono text-blue-400 flex-1 break-all">
                {apiKey}
              </code>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1"
              >
                {isCopied ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{isCopied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          {/* Telemetry Stream Table */}
          <div className="p-6 rounded-2xl bg-[#0B101E] border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              Real-Time Route Telemetry
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="pb-3 font-semibold">Endpoint</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 font-semibold">Latency</th>
                    <th className="pb-3 font-semibold">Traffic</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {telemetryData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/40">
                      <td className="py-3 text-slate-200">{row.endpoint}</td>
                      <td className="py-3 text-emerald-400 font-semibold">{row.status}</td>
                      <td className="py-3 text-cyan-400">{row.latency}</td>
                      <td className="py-3 text-slate-400">{row.rpm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
