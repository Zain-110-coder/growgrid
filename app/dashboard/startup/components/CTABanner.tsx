export default function CTABanner() {
  return (
    <section className="mb-12">
      <div
        className="relative overflow-hidden rounded-2xl p-10 md:p-12"
        style={{ background: "#2a303d" }}
      >
        {/* Decorative teal glow */}
        <div
          className="absolute top-0 left-0 w-64 h-64 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(56,178,172,0.18) 0%, transparent 70%)",
            transform: "translate(-30%, -30%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-lg">
          <h3
            className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Noto Serif', serif" }}
          >
            Scale your{" "}
            <span className="text-[#84f5ee] italic">impact</span>.
          </h3>
          <p
            className="text-[#bcc9c7] mb-8 leading-relaxed text-sm md:text-base"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Connect with high-growth ventures and institutional investors in our
            curated network of 5,000+ industry leaders.
          </p>
          <button
            className="bg-[#38b2ac] text-white px-8 py-3 rounded-full font-bold transition-all hover:bg-[#2d9d97] active:scale-95 shadow-lg"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Start Scouting
          </button>
        </div>

        {/* Decorative mesh right side */}
        <div
          className="absolute top-0 right-0 w-1/2 h-full pointer-events-none hidden lg:block"
          style={{
            background:
              "linear-gradient(to left, rgba(56,178,172,0.06) 0%, transparent 100%)",
          }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%2338b2ac' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>
    </section>
  );
}