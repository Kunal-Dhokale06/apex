"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  MessageCircle,
} from "lucide-react";
import {
  CLUB_INFO,
  MEMBERSHIP_PLANS,
  TRAINING_PROGRAMS,
} from "@/data/gymData";

export interface BookingPreset {
  intent?: string;
  program?: string;
  plan?: string;
}

interface BookingModalProps {
  open: boolean;
  preset: BookingPreset | null;
  onClose: () => void;
}

function BookingModalForm({
  preset,
  onClose,
}: {
  preset: BookingPreset | null;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(
    preset?.plan ?? "Quarterly (3 Months)"
  );
  const [selectedProgram, setSelectedProgram] = useState(
    preset?.program ?? TRAINING_PROGRAMS[0].title
  );
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const intentTitle = preset?.intent || "Free Trial & Membership Enquiry";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 16 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-lg rounded-2xl bg-[#111317] border border-[rgba(184,255,46,0.25)] p-6 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className="absolute top-4 right-4 h-9 w-9 rounded-full bg-[#181B20] border border-[rgba(184,255,46,0.20)] hover:bg-[#B8FF2E] text-[#F5F7F2] hover:text-[#080A0C] flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>

      {submitted ? (
        <div className="py-6 text-center space-y-4">
          <div className="mx-auto h-14 w-14 rounded-full bg-[#181B20] border border-[#B8FF2E]/45 flex items-center justify-center text-[#B8FF2E]">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3
            id="booking-modal-heading"
            className="font-display text-4xl uppercase text-[#F5F7F2]"
          >
            Booking Received!
          </h3>
          <p className="text-sm text-[#9DA39A] leading-relaxed">
            Welcome to APEX,{" "}
            <span className="text-[#F5F7F2] font-semibold">{name}</span>. Our
            gym team will call or WhatsApp you on{" "}
            <span className="text-[#F5F7F2]">{phone}</span> shortly to confirm
            your <span className="text-[#B8FF2E]">{intentTitle}</span>.
          </p>
          <div className="pt-3 flex flex-col gap-2.5">
            <a
              href={`https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(
                `Hi APEX, I just booked ${intentTitle} (${selectedPlan} / ${selectedProgram}). My name is ${name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-full bg-[#B8FF2E] hover:bg-[#c9ff5c] text-[#080A0C] font-bold text-xs uppercase tracking-[0.14em] flex items-center justify-center gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp Now</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-full bg-[#181B20] border border-[rgba(184,255,46,0.20)] text-[#F5F7F2] text-xs font-semibold uppercase tracking-[0.12em] cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B8FF2E]">
              APEX Fitness Club
            </span>
            <h3
              id="booking-modal-heading"
              className="mt-1 font-display text-4xl uppercase text-[#F5F7F2] leading-none"
            >
              {intentTitle}
            </h3>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-[#181B20] border border-[#B8FF2E]/50 flex items-center gap-2 text-xs text-[#B8FF2E]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9DA39A] mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Priya Sharma"
              className="w-full px-4 py-2.5 rounded-xl bg-[#080A0C] border border-[rgba(184,255,46,0.20)] focus:border-[#B8FF2E] focus:outline-none text-sm text-[#F5F7F2]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9DA39A] mb-1">
                Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya@domain.in"
                className="w-full px-4 py-2.5 rounded-xl bg-[#080A0C] border border-[rgba(184,255,46,0.20)] focus:border-[#B8FF2E] focus:outline-none text-sm text-[#F5F7F2]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9DA39A] mb-1">
                Phone *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98204 55190"
                className="w-full px-4 py-2.5 rounded-xl bg-[#080A0C] border border-[rgba(184,255,46,0.20)] focus:border-[#B8FF2E] focus:outline-none text-sm text-[#F5F7F2]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9DA39A] mb-1">
                Membership Tier
              </label>
              <select
                value={selectedPlan}
                onChange={(e) => setSelectedPlan(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A0C] border border-[rgba(184,255,46,0.20)] focus:border-[#B8FF2E] focus:outline-none text-sm text-[#F5F7F2]"
              >
                <option value="Free Trial Only">Free 1-Day Trial Session</option>
                {MEMBERSHIP_PLANS.map((m) => (
                  <option key={m.id} value={`${m.name} (${m.duration})`}>
                    {m.name} ({m.duration})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9DA39A] mb-1">
                Training Focus
              </label>
              <select
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#080A0C] border border-[rgba(184,255,46,0.20)] focus:border-[#B8FF2E] focus:outline-none text-sm text-[#F5F7F2]"
              >
                {TRAINING_PROGRAMS.map((p) => (
                  <option key={p.id} value={p.title}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-3.5 px-6 rounded-full bg-[#B8FF2E] hover:bg-[#c9ff5c] text-[#080A0C] font-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <span>Confirm Free Booking</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      )}
    </motion.div>
  );
}

export default function BookingModal({
  open,
  preset,
  onClose,
}: BookingModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const formKey = `${preset?.intent ?? ""}-${preset?.plan ?? ""}-${preset?.program ?? ""}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-[#080A0C]/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-heading"
        >
          <BookingModalForm key={formKey} preset={preset} onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
