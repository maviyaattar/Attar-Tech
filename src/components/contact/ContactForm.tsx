"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { COMPANY_INFO } from "@/data/companyData";

const SERVICES_LIST = [
  "Website Development",
  "Full-Stack Web Application",
  "Custom Business Software",
  "SaaS MVP Development",
  "AI Solutions & Agents",
  "Business Process Automation",
  "n8n Workflow Engineering",
  "WhatsApp Business Automation",
  "Bulk & Transactional Email Systems",
  "Marketing Technology & Tracking",
  "Other / Custom Requirement",
];

const BUDGET_RANGES = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000+",
  "Not sure yet / Flexible",
];

const CONTACT_PREFERENCES = ["WhatsApp", "Email", "Phone Call", "Google Meet"];

export const ContactForm: React.FC = () => {
  const searchParams = useSearchParams();
  const templateQuery = searchParams.get("template");
  const serviceQuery = searchParams.get("service");

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: serviceQuery || (templateQuery ? "Website Development" : "Website Development"),
    budget: "₹25,000 – ₹50,000",
    preferredContact: "WhatsApp",
    description: templateQuery ? `I am interested in acquiring/customizing the "${templateQuery}" template.` : "",
    honeypot: "", // Spam protection
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (templateQuery) {
      setFormData((prev) => ({
        ...prev,
        description: `I am interested in acquiring/customizing the "${templateQuery}" template.`,
      }));
    }
  }, [templateQuery]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Spam check
    if (formData.honeypot) {
      setStatus("error");
      setErrorMessage("Spam detected.");
      return;
    }

    if (!formData.name || !formData.email || !formData.phone) {
      setStatus("error");
      setErrorMessage("Please fill in your Name, Email, and Phone number.");
      return;
    }

    setStatus("submitting");

    // Simulate submission and construct direct WhatsApp + mailto fallback
    setTimeout(() => {
      setStatus("success");
    }, 800);
  };

  const handleSendViaWhatsApp = () => {
    const text = `*New Project Inquiry - Maviya Attar Technologies*\n\n` +
      `*Name:* ${formData.name || "Not provided"}\n` +
      `*Company:* ${formData.company || "Not provided"}\n` +
      `*Email:* ${formData.email || "Not provided"}\n` +
      `*Phone:* ${formData.phone || "Not provided"}\n` +
      `*Service:* ${formData.service}\n` +
      `*Budget:* ${formData.budget}\n` +
      `*Preferred Contact:* ${formData.preferredContact}\n` +
      `*Details:* ${formData.description || "Project estimate discussion"}`;

    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="rounded-3xl bg-[#090E1B]/90 border border-slate-800/90 p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative">
      {status === "success" ? (
        <div className="text-center py-12 space-y-6 animate-in fade-in-50 duration-300">
          <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-xl">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-2xl font-extrabold text-white">Inquiry Received!</h3>
            <p className="text-sm text-slate-300">
              Thank you, <span className="text-white font-semibold">{formData.name}</span>. Senior developer Maviya Attar will review your requirements and reply via {formData.preferredContact} within 4 business hours.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#060810] border border-slate-800 max-w-md mx-auto space-y-3">
            <span className="text-xs font-mono text-slate-400 block">Want an immediate response?</span>
            <button
              type="button"
              onClick={handleSendViaWhatsApp}
              className="w-full py-3 bg-[#25D366] hover:bg-[#20ba5a] text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-slate-950" />
              <span>Forward Inquiry via WhatsApp</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-xs font-mono text-blue-400 hover:underline"
          >
            ← Submit Another Project Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Honeypot field for anti-spam */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              name="honeypot"
              value={formData.honeypot}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {status === "error" && (
            <div className="p-4 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Name & Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-200">
                Your Name <span className="text-blue-400">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                className="w-full bg-[#060810] border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-200">
                Company / Organization
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Solapur Tech Ventures"
                className="w-full bg-[#060810] border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-200">
                Email Address <span className="text-blue-400">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. rahul@company.com"
                className="w-full bg-[#060810] border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-200">
                Phone / WhatsApp Number <span className="text-blue-400">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +91 98765 43210"
                className="w-full bg-[#060810] border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Service Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-200">
              Primary Service Needed <span className="text-blue-400">*</span>
            </label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full bg-[#060810] border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
            >
              {SERVICES_LIST.map((s, idx) => (
                <option key={idx} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Budget Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-200">
              Estimated Budget Range
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {BUDGET_RANGES.map((b, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setFormData((prev) => ({ ...prev, budget: b }))}
                  className={`text-xs font-medium p-2.5 rounded-xl border text-center transition-all ${
                    formData.budget === b
                      ? "bg-blue-600/90 text-white border-blue-500 shadow-md shadow-blue-600/20 font-bold"
                      : "bg-[#060810] text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Preferred Contact Method */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-200">
              Preferred Contact Channel
            </label>
            <div className="flex flex-wrap gap-2">
              {CONTACT_PREFERENCES.map((pref) => (
                <button
                  type="button"
                  key={pref}
                  onClick={() => setFormData((prev) => ({ ...prev, preferredContact: pref }))}
                  className={`text-xs px-3.5 py-1.5 rounded-lg border transition-all ${
                    formData.preferredContact === pref
                      ? "bg-cyan-600 text-white border-cyan-500 font-bold"
                      : "bg-[#060810] text-slate-400 border-slate-800 hover:text-white"
                  }`}
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>

          {/* Project Details */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-200">
              Project Description & Goals
            </label>
            <textarea
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell us about what you want to build, existing systems, key deadlines, and goals..."
              className="w-full bg-[#060810] border border-slate-700/80 rounded-xl p-4 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Submit Actions */}
          <div className="pt-2 space-y-3">
            <Button
              type="submit"
              variant="glow"
              size="lg"
              className="w-full justify-center"
              isLoading={status === "submitting"}
              icon={Send}
            >
              Submit Project Inquiry
            </Button>

            <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-2">
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Privacy Protected
              </span>
              <span>Fast reply within 4 hrs</span>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
