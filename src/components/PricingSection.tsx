"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { PRICING_TIERS } from "@/data/siteData";

interface PricingSectionProps {
  onSelectPlan: (preset: { service?: string; prompt?: string }) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");

  return (
    <section
      id="pricing"
      className="relative bg-[#F8F7F4] py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5B57] mb-4">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0D0D0D]">
            Simple pricing for every kind of business.
          </h2>
          <p className="mt-4 text-base text-[#5C5B57] max-w-xl mx-auto">
            Clear milestones, zero hidden retainers, and full source-code
            ownership from day one.
          </p>

          {/* Currency Toggle */}
          <div className="mt-7 inline-flex items-center rounded-full bg-white border border-[#E5E2DC] p-1 shadow-sm">
            {(["INR", "USD"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`relative px-5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  currency === code ? "text-white" : "text-[#5C5B57]"
                }`}
              >
                {currency === code && (
                  <motion.span
                    layoutId="currencyToggle"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0D0D0D]"
                  />
                )}
                <span className="relative z-10">
                  {code === "INR" ? "₹ INR" : "$ USD"}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* 3 Tier Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            const isDark = Boolean(tier.featured);
            const price = currency === "INR" ? tier.priceInr : tier.priceUsd;
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className={`relative rounded-3xl p-8 sm:p-9 flex flex-col justify-between transition-shadow duration-300 ${
                  isDark
                    ? "bg-[#0D0D0D] text-white border border-white/10 shadow-[0_32px_80px_rgba(13,13,13,0.28)] lg:-my-3 lg:py-11"
                    : "bg-white text-[#0D0D0D] border border-[#E5E2DC] shadow-[0_14px_40px_rgba(13,13,13,0.05)] hover:shadow-[0_24px_60px_rgba(13,13,13,0.09)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`text-xl font-bold tracking-tight ${
                        isDark ? "text-white" : "text-[#0D0D0D]"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white text-[#0D0D0D] px-3 py-1 text-[11px] font-bold">
                        <Sparkles className="w-3 h-3" />
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isDark ? "text-white/70" : "text-[#5C5B57]"
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  {/* Price Block */}
                  <div
                    className={`mt-7 pb-7 border-b ${
                      isDark ? "border-white/12" : "border-[#ECE9E2]"
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-[44px] font-bold tracking-[-0.04em] tabular-nums">
                        {price}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isDark ? "text-white/55" : "text-[#76746E]"
                        }`}
                      >
                        / {tier.cadence}
                      </span>
                    </div>
                    <div
                      className={`mt-2 text-xs font-medium ${
                        isDark ? "text-emerald-400" : "text-[#5C5B57]"
                      }`}
                    >
                      Est. Delivery: {tier.timeline}
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="mt-7 space-y-3.5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                            isDark
                              ? "bg-white/14 text-white"
                              : "bg-[#F2F0EB] text-[#0D0D0D]"
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[2.7]" />
                        </span>
                        <span
                          className={`text-sm leading-snug ${
                            isDark ? "text-white/85" : "text-[#2A2926]"
                          }`}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button
                  type="button"
                  onClick={() =>
                    onSelectPlan({
                      service: tier.name,
                      prompt: `Interested in the ${tier.name} package (${price}, ${tier.timeline}).`,
                    })
                  }
                  className={`mt-9 w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all cursor-pointer active:scale-[0.98] ${
                    isDark
                      ? "bg-white text-[#0D0D0D] hover:bg-[#F2F0EB]"
                      : "bg-[#0D0D0D] text-white hover:bg-[#232323]"
                  }`}
                >
                  {tier.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
