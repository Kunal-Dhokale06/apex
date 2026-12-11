"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { CLUB_INFO } from "@/data/gymData";
import MagneticButton from "@/components/ui/MagneticButton";

interface NavbarProps {
  onOpenBooking: (preset?: { intent?: string; program?: string }) => void;
}

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Programs", href: "#programs" },
  { label: "Plans", href: "#memberships" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3.5 bg-[#080A0C]/90 backdrop-blur-xl border-b border-[rgba(184,255,46,0.20)]"
            : "py-5 bg-gradient-to-b from-[#080A0C]/90 via-[#080A0C]/45 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="APEX Fitness Club Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#111317] border border-[rgba(184,255,46,0.25)] group-hover:border-[#B8FF2E] transition-colors">
              <span className="h-2 w-2 rounded-full bg-[#B8FF2E]" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl tracking-[0.18em] text-[#F5F7F2]">
                {CLUB_INFO.brandName}
              </span>
              <span className="text-[9px] font-medium tracking-[0.3em] text-[#9DA39A] uppercase">
                {CLUB_INFO.brandSub}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#111317]/85 border border-[rgba(184,255,46,0.20)] backdrop-blur-md"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium tracking-[0.06em] text-[#9DA39A] hover:text-[#F5F7F2] hover:bg-[#181B20] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={CLUB_INFO.phoneHref}
              className="flex items-center gap-2 text-xs font-medium tracking-wider text-[#9DA39A] hover:text-[#B8FF2E] transition-colors font-mono-tech"
            >
              <Phone className="h-3.5 w-3.5 text-[#B8FF2E]" />
              <span>{CLUB_INFO.phoneDisplay}</span>
            </a>

            <MagneticButton
              onClick={() => onOpenBooking({ intent: "Free Trial" })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B8FF2E] hover:bg-[#c9ff5c] text-[#080A0C] text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer"
            >
              <span>Book Free Trial</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          {/* Mobile Call + Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={CLUB_INFO.phoneHref}
              aria-label="Call APEX Fitness Club"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111317] border border-[rgba(184,255,46,0.25)] text-[#B8FF2E]"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111317] border border-[rgba(184,255,46,0.25)] text-[#F5F7F2]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] bg-[#080A0C]/98 backdrop-blur-2xl flex flex-col justify-between p-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#B8FF2E]" />
                <span className="font-display text-2xl tracking-[0.18em] text-[#F5F7F2]">
                  {CLUB_INFO.brandName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#181B20] border border-[rgba(184,255,46,0.20)] text-[#F5F7F2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-2.5 my-auto">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-4xl uppercase tracking-[0.06em] text-[#F5F7F2] hover:text-[#B8FF2E] transition-colors py-1"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 pt-4 border-t border-[rgba(184,255,46,0.20)]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking({ intent: "Free Trial" });
                }}
                className="w-full py-4 rounded-xl bg-[#B8FF2E] text-[#080A0C] font-bold uppercase tracking-[0.14em] text-xs"
              >
                Start Free Trial
              </button>
              <a
                href={CLUB_INFO.phoneHref}
                className="w-full py-3.5 rounded-xl bg-[#111317] border border-[rgba(184,255,46,0.20)] text-center text-xs font-medium tracking-wider text-[#F5F7F2]"
              >
                Call Us: {CLUB_INFO.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
