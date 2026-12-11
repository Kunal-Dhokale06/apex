"use client";

import React from "react";
import { MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { CLUB_INFO } from "@/data/gymData";

interface ConversionFloatingBarProps {
  onOpenBooking: (preset?: { intent?: string }) => void;
}

export default function ConversionFloatingBar({
  onOpenBooking,
}: ConversionFloatingBarProps) {
  const whatsappHref = `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(
    CLUB_INFO.whatsappMessage
  )}`;

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with APEX Fitness Club"
        className="group fixed bottom-20 right-4 lg:bottom-7 lg:right-7 z-40 flex items-center gap-2.5"
      >
        <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full bg-[#111317]/95 border border-[rgba(184,255,46,0.25)] text-xs font-medium text-[#F5F7F2] opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all pointer-events-none">
          Chat on WhatsApp
        </span>
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#181B20] border border-[#B8FF2E] text-[#B8FF2E] hover:bg-[#B8FF2E] hover:text-[#080A0C] transition-colors">
          <MessageCircle className="h-5 w-5" />
          <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#B8FF2E] border-2 border-[#080A0C]" />
        </span>
      </a>

      {/* Mobile-Only Sticky Quick Conversion Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#080A0C]/95 backdrop-blur-xl border-t border-[rgba(184,255,46,0.20)] px-4 py-3 flex items-center gap-3">
        <a
          href={CLUB_INFO.phoneHref}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#111317] border border-[rgba(184,255,46,0.25)] text-xs font-bold uppercase tracking-[0.12em] text-[#F5F7F2]"
        >
          <Phone className="h-4 w-4 text-[#B8FF2E]" />
          <span>Call</span>
        </a>
        <button
          type="button"
          onClick={() => onOpenBooking({ intent: "Free Trial" })}
          className="flex-1 py-3 px-5 rounded-full bg-[#B8FF2E] text-[#080A0C] text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2"
        >
          <span>Start Free Trial</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </>
  );
}
