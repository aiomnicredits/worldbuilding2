"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ArrowRight,
  Calendar,
  UserCheck,
  Layers,
  ShieldCheck,
  Rocket,
  Compass,
} from "lucide-react";
import { PROCESS_FEATURES, PROCESS_PHASES } from "@/data/siteData";

interface ProcessTimelineProps {
  onStartProject: (preset?: { service?: string; prompt?: string }) => void;
}

const PHASE_ICONS = [Compass, Layers, ShieldCheck, Rocket];

export function ProcessTimeline({ onStartProject }: ProcessTimelineProps) {
  const [selectedId, setSelectedId] = useState(PROCESS_PHASES[0].id);
  const activeIdx = PROCESS_PHASES.findIndex((p) => p.id === selectedId);
  const activePhase = PROCESS_PHASES[activeIdx];
  const ActiveIcon = PHASE_ICONS[activeIdx] || Compass;

  return (
    <section
      id="process"
      className="relative bg-[#F8F7F4] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5B57] mb-5">
            <span className="w-6 h-[1px] bg-[#0D0D0D]/40" />
            Delivery Process
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.03em] leading-[1.1] text-[#0D0D0D]">
            Tailored to your business. Total engineering flexibility.
          </h2>

          <p className="mt-5 text-base text-[#5C5B57] leading-relaxed">
            No black-box agencies or surprise delays. Track every sprint,
            deliverable, and milestone in real time from concept to cloud launch.
          </p>

          <ul className="mt-8 space-y-4">
            {PROCESS_FEATURES.map((feat, idx) => (
              <motion.li
                key={feat}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex items-center gap-3.5"
              >
                <span className="shrink-0 w-7 h-7 rounded-full bg-[#0D0D0D] text-white flex items-center justify-center">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </span>
                <span className="text-[15px] sm:text-base font-medium text-[#111111]">
                  {feat}
                </span>
              </motion.li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() =>
              onStartProject({
                service: "Custom Software & SaaS",
                prompt: `I'd like a project roadmap starting with ${activePhase.label}.`,
              })
            }
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#0D0D0D] text-white px-6 py-3.5 text-sm font-semibold hover:bg-[#232323] transition-colors cursor-pointer"
          >
            Request Your Roadmap
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Right Column: Interactive Live Project Timeline Mockup Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="relative rounded-3xl bg-white border border-[#E5E2DC] p-5 sm:p-8 shadow-[0_28px_70px_rgba(13,13,13,0.08)]">
            {/* Mockup Window Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#EFECE6]">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5E2DC]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5E2DC]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5E2DC]" />
                <span className="ml-2 text-xs font-semibold text-[#5C5B57] tracking-tight">
                  worldbuilding.in · Live Sprint Tracker
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                On Schedule
              </span>
            </div>

            {/* Interactive Phase Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Project delivery phases"
              className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#F8F7F4] p-1.5 rounded-2xl border border-[#ECE9E2]"
            >
              {PROCESS_PHASES.map((phase) => {
                const isActive = phase.id === selectedId;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(phase.id)}
                    className={`relative px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                      isActive ? "text-white" : "text-[#5C5B57] hover:text-[#111111]"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activePhasePill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#0D0D0D] shadow-sm"
                      />
                    )}
                    <div className="relative z-10 flex items-center justify-between gap-1">
                      <span
                        className={`text-[10px] font-bold tabular-nums ${
                          isActive ? "text-white/60" : "text-[#8A8882]"
                        }`}
                      >
                        {phase.step}
                      </span>
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                          backgroundColor: isActive ? "#34D399" : phase.statusColor,
                        }}
                      />
                    </div>
                    <div className="relative z-10 mt-0.5 text-xs sm:text-[13px] font-semibold truncate">
                      {phase.shortLabel}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Animated Progress Bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs font-medium text-[#5C5B57] mb-2">
                <span>Delivery Completion</span>
                <span className="font-bold text-[#0D0D0D] tabular-nums">
                  {activePhase.progress}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#F2F0EB] overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: `${activePhase.progress}%` }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-[#0D0D0D]"
                />
              </div>
            </div>

            {/* Active Phase Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="mt-6 rounded-2xl bg-[#F8F7F4] border border-[#ECE9E2] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-[#0D0D0D] text-white flex items-center justify-center shrink-0">
                      <ActiveIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#0D0D0D] tracking-tight">
                        {activePhase.step}. {activePhase.label}
                      </h3>
                      <div className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-[#5C5B57]">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {activePhase.duration}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <UserCheck className="w-3.5 h-3.5" />
                          {activePhase.owner}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${activePhase.badgeBg} ${activePhase.badgeText}`}
                  >
                    {activePhase.status}
                  </span>
                </div>

                <p className="mt-4 text-sm text-[#4A4945] leading-relaxed">
                  {activePhase.summary}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#76746E]">
                    Key Deliverables
                  </div>
                  {activePhase.deliverables.map((del) => (
                    <div
                      key={del}
                      className="flex items-center gap-3 rounded-xl bg-white border border-[#E5E2DC] px-4 py-3 text-sm font-medium text-[#111111]"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: activePhase.statusColor }}
                      />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Footer Mini Flow Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5B57] pt-1">
              <span>Click any phase above to preview sprint output</span>
              <div className="flex items-center gap-2">
                {PROCESS_PHASES.map((p, i) => (
                  <React.Fragment key={p.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      className={`font-semibold cursor-pointer transition-colors ${
                        p.id === selectedId
                          ? "text-[#0D0D0D] underline underline-offset-4"
                          : "hover:text-[#0D0D0D]"
                      }`}
                    >
                      {p.shortLabel}
                    </button>
                    {i < PROCESS_PHASES.length - 1 && (
                      <span className="text-[#C5C1B8]">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
