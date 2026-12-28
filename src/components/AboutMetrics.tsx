"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { METRICS, type MetricItem } from "@/data/siteData";

function AnimatedCounter({ item }: { item: MetricItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(eased * item.value);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, item.value]);

  const formatted = item.decimals
    ? display.toFixed(item.decimals)
    : Math.round(display).toString();

  return (
    <div
      ref={ref}
      className="group flex items-end justify-between border-b border-[#E5E2DC] pb-5 last:border-b-0 last:pb-0"
    >
      <div>
        <div className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.04em] text-[#0D0D0D] tabular-nums leading-none">
          {formatted}
          <span className="text-[#0D0D0D]/80">{item.suffix}</span>
        </div>
        <div className="mt-2 text-base font-semibold text-[#111111]">
          {item.label}
        </div>
        <div className="text-xs sm:text-sm text-[#5C5B57] mt-0.5">
          {item.sublabel}
        </div>
      </div>
      <div className="hidden sm:flex w-9 h-9 rounded-full border border-[#E5E2DC] bg-white items-center justify-center text-[#5C5B57] group-hover:bg-[#0D0D0D] group-hover:text-white group-hover:border-[#0D0D0D] transition-all duration-300">
        <ArrowUpRight className="w-4 h-4" />
      </div>
    </div>
  );
}

export function AboutMetrics() {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      id="about"
      className="relative bg-[#F8F7F4] py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow + Statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5B57] mb-5">
            <span className="w-6 h-[1px] bg-[#0D0D0D]/40" />
            About World Building
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-[-0.03em] leading-[1.13] text-[#0D0D0D]">
            World Building engineers scalable websites, mobile apps, and digital
            systems that make every business smarter, faster, and truly{" "}
            <span className="text-[#5C5B57]">unforgettable.</span>
          </h2>
        </motion.div>

        {/* 65 / 35 Split Layout */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left 65% (8 cols) */}
          <motion.div
            ref={imageWrapRef}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 relative rounded-3xl overflow-hidden bg-[#E9E6DF] min-h-[340px] sm:min-h-[460px] lg:min-h-[540px] shadow-[0_24px_60px_rgba(13,13,13,0.08)] group"
          >
            <motion.div
              style={{ y: imgY }}
              className="absolute inset-0 -top-[6%] -bottom-[6%] will-change-transform"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/orbit-studio.jpg"
                alt="World Building software engineering team collaborating in modern office"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </motion.div>

            {/* Subtle warm dark bottom gradient */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/70 via-[#0D0D0D]/10 to-transparent"
            />

            {/* Bottom Floating Studio Card */}
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="glass-dark rounded-2xl border border-white/15 px-5 py-4 text-white max-w-md">
                <div className="flex items-center gap-2 text-xs font-medium text-white/75 mb-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Engineering Floor · India &amp; Global Remote
                </div>
                <p className="text-sm sm:text-[15px] leading-snug text-white/95">
                  Product designers, architects, and full-stack engineers working
                  under one roof in agile weekly sprints.
                </p>
              </div>

              <div className="inline-flex items-center gap-3 self-start sm:self-end rounded-full bg-white/92 backdrop-blur-md px-4 py-2.5 text-xs font-semibold text-[#0D0D0D] shadow-lg">
                <span>Est. 2019</span>
                <span className="w-1 h-1 rounded-full bg-[#0D0D0D]/30" />
                <span>worldbuilding.in</span>
              </div>
            </div>
          </motion.div>

          {/* Right 35% (4 cols) Vertical Metrics Stack */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 rounded-3xl bg-white border border-[#E5E2DC] p-7 sm:p-9 flex flex-col justify-between gap-7 shadow-[0_14px_40px_rgba(13,13,13,0.04)]"
          >
            {METRICS.map((item) => (
              <AnimatedCounter key={item.label} item={item} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
