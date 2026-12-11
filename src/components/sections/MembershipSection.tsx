"use client";

import React from "react";
import { Check, ArrowRight } from "lucide-react";
import { MEMBERSHIP_PLANS } from "@/data/gymData";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import MagneticButton from "@/components/ui/MagneticButton";

interface MembershipSectionProps {
  onOpenBooking: (preset?: { intent?: string; plan?: string }) => void;
}

export default function MembershipSection({
  onOpenBooking,
}: MembershipSectionProps) {
  return (
    <section
      id="memberships"
      className="relative py-24 sm:py-32 bg-[#111317] border-t border-[rgba(184,255,46,0.16)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionHeading
            eyebrow="Membership Plans"
            title="SIMPLE"
            accentWord="PRICING."
            align="center"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {MEMBERSHIP_PLANS.map((plan, idx) => {
            const isRec = Boolean(plan.recommended);

            return (
              <Reveal key={plan.id} delay={0.06 * idx} className="h-full">
                <TiltCard maxTilt={3.5} className="h-full">
                  <div
                    className={`relative h-full rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-colors ${
                      isRec
                        ? "bg-[#181B20] border-2 border-[#B8FF2E]"
                        : "bg-[#080A0C] border border-[rgba(184,255,46,0.20)] hover:border-[#B8FF2E]/60"
                    }`}
                  >
                  {isRec && (
                    <span className="absolute -top-3 left-6 px-3.5 py-1 rounded-full bg-[#B8FF2E] text-[#080A0C] text-[10px] font-bold uppercase tracking-[0.16em]">
                      Most Popular
                    </span>
                  )}

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8FF2E]">
                      {plan.duration}
                    </p>
                    <h3 className="mt-1 font-display text-4xl uppercase text-[#F5F7F2] leading-none">
                      {plan.name}
                    </h3>

                    <div className="mt-5 pb-6 border-b border-[rgba(184,255,46,0.20)] flex items-baseline gap-2">
                      <span className="font-display text-6xl text-[#F5F7F2] leading-none">
                        ₹{plan.price.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-3 text-sm text-[#9DA39A]"
                        >
                          <Check className="h-4 w-4 text-[#B8FF2E] shrink-0 mt-0.5" />
                          <span className="text-[#F5F7F2]/90">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[rgba(184,255,46,0.16)]">
                    <MagneticButton
                      onClick={() =>
                        onOpenBooking({
                          intent: "Join Now",
                          plan: `${plan.name} (${plan.duration})`,
                        })
                      }
                      className={`w-full py-3.5 px-6 rounded-full font-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        isRec
                          ? "bg-[#B8FF2E] hover:bg-[#c9ff5c] text-[#080A0C]"
                          : "bg-[#181B20] hover:bg-[#B8FF2E] text-[#F5F7F2] hover:text-[#080A0C] border border-[rgba(184,255,46,0.25)]"
                      }`}
                    >
                      <span>JOIN NOW</span>
                      <ArrowRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
