"use client";

import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-32 px-8 bg-brand-dark text-white relative overflow-hidden">
      {/* Decorative Cross Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <svg
          className="w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <path
            d="M0,0 L100,100 M100,0 L0,100"
            fill="none"
            stroke="white"
            strokeWidth="0.1"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* ── Top: Two Registration Cards ── */}
        <div className="grid lg:grid-cols-2 gap-8 mb-32">
          {/* Startup Card */}
          <div className="group relative p-12 bg-white/5 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-colors duration-300">
            <span className="text-brand-teal font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">
              Access Capital
            </span>
            <h3 className="text-4xl font-extrabold mb-6 tracking-tight">
              Become a Startup?
            </h3>
            <p className="text-gray-400 mb-10 text-lg leading-relaxed">
              Join high-potential ventures finding their path to success through
              GrowGrid.
            </p>
            <Link
              href="/startup"
              className="inline-block px-10 py-4 border-2 border-white/20 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-brand-dark transition-all duration-300"
            >
              Register Now
            </Link>
          </div>

          {/* Investor Card */}
          <div className="group relative p-12 bg-white/5 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-colors duration-300">
            <span className="text-brand-teal font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">
              Access Opportunity
            </span>
            <h3 className="text-4xl font-extrabold mb-6 tracking-tight">
              Become our Partner?
            </h3>
            <p className="text-gray-400 mb-10 text-lg leading-relaxed">
              Gain unique access to the world&apos;s most innovative startups
              and strategic co-investment.
            </p>
            <Link
              href="/investor"
              className="inline-block px-10 py-4 border-2 border-white/20 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-brand-dark transition-all duration-300"
            >
              Apply to Partner
            </Link>
          </div>
        </div>

        {/* ── Bottom: Big CTA ── */}
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-6xl lg:text-7xl font-extrabold mb-10 tracking-tighter leading-[1]">
            Ready to{" "}
            <span className="font-serif font-medium text-brand-teal">Grow</span>{" "}
            <br />
            your future?
          </h2>
          <p className="text-xl text-gray-400 mb-12 font-light">
            Whether seeking funding or the next big opportunity, Grow Grid is
            your strategic intelligence partner.
          </p>
          <button className="group bg-brand-teal text-white px-14 py-6 rounded-full font-black text-xl hover:scale-105 transition-transform duration-300 shadow-[0_20px_50px_rgba(64,179,162,0.3)]">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
}