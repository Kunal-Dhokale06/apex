"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { CLUB_INFO } from "@/data/gymData";

export default function Footer() {
  return (
    <footer className="bg-[#080A0C] border-t border-[rgba(184,255,46,0.16)] py-10 pb-24 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9DA39A]">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#B8FF2E]" />
          <span className="font-display text-lg tracking-[0.16em] text-[#F5F7F2]">
            {CLUB_INFO.brandName} {CLUB_INFO.brandSub}
          </span>
        </div>

        <p>© 2026 {CLUB_INFO.brandName} {CLUB_INFO.brandSub}.</p>

        <a
          href="#hero"
          className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.16em] hover:text-[#B8FF2E] transition-colors"
        >
          <span>Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
