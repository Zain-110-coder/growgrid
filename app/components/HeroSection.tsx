"use client";

import Link from "next/link";

const AVATAR_SRCS = [
  "https://i.pravatar.cc/150?img=32",
  "https://i.pravatar.cc/150?img=44",
  "https://i.pravatar.cc/150?img=56",
];

export default function HeroSection() {
  return (
    <header className="relative pt-48 pb-32 px-8 hero-mesh overflow-hidden abstract-bg">
      {/* Ambient Glows */}
      <div className="absolute top-1/4 right-0 w-1/2 h-1/2 bg-brand-teal/5 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-brand-dark/5 blur-[100px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-start">
        {/* ── Left: Content ── */}
        <div className="lg:col-span-7">
          {/* Social Proof Row */}
          <div className="flex items-center space-x-4 mb-10 animate-fade-slide-up">
            <div className="flex -space-x-3">
              {AVATAR_SRCS.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="User"
                  className="w-12 h-12 rounded-full border-4 border-white object-cover"
                />
              ))}
              <div className="w-12 h-12 rounded-full bg-brand-teal flex items-center justify-center border-4 border-white text-white text-[10px] font-black shadow-lg">
                100K
              </div>
            </div>
            <div className="h-px w-12 bg-gray-300" />
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-muted">
              Trusted by Global Enterprises
            </p>
          </div>

          {/* Headline */}
          <h1
            className="text-7xl xl:text-8xl font-extrabold leading-[0.95] mb-10 tracking-tight text-brand-dark animate-fade-slide-up delay-100"
          >
            <span className="font-serif font-medium text-brand-teal block mb-2">
              Scale
            </span>
            Your Business <br />
            <span className="font-serif font-medium text-brand-teal">
              &amp; Maximize
            </span>{" "}
            <br />
            Your Impact.
          </h1>

          {/* Subheadline */}
          <p className="text-2xl text-brand-muted mb-12 max-w-xl leading-relaxed font-light animate-fade-slide-up delay-200">
            Analyze. Strategize. Grow. Trusted by{" "}
            <span className="font-semibold text-brand-dark">
              100k+ Businesses
            </span>
            , delivering a{" "}
            <span className="text-brand-teal font-bold font-serif">
              4.9 average ROI
            </span>
            .
          </p>

          {/* CTA Button */}
          <div className="flex flex-wrap gap-6 animate-fade-slide-up delay-300">
            <Link
              href="/startup"
              className="group relative flex items-center space-x-4 bg-brand-dark text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-brand-teal transition-all duration-500 overflow-hidden shadow-2xl shadow-brand-dark/30"
            >
              <span className="relative z-10">Get Your Growth Score</span>
              <svg
                className="w-5 h-5 relative z-10 group-hover:translate-x-2 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        </div>

        {/* ── Right: Floating Cards ── */}
        <div className="lg:col-span-5 relative mt-12 lg:mt-0">
          <div className="relative z-10 space-y-6">
            {/* Startups Card */}
            <div className="glass-card p-10 rounded-[2.5rem] animate-float premium-shadow hover:scale-[1.02] transition-transform cursor-default">
              <div className="w-12 h-12 bg-brand-teal/10 rounded-2xl flex items-center justify-center mb-6 text-brand-teal">
                <RocketIcon />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">
                Startups
              </h3>
              <p className="text-brand-muted leading-relaxed font-medium">
                Access funding opportunities, mentorship, and a network of
                seasoned investors to scale your vision.
              </p>
            </div>

            {/* Investors Card */}
            <div className="glass-card p-10 rounded-[2.5rem] premium-shadow translate-x-12 hover:scale-[1.02] transition-transform cursor-default border-brand-dark/5 animate-float-delayed">
              <div className="w-12 h-12 bg-brand-dark/10 rounded-2xl flex items-center justify-center mb-6 text-brand-dark">
                <BankIcon />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">
                Investors
              </h3>
              <p className="text-brand-muted leading-relaxed font-medium">
                Discover vetted high-growth startups and manage your portfolio
                with data-driven intelligence.
              </p>
            </div>
          </div>

          {/* Ambient Blob */}
          <div className="absolute -top-10 -right-20 w-[600px] h-[600px] bg-brand-teal/5 rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none" />
        </div>
      </div>
    </header>
  );
}

/* ── Inline SVG Icons ── */
function RocketIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.82m2.56-5.84a14.98 14.98 0 00-2.58 5.84"
      />
    </svg>
  );
}

function BankIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z"
      />
    </svg>
  );
}