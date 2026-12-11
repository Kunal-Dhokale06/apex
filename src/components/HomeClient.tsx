"use client";

import React, { useState } from "react";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import FacilitiesSection from "@/components/sections/FacilitiesSection";
import ProgramsSection from "@/components/sections/ProgramsSection";
import MembershipSection from "@/components/sections/MembershipSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";
import ConversionFloatingBar from "@/components/sections/ConversionFloatingBar";
import BookingModal, { BookingPreset } from "@/components/sections/BookingModal";

export default function HomeClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<BookingPreset | null>(null);

  const handleOpenBooking = (preset?: BookingPreset) => {
    setBookingPreset(preset ?? { intent: "Join Now" });
    setBookingOpen(true);
  };

  return (
    <>
      <Navbar onOpenBooking={handleOpenBooking} />

      <main>
        <HeroSection onOpenBooking={handleOpenBooking} />
        <AboutSection />
        <FacilitiesSection />
        <ProgramsSection onOpenBooking={handleOpenBooking} />
        <MembershipSection onOpenBooking={handleOpenBooking} />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer />
      <ConversionFloatingBar onOpenBooking={handleOpenBooking} />
      <BookingModal
        open={bookingOpen}
        preset={bookingPreset}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
}
