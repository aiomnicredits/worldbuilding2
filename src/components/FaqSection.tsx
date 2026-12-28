"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";
import { FAQS } from "@/data/siteData";

interface FaqSectionProps {
  onStartProject: (preset?: { service?: string; prompt?: string }) => void;
}

export function FaqSection({ onStartProject }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="relative bg-white py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:sticky lg:top-28"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5B57] mb-4">
            <span className="w-6 h-[1px] bg-[#0D0D0D]/40" />
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0D0D0D]">
            Your Questions Answered
          </h2>
          <p className="mt-4 text-base text-[#5C5B57] leading-relaxed max-w-md">
            Everything you need to know about working with World Building — from
            scoping and timelines to ongoing support after launch.
          </p>

          <div className="mt-8 rounded-3xl bg-[#F8F7F4] border border-[#ECE9E2] p-6 max-w-md">
            <div className="text-sm font-bold text-[#0D0D0D]">
              Have a custom requirement?
            </div>
            <p className="mt-1.5 text-sm text-[#5C5B57] leading-relaxed">
              Speak directly with our technical lead for an honest feasibility
              review and timeline estimate.
            </p>
            <button
              type="button"
              onClick={() =>
                onStartProject({
                  service: "Custom Software & SaaS",
                  prompt: "I have a specific question about my software project.",
                })
              }
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D0D0D] hover:gap-2.5 transition-all cursor-pointer"
            >
              Ask our engineers
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Right Column: Expandable Rounded Accordion Cards */}
        <div className="lg:col-span-7 space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`rounded-2xl border transition-colors duration-250 overflow-hidden ${
                  isOpen
                    ? "bg-[#F8F7F4] border-[#0D0D0D]/20"
                    : "bg-white border-[#E5E2DC] hover:border-[#0D0D0D]/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-base sm:text-[17px] font-semibold text-[#0D0D0D] leading-snug">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                      isOpen
                        ? "bg-[#0D0D0D] text-white"
                        : "bg-[#F2F0EB] text-[#0D0D0D]"
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0 text-sm sm:text-[15px] text-[#4F4E4A] leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
