"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Smartphone,
  Cpu,
  Globe,
  Sparkles,
  Cloud,
} from "lucide-react";
import { HERO_QUICK_ACTIONS } from "@/data/siteData";

interface HeroSectionProps {
  onSubmitPrompt: (preset: { service?: string; prompt?: string }) => void;
}

export function HeroSection({ onSubmitPrompt }: HeroSectionProps) {
  const [idea, setIdea] = useState("");
  const [videoReady, setVideoReady] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = idea.trim();
    onSubmitPrompt({
      prompt:
        trimmed ||
        "I'd like to discuss building a custom digital product with World Building.",
      service: "Website Development",
    });
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative w-full h-[100svh] max-h-[1080px] min-h-[680px] flex flex-col justify-between overflow-hidden bg-[#0D0D0D]"
    >
      {/* Background Video + High-Res Fallback Poster */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        {/* High-res cinematic poster photo underneath for instant load */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-poster.jpg"
          alt="Modern open-plan software company workspace with developers"
          className={`w-full h-full object-cover animate-slow-pan transition-opacity duration-700 ${
            videoReady ? "opacity-0" : "opacity-100"
          }`}
        />

        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/hero-poster.jpg"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src="/videos/hero-workspace.mp4" type="video/mp4" />
        </video>

        {/* Cinematic soft gradient overlay: dark top & bottom, balanced warm scrim center */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,13,13,0.72) 0%, rgba(13,13,13,0.44) 40%, rgba(20,18,16,0.48) 65%, rgba(13,13,13,0.88) 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,13,13,0.28)_0%,rgba(13,13,13,0.52)_100%)]"
        />
      </motion.div>

      {/* Top Spacer for Fixed Navbar */}
      <div className="relative z-10 h-24 shrink-0" />

      {/* Centered Editorial Hero Headline */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center -mt-6 md:-mt-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full bg-white/14 backdrop-blur-md border border-white/20 px-4 py-1.5 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          <span className="text-xs font-medium tracking-wide text-white/95 uppercase">
            Software Engineering &amp; IT Solutions · worldbuilding.in
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-6xl lg:text-[74px] font-bold tracking-[-0.035em] leading-[1.03] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.35)]"
        >
          We engineer software
          <br className="hidden sm:block" /> that moves businesses
          <span className="inline-block w-[3px] sm:w-[4px] h-[0.82em] bg-white align-middle ml-2.5 -mt-1.5 cursor-blink rounded-full" />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-white/85 font-normal leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
        >
          Custom websites, mobile apps, SaaS dashboards, and AI automation built
          with architectural precision for ambitious brands.
        </motion.p>
      </motion.div>

      {/* Bottom-Center Floating AI Project Prompt Bar with Curved Dotted Connectors */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-6 pb-8 sm:pb-12"
      >
        {/* Dotted Curved Connector Lines & Floating Tech Icons (desktop/tablet) */}
        <div
          aria-hidden
          className="hidden md:block relative h-16 w-full pointer-events-none select-none -mb-2"
        >
          <svg
            viewBox="0 0 840 72"
            fill="none"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="xMidYMax meet"
          >
            <path
              d="M110 18 C 190 12, 240 58, 360 66"
              stroke="rgba(255,255,255,0.48)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              className="animate-dash-flow"
            />
            <path
              d="M275 8 C 315 26, 350 48, 405 66"
              stroke="rgba(255,255,255,0.36)"
              strokeWidth="1.4"
              strokeDasharray="4 6"
              className="animate-dash-flow"
            />
            <path
              d="M730 18 C 650 12, 600 58, 480 66"
              stroke="rgba(255,255,255,0.48)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              className="animate-dash-flow"
            />
            <path
              d="M565 8 C 525 26, 490 48, 435 66"
              stroke="rgba(255,255,255,0.36)"
              strokeWidth="1.4"
              strokeDasharray="4 6"
              className="animate-dash-flow"
            />
          </svg>

          {/* Small Glass Tech Icons */}
          <div className="absolute left-[10%] top-0 flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-2.5 py-1.5 text-white shadow-lg">
            <Globe className="w-3.5 h-3.5" />
            <span className="text-[10px] font-semibold tracking-wide">Web</span>
          </div>
          <div className="absolute left-[30%] -top-2 flex items-center justify-center w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white shadow-lg">
            <Code2 className="w-3.5 h-3.5" />
          </div>
          <div className="absolute right-[30%] -top-2 flex items-center justify-center w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white shadow-lg">
            <Smartphone className="w-3.5 h-3.5" />
          </div>
          <div className="absolute right-[10%] top-0 flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-2.5 py-1.5 text-white shadow-lg">
            <Cloud className="w-3.5 h-3.5" />
            <span className="text-[10px] font-semibold tracking-wide">Cloud</span>
          </div>
        </div>

        {/* Main White Pill Prompt Bar */}
        <form
          onSubmit={handleSubmit}
          className="relative mx-auto max-w-2xl rounded-full bg-white/97 backdrop-blur-xl p-2 pl-5 sm:pl-6 shadow-[0_24px_70px_rgba(0,0,0,0.42)] border border-white/70 flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-[#0D0D0D]/60 shrink-0 hidden sm:block" />
          <input
            type="text"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Describe your website, app, or software idea..."
            aria-label="Describe your website, app, or software idea"
            className="w-full bg-transparent text-sm sm:text-[15px] text-[#111111] placeholder:text-[#76746E] focus:outline-none py-2.5"
          />
          <button
            type="submit"
            aria-label="Submit project idea"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#0D0D0D] text-white px-5 py-3 text-sm font-semibold hover:bg-[#232323] transition-all cursor-pointer active:scale-[0.97]"
          >
            <span className="hidden sm:inline">Build It</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* 3 Quick-Action Pill Buttons Underneath */}
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {HERO_QUICK_ACTIONS.map((action, idx) => {
            const Icon =
              idx === 0 ? Globe : idx === 1 ? Smartphone : Cpu;
            return (
              <button
                key={action.label}
                type="button"
                onClick={() =>
                  onSubmitPrompt({
                    service: action.service,
                    prompt: action.prompt,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0D0D0D] backdrop-blur-md border border-white/25 hover:border-white px-4 py-2 text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer shadow-sm"
              >
                <Icon className="w-3.5 h-3.5" />
                {action.label}
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
