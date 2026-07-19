import Navbar from "./components/Navbar";
import HeroHeader from "./components/HeroHeader";
import KPICards from "./components/KPICards";
import GrowthTrend from "./components/GrowthTrend";
import TopMatches from "./components/TopMatches";
import CTABanner from "./components/CTABanner";
import BottomNav from "./components/BottomNav";
import FAB from "./components/FAB";

export default function InvestorDashboard() {
  return (
    <main
      className="min-h-screen pb-32 md:pb-16"
      style={{
        background:
          "radial-gradient(circle at 0% 0%, rgba(56,178,172,0.08) 0%, transparent 40%), " +
          "radial-gradient(circle at 100% 0%, rgba(15,23,42,0.04) 0%, transparent 40%), " +
          "#f9f9ff",
        fontFamily: "'Manrope', sans-serif",
      }}
    >
      {/* Fonts */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif:wght@700&family=Manrope:wght@400;500;600;700;800&display=swap');
      `}</style>

      <Navbar />

      {/* Page Content */}
      <div className="pt-24 px-6 md:px-12 max-w-7xl mx-auto">
        <HeroHeader />
        <KPICards />

        {/* Two-column section: Chart + Matches */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <GrowthTrend />
          </div>
          <div className="lg:col-span-1">
            <TopMatches />
          </div>
        </section>

        <CTABanner />
      </div>

      {/* Mobile Bottom Nav */}
      <BottomNav />

      {/* Floating Action Button */}
      <FAB />
    </main>
  );
}