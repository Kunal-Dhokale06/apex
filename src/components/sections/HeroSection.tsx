"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, ChevronDown } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const HeroDumbbellCanvas = dynamic(
  () => import("@/components/three/HeroDumbbellCanvas"),
  {
    ssr: false,
    loading: () => null,
  }
);

interface HeroSectionProps {
  onOpenBooking: (preset?: { intent?: string; program?: string }) => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.15,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#080A0C] pt-24 pb-16"
    >
      {/* Full-Bleed Cinematic Athlete Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-athlete.jpg"
          alt="Muscular athlete gripping heavy barbell inside APEX Fitness Club"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[76%_18%] sm:object-right md:object-center editorial-photo-grade"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A0C] via-[#080A0C]/80 to-[#080A0C]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A0C] via-transparent to-[#080A0C]/65" />
        <div className="absolute right-[8%] top-[22%] h-[380px] w-[380px] rounded-full lime-radial-glow blur-2xl pointer-events-none opacity-80" />
      </div>

      {/* Interactive 3D Dumbbell Overlay */}
      <div className="absolute inset-x-0 top-[14%] h-[42vh] md:inset-y-0 md:left-auto md:right-0 md:w-[46vw] lg:w-[42vw] md:h-full z-[4] pointer-events-auto opacity-85 md:opacity-95">
        <HeroDumbbellCanvas />
        <div className="hidden md:flex items-center gap-2 absolute bottom-10 right-8 px-3.5 py-1.5 rounded-full bg-[#111317]/85 border border-[rgba(184,255,46,0.20)] backdrop-blur-md pointer-events-none">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF2E]" />
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#9DA39A]">
            3D Dumbbell · Drag to Rotate
          </span>
        </div>
      </div>

      {/* Minimal Foreground Copy & Single High-Impact CTA */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="hero-stagger inline-flex items-center gap-2.5 mb-6">
            <span className="h-[1px] w-8 bg-[#B8FF2E]" />
            <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#B8FF2E]">
              Bandra West · Mumbai
            </span>
          </div>

          <h1 className="hero-stagger font-display text-[4rem] sm:text-[5.5rem] md:text-[6.75rem] lg:text-[7.5rem] uppercase tracking-[0.03em] leading-[0.88] text-[#F5F7F2]">
            YOUR FITNESS JOURNEY{" "}
            <span className="block text-[#B8FF2E]">STARTS HERE.</span>
          </h1>

          <p className="hero-stagger mt-6 text-base sm:text-lg text-[#9DA39A] max-w-lg leading-relaxed">
            Train smarter, get stronger, and stay consistent with modern
            equipment and real coaching.
          </p>

          <div className="hero-stagger mt-9">
            <MagneticButton
              onClick={() => onOpenBooking({ intent: "Join Now" })}
              className="inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-[#B8FF2E] hover:bg-[#c9ff5c] text-[#080A0C] font-bold text-xs tracking-[0.18em] uppercase transition-colors cursor-pointer"
            >
              <span>JOIN NOW</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Cue */}
      <a
        href="#about"
        aria-label="Scroll to explore"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 text-[#9DA39A] hover:text-[#B8FF2E] transition-colors"
      >
        <ChevronDown className="h-5 w-5 text-[#B8FF2E]" />
      </a>
    </section>
  );
}
