type KPICardProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend: string;
  trendIcon: React.ReactNode;
};

function KPICard({ icon, label, value, trend, trendIcon }: KPICardProps) {
  return (
    <div
      className="p-6 rounded-2xl"
      style={{
        background: "#ffffff",
        boxShadow: "0px 20px 40px rgba(22,28,39,0.04)",
        borderLeft: "4px solid #006a66",
      }}
    >
      <div className="text-[#006a66] mb-4">{icon}</div>
      <p
        className="text-xs text-[#6d7a78] font-medium uppercase tracking-wider mb-1"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        {label}
      </p>
      <h3
        className="text-2xl font-extrabold text-[#161c27]"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        {value}
      </h3>
      <div
        className="mt-4 flex items-center gap-1 text-[#006a66] text-xs font-bold"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        {trendIcon}
        <span>{trend}</span>
      </div>
    </div>
  );
}

// SVG Icons
const WalletIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21 7.28V5c0-1.1-.9-2-2-2H5C3.89 3 3 3.9 3 5v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-2.28A2 2 0 0 0 22 15v-4c0-.82-.5-1.54-1.28-1.72zM20 16H14v-4h6v4zm0-6H13c-.55 0-1 .45-1 1v6c0 .55.45 1 1 1h7v2H5V5h14v2z" />
  </svg>
);

const MonitoringIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4zm2.5 2.1h-15V5h15v14.1zm0-16.1h-15C3.12 3 2 4.12 2 5.5v13C2 19.88 3.12 21 4.5 21h15c1.38 0 2.5-1.12 2.5-2.5v-13C22 4.12 20.88 3 19.5 3z" />
  </svg>
);

const PaymentsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
  </svg>
);

const NetworkIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
  </svg>
);

const TrendingUpIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
  </svg>
);

const AddIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
  </svg>
);

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

const StarsIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.24 16L12 15.45 7.77 18l1.12-4.81-3.73-3.23 4.92-.42L12 5l1.92 4.53 4.92.42-3.73 3.23L16.23 18z" />
  </svg>
);

const kpiData = [
  {
    icon: <WalletIcon />,
    label: "Total Assets",
    value: "$142,850.00",
    trend: "+12.5% this month",
    trendIcon: <TrendingUpIcon />,
  },
  {
    icon: <MonitoringIcon />,
    label: "Active Projects",
    value: "24",
    trend: "3 New opportunities",
    trendIcon: <AddIcon />,
  },
  {
    icon: <PaymentsIcon />,
    label: "Annual Yield",
    value: "8.42%",
    trend: "Above target 1.2%",
    trendIcon: <CheckIcon />,
  },
  {
    icon: <NetworkIcon />,
    label: "Network Score",
    value: "942",
    trend: "Top 5% of Users",
    trendIcon: <StarsIcon />,
  },
];

export default function KPICards() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {kpiData.map((card) => (
        <KPICard key={card.label} {...card} />
      ))}
    </section>
  );
}