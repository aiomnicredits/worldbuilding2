"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/siteData";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      id="testimonials"
      className="relative bg-white py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Large Bold Rating 4.8 / 5 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 flex flex-col justify-between lg:h-full lg:py-4"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5B57] mb-4">
                Client Reviews
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-6xl sm:text-7xl font-bold tracking-[-0.045em] text-[#0D0D0D] tabular-nums leading-none">
                  4.8
                </span>
                <span className="text-2xl font-semibold text-[#76746E]">/ 5</span>
              </div>
              <div className="mt-4 flex items-center gap-1" aria-label="4.8 out of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star
                    key={s}
                    className="w-5 h-5 fill-[#0D0D0D] text-[#0D0D0D]"
                  />
                ))}
              </div>
              <p className="mt-4 text-sm text-[#5C5B57] leading-relaxed max-w-[240px]">
                Average verified rating across 50+ startups, D2C brands, and
                enterprise IT launches shipped with World Building.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#ECE9E2] grid grid-cols-2 gap-4">
              <div>
                <div className="text-xl font-bold text-[#0D0D0D]">94%</div>
                <div className="text-xs text-[#5C5B57]">Repeat clients</div>
              </div>
              <div>
                <div className="text-xl font-bold text-[#0D0D0D]">24h</div>
                <div className="text-xs text-[#5C5B57]">Avg. response</div>
              </div>
            </div>
          </motion.div>

          {/* Center: Vertical Rounded Showcase Photo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="relative rounded-3xl overflow-hidden bg-[#F2F0EB] aspect-[3/4] max-h-[520px] w-full shadow-[0_24px_60px_rgba(13,13,13,0.1)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/testimonial-meeting.jpg"
                alt="Client leadership celebrating a successful product launch with World Building"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/60 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl glass-light border border-white/60 px-4 py-3 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#0D0D0D]">
                    {current.company}
                  </div>
                  <div className="text-[11px] text-[#5C5B57]">
                    {current.project}
                  </div>
                </div>
                <span className="rounded-full bg-[#0D0D0D] text-white px-2.5 py-1 text-[10px] font-semibold">
                  Delivered
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Heading, Animated Quote Block & Circular Controls */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between lg:pl-4"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.1] text-[#0D0D0D]">
                What our happy clients are saying
              </h2>

              <div className="mt-8 relative min-h-[210px] sm:min-h-[195px]">
                <Quote
                  aria-hidden
                  className="w-10 h-10 text-[#E5E2DC] mb-4 -ml-1"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <blockquote className="text-lg sm:text-[20px] font-medium leading-[1.52] text-[#1D1C1A] tracking-[-0.01em]">
                      &ldquo;{current.quote}&rdquo;
                    </blockquote>

                    <div className="mt-7 flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-[#0D0D0D] text-white flex items-center justify-center text-sm font-bold shrink-0">
                        {current.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <div className="text-[15px] font-bold text-[#0D0D0D]">
                          {current.name}
                        </div>
                        <div className="text-xs sm:text-sm text-[#5C5B57]">
                          {current.role}, {current.company}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Prev / Next Controls */}
            <div className="mt-8 pt-6 border-t border-[#ECE9E2] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="w-11 h-11 rounded-full border border-[#DDD9D0] bg-white hover:bg-[#0D0D0D] hover:text-white hover:border-[#0D0D0D] text-[#0D0D0D] flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="w-11 h-11 rounded-full border border-[#DDD9D0] bg-white hover:bg-[#0D0D0D] hover:text-white hover:border-[#0D0D0D] text-[#0D0D0D] flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  {TESTIMONIALS.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Read testimonial from ${t.name}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        i === index ? "w-6 bg-[#0D0D0D]" : "w-1.5 bg-[#D5D1C8]"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#5C5B57] tabular-nums">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(TESTIMONIALS.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
