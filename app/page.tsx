"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FoundationsSection from "./components/FoundationsSection";
import ServicesSection from "./components/ServicesSection";
import CTASection from "./components/CTASection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function LandingPage() {
  return (
    <main className="font-sans text-brand-dark min-h-screen selection:bg-brand-teal/30">
      <Navbar />
      <HeroSection />
      <FoundationsSection />
      <ServicesSection />
      <CTASection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}