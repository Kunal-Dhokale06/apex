"use client";

import React from "react";
import { MapPin, Phone, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { CLUB_INFO } from "@/data/gymData";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function ContactSection() {
  const whatsappHref = `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(
    CLUB_INFO.whatsappMessage
  )}`;

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#111317] border-t border-[rgba(184,255,46,0.16)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <SectionHeading
            eyebrow="Contact"
            title="VISIT"
            accentWord="APEX."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Essential Contact Details & WhatsApp CTA */}
          <Reveal className="lg:col-span-5">
            <div className="h-full p-7 sm:p-9 rounded-2xl bg-[#080A0C] border border-[rgba(184,255,46,0.20)] flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-[#B8FF2E] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8FF2E]">
                      Address
                    </p>
                    <p className="mt-1 text-sm sm:text-base text-[#F5F7F2]">
                      {CLUB_INFO.address}
                    </p>
                    <a
                      href={CLUB_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8FF2E] hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 text-[#B8FF2E] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8FF2E]">
                      Phone
                    </p>
                    <a
                      href={CLUB_INFO.phoneHref}
                      className="mt-1 block text-sm sm:text-base font-medium text-[#F5F7F2] hover:text-[#B8FF2E] transition-colors font-mono-tech"
                    >
                      {CLUB_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-[#B8FF2E] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8FF2E]">
                      Hours
                    </p>
                    <p className="mt-1 text-sm text-[#9DA39A]">
                      {CLUB_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>

              <MagneticButton
                href={whatsappHref}
                className="w-full py-4 px-6 rounded-full bg-[#B8FF2E] hover:bg-[#c9ff5c] text-[#080A0C] font-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2.5 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </MagneticButton>
            </div>
          </Reveal>

          {/* Google Maps Embed */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="relative h-80 lg:h-full min-h-[340px] w-full rounded-2xl overflow-hidden border border-[rgba(184,255,46,0.20)] bg-[#181B20]">
              <iframe
                title="APEX Fitness Club Location Map"
                src={CLUB_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale invert contrast-125 opacity-80"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
