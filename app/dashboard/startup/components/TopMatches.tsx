import Link from "next/link";

type Match = {
  name: string;
  category: string;
  location: string;
  match: number;
  initials: string;
  color: string;
};

const matches: Match[] = [
  {
    name: "Eco-Tech Hub",
    category: "Real Estate",
    location: "Berlin",
    match: 98,
    initials: "ET",
    color: "#bee8e4",
  },
  {
    name: "DataPulse AI",
    category: "Tech",
    location: "Palo Alto",
    match: 94,
    initials: "DP",
    color: "#c1ebe7",
  },
  {
    name: "BioGrowth Labs",
    category: "Health",
    location: "Zurich",
    match: 89,
    initials: "BG",
    color: "#bee8e4",
  },
];

const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const AddIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
  </svg>
);

export default function TopMatches() {
  return (
    <div
      className="p-8 rounded-2xl"
      style={{
        background: "#ffffff",
        boxShadow: "0px 20px 40px rgba(22,28,39,0.04)",
      }}
    >
      <h3
        className="text-xl font-bold text-[#161c27] mb-6"
        style={{ fontFamily: "'Noto Serif', serif" }}
      >
        Top Matches
      </h3>

      <div className="space-y-6">
        {matches.map((m) => (
          <Link
            key={m.name}
            href="/dashboard/investor/discover"
            className="flex items-center justify-between group cursor-pointer"
          >
            <div className="flex items-center gap-4">
              {/* Avatar placeholder with initials */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm text-[#006a66] shrink-0"
                style={{
                  background: m.color,
                  fontFamily: "'Manrope', sans-serif",
                }}
              >
                {m.initials}
              </div>
              <div>
                <h4
                  className="text-sm font-bold text-[#161c27] group-hover:text-[#006a66] transition-colors"
                  style={{ fontFamily: "'Manrope', sans-serif" }}
                >
                  {m.name}
                </h4>
                <p
                  className="text-xs text-[#6d7a78]"
                  style={{ fontFamily: "'Manrope', sans-serif" }}
                >
                  {m.category} • {m.location}
                </p>
              </div>
            </div>
            <span
              className="text-[10px] font-black px-3 py-1 rounded-full uppercase text-[#006a66] shrink-0"
              style={{
                background: "#bee8e4",
                fontFamily: "'Manrope', sans-serif",
              }}
            >
              {m.match}% Match
            </span>
          </Link>
        ))}

        {/* View All Row */}
        <Link
          href="/dashboard/investor/discover"
          className="flex items-center justify-between group cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-[#006a66]"
              style={{ background: "rgba(0,106,102,0.08)" }}
            >
              <AddIcon />
            </div>
            <div>
              <h4
                className="text-sm font-bold text-[#161c27] group-hover:text-[#006a66] transition-colors"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                View All Matches
              </h4>
              <p
                className="text-xs text-[#6d7a78]"
                style={{ fontFamily: "'Manrope', sans-serif" }}
              >
                12 New today
              </p>
            </div>
          </div>
          <span className="text-[#6d7a78] group-hover:text-[#006a66] transition-colors">
            <ChevronRight />
          </span>
        </Link>
      </div>
    </div>
  );
}