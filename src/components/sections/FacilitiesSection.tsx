"use client";

import React from "react";
import dynamic from "next/dynamic";
import {
  Dumbbell,
  Users,
  HeartPulse,
  Sparkles,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { FACILITIES, FacilityItem } from "@/data/gymData";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

const EquipmentShowcase3D = dynamic(
  () => import("@/components/three/EquipmentShowcase3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[340px] sm:h-[380px] rounded-2xl bg-[#080A0C] border border-[rgba(184,255,46,0.20)] flex items-center justify-center">
        <span className="text-xs uppercase tracking-[0.2em] text-[#9DA39A]">
          Loading 3D Equipment...
        </span>
      </div>
    ),
  }
);

const ICON_MAP: Record<FacilityItem["iconName"], React.ElementType> = {
  dumbbell: Dumbbell,
  users: Users,
  heartPulse: HeartPulse,
  sparkles: Sparkles,
  shieldCheck: ShieldCheck,
  clock: Clock,
};

export default function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="relative py-24 sm:py-32 bg-[#111317] border-t border-[rgba(184,255,46,0.16)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <SectionHeading
            eyebrow="Facilities"
            title="BUILT FOR"
            accentWord="YOUR ROUTINE."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 6 Minimal Icon + Short Label Tiles */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {FACILITIES.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <Reveal key={item.id} delay={0.05 * idx}>
                  <div className="p-6 rounded-2xl bg-[#181B20] border border-[rgba(184,255,46,0.20)] hover:border-[#B8FF2E]/65 transition-colors h-full">
                    <div className="h-10 w-10 rounded-xl bg-[#080A0C] border border-[rgba(184,255,46,0.25)] flex items-center justify-center text-[#B8FF2E] mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-2xl uppercase text-[#F5F7F2] leading-none">
                      {item.label}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#9DA39A]">
                      {item.sublabel}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Interactive 3D Plate & Kettlebell Showcase */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <EquipmentShowcase3D />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
