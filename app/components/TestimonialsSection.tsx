"use client";

const TESTIMONIALS = [
  {
    quote:
      "GrowGrid transformed how we approach fundraising. The data-driven insights allowed us to close our Series A in half the time.",
    name: "Alex Rivers",
    role: "Founder, TechStream",
    avatar: "https://i.pravatar.cc/150?img=11",
    elevated: false,
  },
  {
    quote:
      "As an investor, the level of transparency and verified data is unparalleled. It's the most efficient platform for deal flow today.",
    name: "Sarah Chen",
    role: "Partner, Zenith Capital",
    avatar: "https://i.pravatar.cc/150?img=5",
    elevated: true,
  },
  {
    quote:
      "The matchmaking algorithm is spot on. We were connected with partners who truly aligned with our mission and long-term goals.",
    name: "Marcus Thorne",
    role: "CEO, EcoGrid",
    avatar: "https://i.pravatar.cc/150?img=15",
    elevated: false,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-32 px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-[12px] font-black text-brand-teal uppercase tracking-[0.4em] mb-4 block">
            Voices of Growth
          </span>
          <h2 className="text-5xl font-extrabold tracking-tighter font-serif">
            Testimonials
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10 items-start">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className={`group p-10 rounded-[2.5rem] transition-all duration-500 ${
                t.elevated
                  ? "bg-white border border-gray-100 shadow-2xl shadow-brand-teal/10 -translate-y-4"
                  : "bg-slate-50 border border-transparent hover:border-brand-teal/20"
              }`}
            >
              {/* Stars */}
              <div className="flex text-brand-teal mb-8 gap-1">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>

              {/* Quote */}
              <p className="text-xl text-brand-dark leading-relaxed font-medium mb-10">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-14 h-14 rounded-full grayscale group-hover:grayscale-0 transition-all duration-500 object-cover"
                />
                <div>
                  <div className="font-black text-sm uppercase tracking-tight">
                    {t.name}
                  </div>
                  <div className="text-[10px] text-brand-muted font-bold uppercase tracking-widest">
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StarIcon() {
  return (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}