"use client";

import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="font-body text-on-surface bg-gradient-to-tr from-surface via-surface-container-lowest to-surface min-h-screen overflow-hidden relative">

      {/* ── Ambient mesh blobs ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-primary-container/10 blur-[120px] rounded-full" />
      </div>

      {/* ── Exit Button ── */}
      <div className="fixed top-8 right-12 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 group transition-all duration-300 hover:opacity-70"
        >
          <span className="text-on-surface-variant font-label text-xs uppercase tracking-[0.2em]">
            Exit
          </span>
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-low transition-colors group-hover:bg-surface-container-high">
            <CloseIcon />
          </div>
        </Link>
      </div>

      {/* ── Content ── */}
      <main className="relative z-10 w-full max-w-2xl mx-auto px-8 min-h-screen flex flex-col items-center justify-center text-center">

        {/* ── Success Mark ── */}
        <div className="mb-12 relative flex items-center justify-center">
          {/* Outer decorative rings */}
          <div className="absolute w-40 h-40 border border-primary/5 rounded-full" />
          <div className="absolute w-32 h-32 border border-primary/10 rounded-full" />

          {/* Outer soft circle */}
          <div className="w-24 h-24 rounded-full bg-secondary-container/30 flex items-center justify-center">
            {/* Inner teal circle with check */}
            <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center shadow-lg shadow-primary-container/20">
              <CheckIcon />
            </div>
          </div>
        </div>

        {/* ── Headline ── */}
        <h1 className="font-body text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight leading-tight mb-6">
          You&apos;re{" "}
          <span className="font-headline italic font-normal text-primary">
            All Set!
          </span>
        </h1>

        {/* ── Body Text ── */}
        <div className="max-w-md mx-auto space-y-6">
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Thank you for completing your profile. Our team of editorial
            architects will review your submission within{" "}
            <span className="font-bold text-on-surface">24-48 hours</span>.
          </p>

          {/* Inbox Chip */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary-container/20 rounded-full border border-secondary-container/50">
            <BellFilledIcon />
            <span className="font-label text-xs font-semibold uppercase tracking-widest text-primary">
              Keep an eye on your inbox
            </span>
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="mt-16">
          <Link
            href="/"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full border-2 border-outline-variant text-primary font-bold text-sm uppercase tracking-widest transition-all duration-300 hover:border-primary hover:bg-primary/5 group"
          >
            <span>Back to Home</span>
            <ArrowForwardIcon />
          </Link>
        </div>

        {/* ── Decorative line ── */}
        <div className="mt-24 opacity-40">
          <div className="w-64 h-px bg-gradient-to-r from-transparent via-outline-variant to-transparent" />
        </div>
      </main>

      {/* ── Bottom soft gradient image ── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 -z-0 opacity-10 pointer-events-none overflow-hidden">
        <div className="w-full h-full rounded-t-full bg-gradient-to-t from-primary-container/30 to-transparent" />
      </div>
    </div>
  );
}

/* ── Icons ─────────────────────────────────────────────────────────── */
function CloseIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

function ArrowForwardIcon() {
  return (
    <svg
      className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}

function BellFilledIcon() {
  return (
    <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="currentColor">
      <path d="M5.85 3.5a.75.75 0 00-1.117-1 9.719 9.719 0 00-2.348 4.876.75.75 0 001.479.248A8.219 8.219 0 015.85 3.5zM19.267 2.5a.75.75 0 10-1.118 1 8.22 8.22 0 011.987 4.124.75.75 0 001.479-.248A9.72 9.72 0 0019.267 2.5z" />
      <path fillRule="evenodd" d="M12 2.25A6.75 6.75 0 005.25 9v.75a8.217 8.217 0 01-2.119 5.52.75.75 0 00.298 1.206c1.544.57 3.16.99 4.831 1.243a3.75 3.75 0 107.48 0 24.583 24.583 0 004.83-1.244.75.75 0 00.298-1.205 8.217 8.217 0 01-2.118-5.52V9A6.75 6.75 0 0012 2.25zM9.75 18c0-.034 0-.067.002-.1a25.05 25.05 0 004.496 0l.002.1a2.25 2.25 0 11-4.5 0z" clipRule="evenodd" />
    </svg>
  );
}