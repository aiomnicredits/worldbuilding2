"use client";

import React, { useState, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutMetrics } from "@/components/AboutMetrics";
import { OrbitalShowcase } from "@/components/OrbitalShowcase";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaFooter } from "@/components/CtaFooter";
import { ProjectModal } from "@/components/ProjectModal";

export function WorldBuildingSite() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  const [presetService, setPresetService] = useState<string | undefined>(undefined);
  const [presetPrompt, setPresetPrompt] = useState<string | undefined>(undefined);

  const openProjectModal = useCallback(
    (preset?: { service?: string; prompt?: string }) => {
      setPresetService(preset?.service);
      setPresetPrompt(preset?.prompt);
      setModalKey((k) => k + 1);
      setModalOpen(true);
    },
    []
  );

  const handleSelectSolution = useCallback(
    (name: string) => {
      openProjectModal({
        service: name,
        prompt: `I'd like to explore building a ${name} solution with World Building.`,
      });
    },
    [openProjectModal]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F7F4] text-[#111111]">
        <Navbar onStartProject={openProjectModal} />
        <main>
          <HeroSection onSubmitPrompt={openProjectModal} />
          <AboutMetrics />
          <OrbitalShowcase onSelectSolution={handleSelectSolution} />
          <ServicesCarousel onSelectService={handleSelectSolution} />
          <ProcessTimeline onStartProject={openProjectModal} />
          <TestimonialsSection />
          <PricingSection onSelectPlan={openProjectModal} />
          <FaqSection onStartProject={openProjectModal} />
        </main>
        <CtaFooter onStartProject={openProjectModal} />
        <ProjectModal
          key={modalKey}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          initialService={presetService}
          initialPrompt={presetPrompt}
        />
      </div>
    </MotionConfig>
  );
}
