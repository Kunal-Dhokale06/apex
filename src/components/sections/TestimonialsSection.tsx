"use client";

import React from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/gymData";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

export default function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="relative py-24 sm:py-32 bg-[#080A0C] border-t border-[rgba(184,255,46,0.16)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <SectionHeading
            eyebrow="Testimonials"
            title="MEMBER"
            accentWord="REVIEWS."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={0.06 * idx}>
              <div className="p-7 rounded-2xl bg-[#111317] border border-[rgba(184,255,46,0.20)] h-full flex flex-col justify-between">
                <div>
                  <Quote className="h-5 w-5 text-[#B8FF2E] mb-4" />
                  <p className="text-sm sm:text-base text-[#F5F7F2]/90 leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[rgba(184,255,46,0.16)]">
                  <p className="font-semibold text-sm text-[#F5F7F2]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#9DA39A] mt-0.5">{item.tag}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
