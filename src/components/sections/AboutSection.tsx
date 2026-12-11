"use client";

import React from "react";
import Image from "next/image";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#080A0C] border-t border-[rgba(184,255,46,0.16)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Concise 3-Line Editorial Introduction */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="About Us"
              title="MORE THAN A GYM."
              accentWord="GROW STRONGER."
              subtitle="We built a clean, welcoming space with imported equipment and attentive coaches. Whether it is your first workout or your thousandth, everything here helps you stay consistent."
            />
          </div>

          {/* Large High-Impact Visuals */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
            <Reveal className="sm:col-span-8">
              <div className="group relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#181B20] border border-[rgba(184,255,46,0.20)]">
                <Image
                  src="/images/about-club.jpg"
                  alt="APEX Fitness Club modern strength floor and squat racks"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105 editorial-photo-grade"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="sm:col-span-4">
              <div className="group relative aspect-[4/3] sm:aspect-auto sm:h-full rounded-2xl overflow-hidden bg-[#181B20] border border-[rgba(184,255,46,0.20)]">
                <Image
                  src="/images/gallery-weights.jpg"
                  alt="Calibrated dumbbell gallery at APEX Fitness Club"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105 editorial-photo-grade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
