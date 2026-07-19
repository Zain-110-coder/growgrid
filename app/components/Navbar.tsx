"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-5 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between px-8 py-3 glass-card rounded-full transition-all duration-300 ${
          scrolled ? "shadow-lg shadow-brand-teal/10" : ""
        }`}
      >
        {/* Logo */}
        <div className="text-xl font-extrabold tracking-tighter select-none">
          GROW <span className="text-brand-teal">GRID</span>
        </div>

        {/* Nav Links */}
        <div className="hidden lg:flex items-center space-x-10">
          {["Solutions", "Growth Hub", "Pricing", "Resources"].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-[11px] uppercase tracking-widest font-bold hover:text-brand-teal transition-colors duration-200"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center space-x-6">
          <Link
            href="/login"
            className="text-xs font-bold uppercase tracking-widest hover:text-brand-teal transition-colors duration-200"
          >
            Login
          </Link>
          <Link
            href="#contact"
            className="px-7 py-3 bg-brand-dark text-white rounded-full font-bold text-[11px] uppercase tracking-widest hover:bg-brand-teal transition-all duration-300 shadow-lg shadow-brand-dark/20"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
}