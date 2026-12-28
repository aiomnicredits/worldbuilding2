"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/siteData";

interface NavbarProps {
  onStartProject: (preset?: { service?: string; prompt?: string }) => void;
}

export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden
      >
        <rect
          width="32"
          height="32"
          rx="9"
          fill={dark ? "#0D0D0D" : "#FFFFFF"}
        />
        <path
          d="M9 21.5L13 10.5L16 18L19 10.5L23 21.5"
          stroke={dark ? "#FFFFFF" : "#0D0D0D"}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="16"
          cy="24.2"
          r="1.4"
          fill={dark ? "#FFFFFF" : "#0D0D0D"}
        />
      </svg>
      <span
        className={`text-[15px] font-bold tracking-tight ${
          dark ? "text-[#0D0D0D]" : "text-white"
        }`}
      >
        World Building
      </span>
    </span>
  );
}

export function Navbar({ onStartProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-3 px-4 md:px-6" : "py-5 px-5 md:px-10"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`mx-auto max-w-7xl flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "rounded-full bg-white/85 backdrop-blur-xl border border-[#E5E2DC]/90 px-4 md:px-6 py-2.5 shadow-[0_8px_30px_rgba(13,13,13,0.08)]"
              : "px-1 py-1"
          }`}
        >
          <a href="#top" className="focus:outline-none">
            <BrandLogo dark={scrolled} />
          </a>

          <ul className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    scrolled
                      ? "text-[#3A3936] hover:text-[#0D0D0D] hover:bg-[#F2F0EB]"
                      : "text-white/90 hover:text-white hover:bg-white/12"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onStartProject()}
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                scrolled
                  ? "bg-[#0D0D0D] text-white hover:bg-[#232323] shadow-sm"
                  : "bg-[#0D0D0D]/90 text-white hover:bg-[#0D0D0D] border border-white/15 backdrop-blur-md"
              }`}
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? "bg-[#F2F0EB] text-[#0D0D0D]"
                  : "bg-white/15 text-white backdrop-blur-md border border-white/20"
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl bg-white/95 backdrop-blur-2xl border border-[#E5E2DC] shadow-[0_24px_60px_rgba(13,13,13,0.16)] p-5 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 rounded-2xl text-base font-medium text-[#111111] hover:bg-[#F8F7F4] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartProject();
              }}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D] text-white px-5 py-3.5 text-sm font-semibold cursor-pointer"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
