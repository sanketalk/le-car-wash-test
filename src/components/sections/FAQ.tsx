"use client";

import React, { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "How long does detailing take?",
      answer: "Depending on the vehicle size and requested service: a standard showroom wash takes 45-90 minutes. A single-stage machine polishing takes 4-6 hours. A full premium multi-stage paint correction and ceramic coating package typically takes 24 to 48 hours to allow for meticulous chemical decontamination, compounding, and multi-layer quartz curing.",
    },
    {
      question: "How long does ceramic coating last?",
      answer: "We offer professional-grade quartz coatings from Gtechniq and KochChemie with durations ranging from 2 years to 5 years. Curing is completed under infrared lamps in our Salt Lake studio. Lifespan is highly dependent on maintenance washes and avoiding automatic scratch-prone wash tunnels.",
    },
    {
      question: "Do I need paint correction?",
      answer: "If your vehicle's paint has swirly lines, spiderweb scratches, water spots, or looks dull under sunlight, it will benefit greatly from paint correction. Machine polishing removes micro-defects in the clear coat, restoring showroom depth before applying wax or ceramic sealants.",
    },
    {
      question: "How often should I detail my vehicle?",
      answer: "For optimal paint preservation and interior health, we recommend a thorough deep detailing twice a year. Regular showroom washing should be done weekly or bi-weekly. Hard water spots or bird droppings should be neutralized immediately to prevent clear coat etching.",
    },
    {
      question: "What products do you use?",
      answer: "We believe in quality without compromise. We exclusively use premium imported products: KochChemie and Gtechniq (ceramic sealants), Meguiar's (correction compounds), and Sonax (dashboard and wheel dressings). All products are pH-balanced and clear coat safe.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white dark:bg-black transition-colors duration-300 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/5 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-500 text-2xs font-extrabold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Faq Desk</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Got questions about paint protection or detailing processes? We've got answers.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-3xl border border-slate-200 dark:border-white/10 overflow-hidden transition-all duration-300 bg-slate-50 dark:bg-white/5"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white pr-4">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-full border transition-all ${
                    isOpen 
                      ? "bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950 rotate-180" 
                      : "border-slate-300 dark:border-white/10 text-slate-500 dark:text-slate-400"
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[300px] border-t border-slate-200/50 dark:border-white/5" : "max-h-0"
                  }`}
                >
                  <p className="p-6 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
