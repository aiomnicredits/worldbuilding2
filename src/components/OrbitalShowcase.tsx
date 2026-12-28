"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ORBIT_CARDS, type OrbitCard } from "@/data/siteData";

interface OrbitalShowcaseProps {
  onSelectSolution: (serviceName: string) => void;
}

interface OrbitNodeProps {
  card: OrbitCard;
  index: number;
  total: number;
  progress: MotionValue<number>;
  ringRadius: number;
  onSelect: (name: string) => void;
}

function OrbitCardNode({
  card,
  index,
  total,
  progress,
  ringRadius,
  onSelect,
}: OrbitNodeProps) {
  const baseRad = (card.angle * Math.PI) / 180;
  const orbitSweep = 0.95; // radians rotated during scroll

  const x = useTransform(progress, (p) => {
    const converge = Math.min(Math.max((p - 0.32) / 0.56, 0), 1);
    const smoothConverge = converge * converge * (3 - 2 * converge);
    const currentRadius = ringRadius * card.radiusX * (1 - smoothConverge);
    const theta = baseRad + p * orbitSweep;
    const deckOffsetX = (index - (total - 1) / 2) * 3.5 * smoothConverge;
    return Math.cos(theta) * currentRadius + deckOffsetX;
  });

  const y = useTransform(progress, (p) => {
    const converge = Math.min(Math.max((p - 0.32) / 0.56, 0), 1);
    const smoothConverge = converge * converge * (3 - 2 * converge);
    const currentRadiusY = ringRadius * card.radiusY * 0.8 * (1 - smoothConverge);
    const theta = baseRad + p * orbitSweep;
    const deckOffsetY = (total - 1 - index) * -3 * smoothConverge + 56 * smoothConverge;
    return Math.sin(theta) * currentRadiusY + deckOffsetY;
  });

  const rotate = useTransform(progress, (p) => {
    const converge = Math.min(Math.max((p - 0.32) / 0.56, 0), 1);
    const deckFan = (index - (total - 1) / 2) * 2.2;
    return card.rotateZ * (1 - converge) + deckFan * converge;
  });

  const rotateY = useTransform(progress, (p) => {
    const converge = Math.min(Math.max((p - 0.32) / 0.56, 0), 1);
    const theta = baseRad + p * orbitSweep;
    return Math.cos(theta) * 18 * (1 - converge);
  });

  const scale = useTransform(progress, (p) => {
    const converge = Math.min(Math.max((p - 0.32) / 0.56, 0), 1);
    const theta = baseRad + p * orbitSweep;
    const depth = (Math.sin(theta) + 1) / 2; // 0 back -> 1 front
    const ringScale = 0.8 + depth * 0.24;
    const deckScale = 1.08 + (index / total) * 0.14;
    return ringScale * (1 - converge) + deckScale * converge;
  });

  const opacity = useTransform(progress, (p) => {
    const converge = Math.min(Math.max((p - 0.32) / 0.56, 0), 1);
    const theta = baseRad + p * orbitSweep;
    const depth = (Math.sin(theta) + 1) / 2;
    const ringOpacity = 0.78 + depth * 0.22;
    // Keep top 5 stacked cards vivid, softly fade deeper cards under deck
    const deckOpacity = index >= total - 6 ? 1 : 0.35;
    return ringOpacity * (1 - converge) + deckOpacity * converge;
  });

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(card.title)}
      style={{
        x,
        y,
        rotate,
        rotateY,
        scale,
        opacity,
        zIndex: index + 1,
        transformPerspective: 1000,
      }}
      whileHover={{ scale: 1.12, zIndex: 40, transition: { duration: 0.2 } }}
      className="group absolute w-[142px] sm:w-[164px] lg:w-[186px] rounded-2xl bg-white p-2 border border-[#E5E2DC] shadow-[0_18px_45px_rgba(13,13,13,0.12)] hover:shadow-[0_28px_60px_rgba(13,13,13,0.22)] cursor-pointer text-left will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D0D0D]"
    >
      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F2F0EB]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={card.image}
          alt={card.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
        />
        <span
          className="absolute top-2 left-2 rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wider text-white uppercase backdrop-blur-sm"
          style={{ backgroundColor: `${card.accent}CC` }}
        >
          {card.tag}
        </span>
        <span className="absolute bottom-2 right-2 rounded-full bg-white/92 px-2 py-0.5 text-[10px] font-semibold text-[#0D0D0D] shadow-sm">
          {card.metric}
        </span>
      </div>
      <div className="px-1.5 pt-2.5 pb-1 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-xs sm:text-[13px] font-bold text-[#0D0D0D] truncate">
            {card.title}
          </div>
          <div className="text-[10px] sm:text-[11px] text-[#5C5B57] truncate">
            {card.category}
          </div>
        </div>
        <span className="shrink-0 w-6 h-6 rounded-full bg-[#F2F0EB] group-hover:bg-[#0D0D0D] text-[#0D0D0D] group-hover:text-white flex items-center justify-center transition-colors">
          <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </motion.button>
  );
}

export function OrbitalShowcase({ onSelectSolution }: OrbitalShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ringRadius, setRingRadius] = useState(380);

  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 640) setRingRadius(155);
      else if (w < 1024) setRingRadius(285);
      else if (w < 1280) setRingRadius(385);
      else setRingRadius(495);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 0.55, 1], [0, -210, -255]);
  const headlineScale = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.85, 0.8]);
  const ctaOpacity = useTransform(scrollYProgress, [0.58, 0.78], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.58, 0.78], [18, 0]);
  const ringStrokeOpacity = useTransform(scrollYProgress, [0, 0.55, 0.9], [0.5, 0.25, 0]);

  return (
    <section
      id="solutions"
      ref={containerRef}
      className="relative h-[220vh] sm:h-[250vh] bg-white"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center bg-white">
        {/* Faint Ambient Architecture Backdrop (6-8% opacity) */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none select-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/orbit-backdrop.jpg"
            alt=""
            className="w-full h-full object-cover opacity-[0.07] grayscale"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#FFFFFF_85%)]" />
        </div>

        {/* Subtle Orbital Guide Rings */}
        <motion.div
          aria-hidden
          style={{ opacity: ringStrokeOpacity }}
          className="absolute w-[310px] h-[220px] sm:w-[580px] sm:h-[400px] lg:w-[900px] lg:h-[580px] rounded-full border border-dashed border-[#0D0D0D]/15 pointer-events-none"
        />
        <motion.div
          aria-hidden
          style={{ opacity: ringStrokeOpacity }}
          className="hidden sm:block absolute w-[420px] h-[290px] lg:w-[640px] lg:h-[410px] rounded-full border border-[#0D0D0D]/8 pointer-events-none"
        />

        {/* Centered Typewriter Headline */}
        <motion.div
          style={{ y: headlineY, scale: headlineScale }}
          className="relative z-30 text-center px-6 pointer-events-none will-change-transform"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#5C5B57] mb-3">
            Interactive Solution Ring
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-bold tracking-[-0.04em] text-[#0D0D0D] leading-none flex items-center justify-center">
            <span className="inline-block w-[3px] sm:w-[5px] h-[0.88em] bg-[#0D0D0D] mr-3 sm:mr-4 rounded-full cursor-blink" />
            Find your solution
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5C5B57] max-w-md mx-auto">
            Scroll to orbit our core digital capabilities and converge them into
            one unified delivery deck.
          </p>
        </motion.div>

        {/* 10 Floating 3D Orbital Cards */}
        <div className="absolute inset-0 flex items-center justify-center perspective-stage pointer-events-none">
          <div className="relative flex items-center justify-center pointer-events-auto">
            {ORBIT_CARDS.map((card, index) => (
              <OrbitCardNode
                key={card.id}
                card={card}
                index={index}
                total={ORBIT_CARDS.length}
                progress={scrollYProgress}
                ringRadius={ringRadius}
                onSelect={onSelectSolution}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA Revealed Once Cards Converge into Stack */}
        <motion.div
          style={{ opacity: ctaOpacity, y: ctaY }}
          className="absolute bottom-10 sm:bottom-12 z-40 flex flex-col items-center gap-3"
        >
          <span className="text-xs font-medium text-[#5C5B57] tracking-wide">
            All 10 disciplines. One dedicated engineering partner.
          </span>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-full bg-[#0D0D0D] text-white px-6 py-3 text-sm font-semibold hover:bg-[#232323] transition-colors shadow-[0_12px_30px_rgba(13,13,13,0.18)]"
          >
            Explore Services
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
