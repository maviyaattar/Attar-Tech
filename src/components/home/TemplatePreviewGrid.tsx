"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Eye, Sparkles, ExternalLink } from "lucide-react";
import { TEMPLATES_DATA } from "@/data/templatesData";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const TemplatePreviewGrid: React.FC = () => {
  const featuredTemplates = TEMPLATES_DATA.slice(0, 6);

  return (
    <section className="py-24 bg-[#07090E] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="purple" size="md">
              Template Marketplace
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Pre-Engineered Website Templates
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              Explore production-grade templates built with modern Next.js, responsive layouts, and interactive demos ready for rapid customization.
            </p>
          </div>

          <Button href="/templates" variant="secondary" icon={ArrowRight}>
            Explore All 10 Templates
          </Button>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredTemplates.map((template) => (
            <div
              key={template.id}
              className="group rounded-2xl bg-[#090D18] border border-slate-800/90 overflow-hidden hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail Container */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-950">
                  <Image
                    src={template.previewImage}
                    alt={template.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090D18] via-transparent to-black/30" />

                  {/* Badge */}
                  {template.badge && (
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-blue-600/90 text-white px-2.5 py-1 rounded-full shadow-md backdrop-blur-md">
                        {template.badge}
                      </span>
                    </div>
                  )}

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-mono uppercase bg-slate-900/80 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700/60 backdrop-blur-md">
                      {template.categoryLabel}
                    </span>
                  </div>

                  {/* Hover Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/60 backdrop-blur-xs transition-opacity duration-300 gap-2 p-4">
                    <Link
                      href={`/templates/${template.slug}/preview`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg transition-all"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Live Preview</span>
                    </Link>
                    <Link
                      href={`/templates/${template.slug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold shadow-lg transition-all"
                    >
                      <span>Details</span>
                    </Link>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-blue-400 transition-colors line-clamp-1">
                      {template.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {template.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {template.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-mono text-slate-400 bg-slate-900/90 border border-slate-800 px-2 py-0.5 rounded"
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
      </div>
    </section>
  );
};
