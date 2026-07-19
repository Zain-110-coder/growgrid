"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/dashboard/investor", label: "Home", active: true },
  { href: "/dashboard/investor/discover", label: "Discovery", active: false },
  { href: "/profile", label: "Profile", active: false },
  { href: "/settings", label: "Settings", active: false },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 px-6 py-4 flex items-center justify-between"
      style={{
        background: "rgba(255,255,255,0.70)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        boxShadow: "0px 20px 40px rgba(22,28,39,0.06)",
      }}
    >
      {/* Left: Hamburger + Logo */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#006a66] md:hidden"
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <Link href="/">
          <h1
            className="text-xl font-bold tracking-tight text-[#161c27]"
            style={{ fontFamily: "'Noto Serif', serif" }}
          >
            Grow Grid
          </h1>
        </Link>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={`text-sm font-semibold transition-colors px-2 py-1 rounded-lg ${
              link.active
                ? "text-[#006a66]"
                : "text-slate-500 hover:bg-teal-50 hover:text-[#006a66]"
            }`}
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            {link.label}
          </Link>
        ))}
        <button
          className="bg-[#38b2ac] text-white px-6 py-2 rounded-full font-semibold text-sm transition-transform active:scale-95 hover:bg-[#2d9d97]"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          Invest
        </button>
      </nav>

      {/* Mobile Invest Button */}
      <div className="md:hidden">
        <button
          className="bg-[#38b2ac] text-white px-4 py-1.5 rounded-full text-sm font-semibold"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          Invest
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          className="absolute top-full left-0 w-full py-4 px-6 flex flex-col gap-3 md:hidden"
          style={{
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(20px)",
            boxShadow: "0px 20px 40px rgba(22,28,39,0.08)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-semibold py-2 ${
                link.active ? "text-[#006a66]" : "text-slate-500"
              }`}
              style={{ fontFamily: "'Manrope', sans-serif" }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}