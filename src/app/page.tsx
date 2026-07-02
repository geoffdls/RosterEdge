import { DashboardHero } from "@/components/DashboardHero";
import { Header } from "@/components/Header";
import { TradeBuilder } from "@/components/TradeBuilder";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#060a11] text-slate-100">
      <Header />
      <main>
        <DashboardHero />
        <TradeBuilder />
      </main>
    </div>
  );
}
