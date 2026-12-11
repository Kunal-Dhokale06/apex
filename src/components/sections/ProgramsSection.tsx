"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { TRAINING_PROGRAMS } from "@/data/gymData";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

interface ProgramsSectionProps {
  onOpenBooking: (preset?: { intent?: string; program?: string }) => void;
}

export default function ProgramsSection({ onOpenBooking }: ProgramsSectionProps) {
  return (
    <section
      id="programs"
      className="relative py-24 sm:py-32 bg-[#080A0C] border-t border-[rgba(184,255,46,0.16)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <SectionHeading
            eyebrow="Training Programs"
            title="CHOOSE YOUR"
            accentWord="FOCUS."
          />
        </div>

        {/* 4 Visual Program Cards with Subtle 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRAINING_PROGRAMS.map((program, idx) => (
            <Reveal key={program.id} delay={0.05 * idx}>
              <TiltCard maxTilt={4}>
                <article className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#181B20] border border-[rgba(184,255,46,0.20)] hover:border-[#B8FF2E]/70 transition-colors flex flex-col justify-end">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 editorial-photo-grade"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A0C] via-[#080A0C]/55 to-transparent" />

                  <div className="relative z-10 p-6 sm:p-8 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-4xl sm:text-5xl uppercase text-[#F5F7F2] group-hover:text-[#B8FF2E] transition-colors leading-none">
                        {program.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#9DA39A] max-w-md">
                        {program.shortDescription}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking({
                          intent: "Free Trial",
                          program: program.title,
                        })
                      }
                      aria-label={`Join ${program.title}`}
                      className="h-11 w-11 shrink-0 rounded-full bg-[#181B20]/90 group-hover:bg-[#B8FF2E] border border-[rgba(184,255,46,0.25)] text-[#F5F7F2] group-hover:text-[#080A0C] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </button>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
