"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Eye, Sparkles, ArrowRight, LayoutGrid } from "lucide-react";
import { TEMPLATES_DATA } from "@/data/templatesData";
import { TemplateItem } from "@/types";

interface TemplateFilterGridProps {
  initialCategory?: string;
  categoryTitle?: string;
  categoryDescription?: string;
}

export const TemplateFilterGrid: React.FC<TemplateFilterGridProps> = ({
  initialCategory = "all",
  categoryTitle,
  categoryDescription,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "All Templates" },
    { id: "saas", label: "SaaS & Apps" },
    { id: "ai", label: "AI & GenAI" },
    { id: "startup", label: "Startups" },
    { id: "agency", label: "Agencies" },
    { id: "business", label: "Business & Corporate" },
    { id: "ecommerce", label: "E-Commerce" },
    { id: "restaurant", label: "Restaurants" },
    { id: "portfolio", label: "Portfolios" },
    { id: "technology", label: "Developer Platforms" },
  ];

  const filteredTemplates = useMemo(() => {
    return TEMPLATES_DATA.filter((item) => {
      const matchesCat =
        selectedCategory === "all" ||
        item.category === selectedCategory ||
        (selectedCategory === "landing-pages" && item.category !== "ecommerce" && item.category !== "restaurant");

      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-10">
      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-[#090D1A] border border-slate-800">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by keyword, tech stack, or feature..."
            className="w-full bg-[#060810] border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Count */}
        <span className="text-xs font-mono text-slate-400">
          Showing <span className="text-blue-400 font-bold">{filteredTemplates.length}</span> templates
        </span>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`text-xs font-semibold px-4 py-2 rounded-xl transition-all duration-200 ${
              selectedCategory === cat.id
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/30 font-bold"
                : "bg-[#090D18] text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="text-center py-16 bg-[#080C16] border border-slate-800 rounded-3xl space-y-3">
          <LayoutGrid className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-white">No templates found</h3>
          <p className="text-xs text-slate-400">Try adjusting your search terms or category filter.</p>
          <button
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="text-xs font-bold text-blue-400 underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="group rounded-2xl bg-[#090D18] border border-slate-800/90 overflow-hidden hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image */}
                <div className="relative h-56 w-full bg-slate-950 overflow-hidden">
                  <Image
                    src={template.previewImage}
                    alt={template.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090D18] via-transparent to-black/40" />

                  {/* Badge */}
                  {template.badge && (
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-blue-600 text-white px-2.5 py-1 rounded-full shadow-md backdrop-blur-md">
                        {template.badge}
                      </span>
                    </div>
                  )}

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-mono uppercase bg-slate-900/90 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700 backdrop-blur-md">
                      {template.categoryLabel}
                    </span>
                  </div>

                  {/* Hover Buttons */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/60 backdrop-blur-xs transition-opacity duration-300 gap-2 p-4">
                    <Link
                      href={`/templates/${template.slug}/preview`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg transition-all"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Live Preview</span>
                    </Link>
                    <Link
                      href={`/templates/${template.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold shadow-lg transition-all"
                    >
                      <span>Specifications</span>
                    </Link>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                      {template.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {template.description}
                    </p>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {template.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-mono text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer CTAs */}
              <div className="p-6 pt-0 border-t border-slate-800/60 flex items-center justify-between mt-4">
                <Link
                  href={`/templates/${template.slug}/preview`}
                  className="text-xs font-mono font-bold text-blue-400 hover:text-cyan-300 flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" /> Live Preview
                </Link>

                <Link
                  href={`/contact?template=${encodeURIComponent(template.title)}`}
                  className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  Request Template
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
