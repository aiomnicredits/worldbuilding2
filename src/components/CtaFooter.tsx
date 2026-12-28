"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BrandLogo } from "@/components/Navbar";
import { FOOTER_LINKS, FOOTER_SERVICES } from "@/data/siteData";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "#",
    path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z",
  },
  {
    label: "LinkedIn",
    href: "#",
    path: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z",
  },
  {
    label: "X / Twitter",
    href: "#",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42a2.51 2.51 0 0 0-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81a2.51 2.51 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z",
  },
];

interface CtaFooterProps {
  onStartProject: (preset?: { service?: string; prompt?: string }) => void;
}

export function CtaFooter({ onStartProject }: CtaFooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div id="contact" className="bg-[#F8F7F4]">
      {/* Oversized CTA Band over Subtle Low-Opacity Skyline */}
      <section className="relative overflow-hidden py-28 sm:py-36 lg:py-44 px-5 sm:px-8 border-t border-[#E5E2DC]">
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none select-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/cta-skyline.jpg"
            alt=""
            className="w-full h-full object-cover opacity-[0.14] grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F8F7F4] via-[#F8F7F4]/65 to-[#F8F7F4]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-5xl mx-auto text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/85 backdrop-blur-md border border-[#E5E2DC] px-4 py-1.5 text-xs font-semibold text-[#5C5B57] uppercase tracking-[0.14em] mb-7 shadow-sm">
            Let&apos;s ship something iconic
          </span>

          <h2 className="text-4xl sm:text-6xl lg:text-[78px] font-bold tracking-[-0.04em] leading-[1.02] text-[#0D0D0D]">
            Ready to build your
            <br />
            digital future?
            <span className="inline-block w-[3px] sm:w-[5px] h-[0.8em] bg-[#0D0D0D] align-middle ml-2.5 -mt-1.5 cursor-blink rounded-full" />
          </h2>

          <p className="mt-6 text-base sm:text-lg text-[#5C5B57] max-w-xl mx-auto leading-relaxed">
            Tell us what you&apos;re building and get a clear architecture plan,
            timeline, and transparent quote within 24 hours.
          </p>

          <div className="mt-10 flex justify-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onStartProject()}
              className="group inline-flex items-center gap-5 rounded-full bg-[#0D0D0D] text-white pl-9 pr-3 py-3 text-base sm:text-lg font-semibold shadow-[0_24px_60px_rgba(13,13,13,0.28)] hover:bg-[#1E1E1E] transition-colors cursor-pointer"
            >
              <span>Start Your Project</span>
              <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-[#0D0D0D] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </span>
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="bg-white border-t border-[#E5E2DC] pt-16 sm:pt-20 pb-10 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#ECE9E2]">
            {/* Left: Brand Blurb + Newsletter Pill */}
            <div className="lg:col-span-5">
              <BrandLogo dark />
              <p className="mt-4 text-sm text-[#5C5B57] leading-relaxed max-w-sm">
                Full-service software engineering &amp; IT solutions studio
                (<span className="font-semibold text-[#0D0D0D]">worldbuilding.in</span>).
                We craft fast websites, mobile apps, SaaS platforms, and cloud
                systems that scale effortlessly.
              </p>

              <form onSubmit={handleSubscribe} className="mt-6 max-w-md">
                <label htmlFor="footer-email" className="block text-xs font-semibold text-[#0D0D0D] mb-2">
                  Get a callback or product updates
                </label>
                {subscribed ? (
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-5 py-3 text-sm font-medium text-emerald-800">
                    <Check className="w-4 h-4" />
                    Subscribed — we&apos;ll be in touch shortly!
                  </div>
                ) : (
                  <div className="flex items-center rounded-full bg-[#F8F7F4] border border-[#E5E2DC] p-1.5 pl-4 focus-within:border-[#0D0D0D]/40 transition-colors">
                    <input
                      id="footer-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full bg-transparent text-sm text-[#111111] placeholder:text-[#76746E] focus:outline-none py-1.5"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-full bg-[#0D0D0D] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-[#232323] transition-colors cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </div>
                )}
              </form>
            </div>

            {/* Middle: Quick Links & Services */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D0D0D] mb-4">
                  Quick Links
                </h3>
                <ul className="space-y-2.5">
                  {FOOTER_LINKS.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-[#5C5B57] hover:text-[#0D0D0D] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D0D0D] mb-4">
                  Services
                </h3>
                <ul className="space-y-2.5">
                  {FOOTER_SERVICES.map((svc) => (
                    <li key={svc}>
                      <button
                        type="button"
                        onClick={() => onStartProject({ service: svc })}
                        className="text-sm text-left text-[#5C5B57] hover:text-[#0D0D0D] transition-colors cursor-pointer"
                      >
                        {svc}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Contact Details & Social Media */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D0D0D] mb-4">
                Contact
              </h3>
              <ul className="space-y-3 text-sm text-[#5C5B57]">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 mt-0.5 text-[#0D0D0D] shrink-0" />
                  <span>[Phone Number]</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 mt-0.5 text-[#0D0D0D] shrink-0" />
                  <span>[Email Address]</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 mt-0.5 text-[#0D0D0D] shrink-0" />
                  <span>[Office Location]</span>
                </li>
              </ul>

              <div className="mt-6 flex items-center gap-2.5">
                {SOCIAL_LINKS.map(({ label, href, path }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-9 h-9 rounded-full bg-[#F8F7F4] border border-[#E5E2DC] text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white hover:border-[#0D0D0D] flex items-center justify-center transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C5B57]">
            <p>© 2026 World Building (worldbuilding.in). All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#top" className="hover:text-[#0D0D0D] transition-colors">
                Privacy Policy
              </a>
              <a href="#top" className="hover:text-[#0D0D0D] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
