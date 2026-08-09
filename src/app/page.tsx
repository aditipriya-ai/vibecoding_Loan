import { BrokerRankingDashboard } from "@/components/BrokerRankingDashboard";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-8 md:py-12">
      <div className="max-w-6xl mx-auto">
        <BrokerRankingDashboard />
      </div>
    </main>
  );
}
