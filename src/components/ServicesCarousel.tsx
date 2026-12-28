"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight, Clock } from "lucide-react";
import { SERVICES } from "@/data/siteData";
import { TiltCard } from "@/components/TiltCard";

interface ServicesCarouselProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesCarousel({ onSelectService }: ServicesCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(SERVICES.length - 1, index));
    setActiveIndex(clamped);
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - 8,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollLeft = el.scrollLeft;
    const approxCardWidth = 344; // card + gap
    const idx = Math.round(scrollLeft / approxCardWidth);
    const clamped = Math.max(0, Math.min(SERVICES.length - 1, idx));
    if (clamped !== activeIndex) setActiveIndex(clamped);
  };

  return (
    <section
      id="services"
      className="relative bg-[#0D0D0D] text-white py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle Low-Opacity Looping Dark Code / Office Texture Backdrop */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dark-code-bg.jpg"
          alt=""
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            videoReady ? "opacity-0" : "opacity-[0.12]"
          }`}
        />
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/dark-code-bg.jpg"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoReady ? "opacity-[0.14]" : "opacity-0"
          }`}
        >
          <source src="/videos/dark-code.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/90 to-[#0D0D0D]/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D] via-transparent to-[#0D0D0D]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/55 mb-5">
                <span className="w-6 h-[1px] bg-white/35" />
                Core Services &amp; Work
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.03em] leading-[1.09] text-white">
                Powerful Software, Unforgettable Digital Experiences.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-white/68 leading-relaxed max-w-md">
                End-to-end IT delivery across strategy, interface design, full-stack
                engineering, cloud ops, and post-launch optimization — crafted to
                compound your growth.
              </p>
            </div>

            {/* Circular Arrow Nav + Dot Indicators */}
            <div className="mt-10 flex items-center gap-5">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollToIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous service"
                  className="w-12 h-12 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-[#0D0D0D] disabled:opacity-35 disabled:hover:bg-white/5 disabled:hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToIndex(activeIndex + 1)}
                  disabled={activeIndex === SERVICES.length - 1}
                  aria-label="Next service"
                  className="w-12 h-12 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-[#0D0D0D] disabled:opacity-35 disabled:hover:bg-white/5 disabled:hover:text-white flex items-center justify-center transition-all duration-200 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-2" role="tablist" aria-label="Services slides">
                {SERVICES.map((svc, idx) => (
                  <button
                    key={svc.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Go to ${svc.title}`}
                    onClick={() => scrollToIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? "w-7 bg-white"
                        : "w-2 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6 text-xs text-white/45 font-medium tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(SERVICES.length).padStart(2, "0")} · Swipe or use arrows
            </div>
          </motion.div>

          {/* Right Column: Horizontal Scrollable Tall Vertical Rounded Cards */}
          <div className="lg:col-span-8 -mx-5 sm:-mx-8 lg:mx-0">
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-8 lg:px-2 py-4"
            >
              {SERVICES.map((service, idx) => (
                <div
                  key={service.id}
                  className="snap-start shrink-0 w-[290px] sm:w-[324px] lg:w-[336px]"
                >
                  <TiltCard
                    maxTilt={7}
                    scaleOnHover={1.03}
                    glare
                    className="group rounded-3xl"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="relative w-full h-[460px] sm:h-[500px] rounded-3xl overflow-hidden border border-white/12 bg-[#171717] text-left cursor-pointer block transition-shadow duration-300 group-hover:shadow-[0_28px_70px_rgba(255,255,255,0.08)] group-hover:border-white/30"
                    >
                      {/* Full-Bleed Realistic Photo */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      {/* Dark Bottom Gradient Overlay */}
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/45 to-[#0D0D0D]/15"
                      />

                      {/* Top Index + Timeline Pill */}
                      <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                        <span className="inline-flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-semibold text-white/90 tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-white/90">
                          <Clock className="w-3 h-3" />
                          {service.timeline}
                        </span>
                      </div>

                      {/* Bottom Content */}
                      <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {service.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-white/14 backdrop-blur-md border border-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white/90"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div>
                          <h3 className="text-xl sm:text-[23px] font-bold tracking-[-0.02em] text-white leading-tight">
                            {service.title}
                          </h3>
                          <p className="mt-1.5 text-sm text-white/75 leading-snug">
                            {service.subtitle}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs font-semibold text-white/90">
                          <span className="group-hover:translate-x-0.5 transition-transform">
                            Discuss this service
                          </span>
                          <span className="w-8 h-8 rounded-full bg-white text-[#0D0D0D] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </TiltCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
