import { useState } from "react";
import ContactCard from "./components/ContactCard.jsx";
import HistoryCard from "./components/HistoryCard.jsx";
import RateBand from "./components/RateBand.jsx";
import SummaryCard from "./components/SummaryCard.jsx";
import { useRates } from "./hooks/useRates.js";
import { changeSinceYesterday, dailyPoints, summary } from "./lib/days.js";

export default function App() {
  const rates = useRates();
  const [seriesKey, setSeriesKey] = useState("k2b");
  const [days, setDays] = useState(30);

  const changes = {
    k2b: changeSinceYesterday(rates.history, rates.current, "k2b"),
    b2k: changeSinceYesterday(rates.history, rates.current, "b2k"),
  };
  const points = dailyPoints(rates.history, rates.current, seriesKey, days);
  const stats = summary(points);

  return (
    <div className="min-h-dvh bg-paper font-sans text-ink antialiased dark:bg-night dark:text-stone-100">
      <main className="mx-auto flex max-w-6xl flex-col gap-3 px-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 sm:gap-4 sm:px-6 sm:pt-6 lg:gap-5 lg:px-8 lg:pt-8">
        <RateBand rates={rates} changes={changes} />

        <div className="grid gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          <HistoryCard
            className="lg:col-span-2"
            points={points}
            stats={stats}
            seriesKey={seriesKey}
            days={days}
            onSeries={setSeriesKey}
            onDays={setDays}
          />
          <div className="flex flex-col gap-3 sm:gap-4 lg:gap-5">
            <div className="hidden lg:block">
              <SummaryCard stats={stats} seriesKey={seriesKey} days={days} />
            </div>
            <ContactCard />
          </div>
        </div>
      </main>
    </div>
  );
}
