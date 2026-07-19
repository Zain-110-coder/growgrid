export default function HeroHeader() {
  return (
    <section className="mb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        {/* Title Block */}
        <div>
          <span
            className="uppercase tracking-[0.2em] text-[#6d7a78] mb-2 block text-xs font-medium"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Welcome back, Alex
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#161c27] leading-tight"
            style={{ fontFamily: "'Noto Serif', serif" }}
          >
            Your Portfolio{" "}
            <span className="text-[#006a66] italic">Overview</span>
          </h2>
        </div>

        {/* Status Badge */}
        <div
          className="flex items-center gap-2 text-[#006a66] font-semibold px-4 py-2 rounded-full text-sm w-fit"
          style={{
            background: "#bee8e4",
            fontFamily: "'Manrope', sans-serif",
          }}
        >
          {/* Verified Icon */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="shrink-0"
          >
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
          <span>Investor Status: Platinum</span>
        </div>
      </div>
    </section>
  );
}