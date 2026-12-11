"use client";

import React from "react";
import { motion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = "",
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  align?: "left" | "center";
  watermark?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  subtitle,
  align = "left",
  watermark,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div
      className={`relative ${
        isCenter ? "text-center mx-auto max-w-2xl" : "max-w-2xl"
      }`}
    >
      {watermark && (
        <span
          aria-hidden="true"
          className={`pointer-events-none select-none font-display uppercase text-[5.25rem] sm:text-[8rem] lg:text-[9.5rem] leading-none tracking-[0.06em] text-stroke-subtle opacity-40 absolute -top-9 sm:-top-14 ${
            isCenter ? "left-1/2 -translate-x-1/2" : "-left-1"
          } whitespace-nowrap z-0`}
        >
          {watermark}
        </span>
      )}
      <Reveal>
        <div
          className={`relative z-10 inline-flex items-center gap-3 mb-4 ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span className="h-[1px] w-8 bg-[#B8FF2E]" />
          <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#B8FF2E]">
            {eyebrow}
          </span>
        </div>
        <h2 className="relative z-10 font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-[0.03em] leading-[0.92] text-[#F5F7F2]">
          {title}{" "}
          {accentWord && (
            <span className="text-[#B8FF2E]">{accentWord}</span>
          )}
        </h2>
        {subtitle && (
          <p className="relative z-10 mt-5 text-sm sm:text-base text-[#9DA39A] leading-relaxed">
            {subtitle}
          </p>
        )}
      </Reveal>
    </div>
  );
}
