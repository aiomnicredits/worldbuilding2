"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  initialService?: string;
  initialPrompt?: string;
}

const SERVICE_OPTIONS = [
  "Website Development",
  "Mobile App Development",
  "Custom Software & SaaS",
  "E-Commerce Solutions",
  "UI/UX & Product Design",
  "Cloud, API & AI Integration",
  "Starter Website",
  "Growth App & Web",
  "Enterprise Custom IT",
];

export function ProjectModal({
  open,
  onClose,
  initialService,
  initialPrompt,
}: ProjectModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(initialService || SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState(initialPrompt ?? "");
  const [budget, setBudget] = useState("₹50k – ₹2L");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#0D0D0D]/65 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="relative w-full max-w-xl rounded-3xl bg-white border border-[#E5E2DC] shadow-[0_32px_90px_rgba(0,0,0,0.35)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-7 pb-4 border-b border-[#EFECE6]">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C5B57] mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#0D0D0D]" />
                  World Building · Project Inquiry
                </div>
                <h3
                  id="modal-title"
                  className="text-2xl font-bold tracking-tight text-[#0D0D0D]"
                >
                  Start your project
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-10 h-10 rounded-full bg-[#F8F7F4] hover:bg-[#0D0D0D] text-[#0D0D0D] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="px-6 sm:px-8 py-12 text-center">
                <div className="mx-auto w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-[#0D0D0D]">
                  Brief received, {name}!
                </h4>
                <p className="mt-2.5 text-sm text-[#5C5B57] max-w-sm mx-auto leading-relaxed">
                  Our solution architect at{" "}
                  <span className="font-semibold text-[#0D0D0D]">
                    worldbuilding.in
                  </span>{" "}
                  will review your <span className="font-medium">{service}</span>{" "}
                  brief and reach out to <span className="font-medium">{email}</span>{" "}
                  within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0D0D0D] text-white px-7 py-3 text-sm font-semibold hover:bg-[#232323] transition-colors cursor-pointer"
                >
                  Back to Website
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="px-6 sm:px-8 py-6 space-y-4 max-h-[78vh] overflow-y-auto"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0D0D0D] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="w-full rounded-2xl bg-[#F8F7F4] border border-[#E5E2DC] px-4 py-3 text-sm text-[#111111] placeholder:text-[#8A8882] focus:outline-none focus:border-[#0D0D0D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0D0D0D] mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-2xl bg-[#F8F7F4] border border-[#E5E2DC] px-4 py-3 text-sm text-[#111111] placeholder:text-[#8A8882] focus:outline-none focus:border-[#0D0D0D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0D0D0D] mb-1.5">
                      Service / Track
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-2xl bg-[#F8F7F4] border border-[#E5E2DC] px-4 py-3 text-sm text-[#111111] focus:outline-none focus:border-[#0D0D0D]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      {!SERVICE_OPTIONS.includes(service) && (
                        <option value={service}>{service}</option>
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0D0D0D] mb-1.5">
                      Estimated Budget
                    </label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-2xl bg-[#F8F7F4] border border-[#E5E2DC] px-4 py-3 text-sm text-[#111111] focus:outline-none focus:border-[#0D0D0D]"
                    >
                      <option>Under ₹50k</option>
                      <option>₹50k – ₹2L</option>
                      <option>₹2L – ₹5L</option>
                      <option>₹5L+ / Enterprise</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0D0D0D] mb-1.5">
                    Project Idea &amp; Goals
                  </label>
                  <textarea
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your website, app, or software goals, target launch date, or key features..."
                    className="w-full rounded-2xl bg-[#F8F7F4] border border-[#E5E2DC] px-4 py-3 text-sm text-[#111111] placeholder:text-[#8A8882] focus:outline-none focus:border-[#0D0D0D] resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-xs text-[#5C5B57]">
                    Free discovery call · NDA available
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[#232323] transition-colors cursor-pointer"
                  >
                    Send Project Brief
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
