"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpenDefault?: boolean;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  question,
  answer,
  isOpenDefault = false,
}) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);

  return (
    <div className="border border-slate-800/80 rounded-xl bg-[#090D17]/80 overflow-hidden transition-colors duration-200 hover:border-slate-700/80">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left text-base font-semibold text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        aria-expanded={isOpen}
      >
        <span className="pr-4 leading-snug">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-blue-400 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-cyan-400" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="px-5 pb-5 text-sm text-slate-300 leading-relaxed border-t border-slate-800/40 pt-4 bg-[#070A12]/50 animate-in fade-in-50 duration-200">
          {answer}
        </div>
      )}
    </div>
  );
};

interface AccordionProps {
  items: { question: string; answer: string }[];
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({ items, className = "" }) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, idx) => (
        <AccordionItem
          key={idx}
          question={item.question}
          answer={item.answer}
          isOpenDefault={idx === 0}
        />
      ))}
    </div>
  );
};
