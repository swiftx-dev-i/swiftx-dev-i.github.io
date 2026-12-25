import { useState } from "react";
import ContactCard from "@/features/contact/ContactCard.jsx";
import HistoryCard from "@/features/rates/components/HistoryCard.jsx";
import RateBand from "@/features/rates/components/RateBand.jsx";
import SummaryCard from "@/features/rates/components/SummaryCard.jsx";
import { useCandles, useChanges, useSummary } from "@/features/rates/hooks/useRateStats.js";
import { useRates } from "@/features/rates/hooks/useRates.js";

export default function App() {
  const rates = useRates();
  const [seriesKey, setSeriesKey] = useState("k2b");
  const [days, setDays] = useState(30);
  const waiting = !rates.current && !rates.failed;
  const changes = useChanges(rates.history, rates.current);
  const candles = useCandles(rates.history, rates.current, seriesKey);
  const stats = useSummary(candles, days);

  return (
    <div className="min-h-dvh bg-paper font-sans text-ink antialiased dark:bg-night dark:text-stone-100">
      <main className="mx-auto flex max-w-6xl flex-col gap-3 px-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 sm:gap-4 sm:px-6 sm:pt-6 lg:gap-5 lg:px-8 lg:pt-8">
        <RateBand rates={rates} changes={changes} waiting={waiting} />

        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          <HistoryCard
            className="lg:col-span-2"
            candles={candles}
            stats={stats}
            seriesKey={seriesKey}
            days={days}
            onSeries={setSeriesKey}
            onDays={setDays}
            waiting={waiting}
          />
          <div className="flex flex-col gap-3 sm:gap-4 lg:gap-5">
            <div className="hidden lg:block">
              <SummaryCard stats={stats} seriesKey={seriesKey} days={days} waiting={waiting} />
            </div>
            <ContactCard />
          </div>
        </div>
      </main>
    </div>
  );
}
