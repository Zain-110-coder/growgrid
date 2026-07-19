"use client";

const STARTUP_SERVICES = [
  "Startup Evaluation & Auditing",
  "Pitch Deck Optimization",
  "Business Strategy Consultation",
  "Investor Matchmaking",
];

const INVESTOR_SERVICES = [
  "Due Diligence Support",
  "Portfolio Diversification Analysis",
  "Secure Communication Channels",
  "Exclusive Early-Stage Access",
];

export default function ServicesSection() {
  return (
    <section className="py-32 px-8 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-[12px] font-black text-brand-teal uppercase tracking-[0.4em] mb-6 block">
              Capabilities
            </span>
            <h2 className="text-5xl font-extrabold tracking-tighter">
              Our Premium Services
            </h2>
          </div>
          <div className="h-px flex-grow bg-gray-200 mb-6 hidden md:block mx-12" />
          <p className="text-brand-muted font-medium font-serif text-lg lg:text-right">
            Designed for leaders who refuse to settle.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Startup Services */}
          <ServiceCard
            icon={<RocketIcon />}
            title="Startup Services"
            items={STARTUP_SERVICES}
            accentColor="brand-teal"
          />

          {/* Investor Services */}
          <ServiceCard
            icon={<BankIcon />}
            title="Investor Services"
            items={INVESTOR_SERVICES}
            accentColor="brand-dark"
          />
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  items: string[];
  accentColor: "brand-teal" | "brand-dark";
}

function ServiceCard({ icon, title, items, accentColor }: ServiceCardProps) {
  const isTeal = accentColor === "brand-teal";

  return (
    <div className="group relative bg-white p-12 rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
      {/* Corner decoration */}
      <div
        className={`absolute top-0 right-0 w-32 h-32 rounded-bl-[100%] transition-all group-hover:scale-150 duration-500 ${
          isTeal ? "bg-brand-teal/5" : "bg-brand-dark/5"
        }`}
      />

      {/* Title */}
      <h3 className="text-3xl font-extrabold mb-10 flex items-center gap-4">
        <span className={isTeal ? "text-brand-teal" : "text-brand-dark"}>
          {icon}
        </span>
        {title}
      </h3>

      {/* List Items */}
      <ul className="space-y-6">
        {items.map((item) => (
          <li key={item} className="flex items-center space-x-4 group/item">
            <span
              className={`w-2 h-2 rounded-full transition-all duration-300 group-hover/item:w-6 ${
                isTeal ? "bg-brand-teal" : "bg-brand-dark"
              }`}
            />
            <span className="text-lg text-brand-muted font-medium">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Icons ── */
function RocketIcon() {
  return (
    <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.82m2.56-5.84a14.98 14.98 0 00-2.58 5.84" />
    </svg>
  );
}

function BankIcon() {
  return (
    <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
    </svg>
  );
}