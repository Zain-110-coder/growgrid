"use client";

import Link from "next/link";

const FOUNDATION_CARDS = [
  {
    icon: <ShieldIcon />,
    title: "Trusted Platform",
    desc: "Secure environment with full transparency for all stakeholders.",
    dark: false,
  },
  {
    icon: <ListIcon />,
    title: "Verified Listings",
    desc: "Thoroughly vetted opportunities to ensure quality and potential.",
    dark: true,
  },
  {
    icon: <InsightsIcon />,
    title: "Investment Insights",
    desc: "Leverage analytics to make informed decisions and maximize ROI.",
    dark: false,
  },
  {
    icon: <HubIcon />,
    title: "Growth Ecosystem",
    desc: "A comprehensive community designed for sustainable scaling.",
    dark: false,
  },
];

const BAR_HEIGHTS = ["40%", "65%", "50%", "85%", "100%"];
const BAR_OPACITIES = [
  "bg-brand-teal/10",
  "bg-brand-teal/20",
  "bg-brand-teal/40",
  "bg-brand-teal/60",
  "bg-brand-teal",
];

export default function FoundationsSection() {
  return (
    <section className="py-32 px-8 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* ── Left: Text + Bar Chart ── */}
          <div className="lg:col-span-5 relative">
            <span className="text-[12px] font-black text-brand-teal uppercase tracking-[0.4em] mb-6 block line-accent">
              Foundations
            </span>
            <h2 className="text-5xl font-extrabold mb-8 tracking-tighter leading-tight">
              Revolutionizing <br />
              Business Growth
            </h2>
            <p className="text-xl text-brand-muted leading-relaxed mb-10 font-light">
              GrowGrid acts as the bridge between ambition and capital. We
              provide the tools, the network, and the insights necessary for
              businesses to thrive in a competitive landscape.
            </p>
            <Link
              href="#"
              className="inline-flex items-center space-x-4 text-brand-dark font-black uppercase text-xs tracking-widest hover:text-brand-teal transition-colors group"
            >
              <span>Learn our story</span>
              <svg
                className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>

            {/* Bar Chart */}
            <div className="mt-16 p-8 glass-card rounded-3xl border-0 shadow-sm">
              <div className="flex justify-between items-end h-32 gap-3">
                {BAR_HEIGHTS.map((h, i) => (
                  <div
                    key={i}
                    className={`w-full rounded-t-lg ${
                      i === 4
                        ? "bg-brand-teal shadow-lg shadow-brand-teal/30"
                        : BAR_OPACITIES[i]
                    }`}
                    style={{ height: h }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                {["Q1", "Q2", "Q3", "Q4"].map((q) => (
                  <span key={q}>{q}</span>
                ))}
                <span className="text-brand-teal">2024 EST</span>
              </div>
            </div>
          </div>

          {/* ── Right: Feature Cards ── */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {FOUNDATION_CARDS.map((card, i) => (
              <div
                key={card.title}
                className={`p-8 rounded-[2rem] hover:-translate-y-2 transition-transform duration-300 ${
                  card.dark
                    ? "bg-brand-dark text-white shadow-2xl shadow-brand-dark/20 mt-8"
                    : `glass-card border-0 shadow-xl shadow-brand-teal/5 ${
                        i === 3 ? "mt-8" : ""
                      }`
                }`}
              >
                <div
                  className={`mb-6 ${
                    card.dark ? "text-brand-teal" : "text-brand-teal"
                  }`}
                >
                  {card.icon}
                </div>
                <h4 className="text-lg font-bold mb-3 tracking-tight">
                  {card.title}
                </h4>
                <p
                  className={`text-sm leading-relaxed ${
                    card.dark ? "text-gray-400" : "text-brand-muted"
                  }`}
                >
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Icons ── */
function ShieldIcon() {
  return (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  );
}

function InsightsIcon() {
  return (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    </svg>
  );
}

function HubIcon() {
  return (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  );
}