import { memo, useMemo, useState } from "react";
import ContactCard from "./components/ContactCard.jsx";
import HistoryCard from "./components/HistoryCard.jsx";
import RateBand from "./components/RateBand.jsx";
import SummaryCard from "./components/SummaryCard.jsx";
import { useRates } from "./hooks/useRates.js";
import { changeSinceYesterday, dailyPoints, summary } from "./lib/days.js";

const Contacts = memo(ContactCard);

function useChanges(history, current) {
  return useMemo(
    () => ({
      k2b: changeSinceYesterday(history, current, "k2b"),
      b2k: changeSinceYesterday(history, current, "b2k"),
    }),
    [history, current],
  );
}

function useSeries(history, current, seriesKey, days) {
  return useMemo(() => {
    const points = dailyPoints(history, current, seriesKey, days);
    return { points, stats: summary(points) };
  }, [history, current, seriesKey, days]);
}

export default function App() {
  const rates = useRates();
  const [seriesKey, setSeriesKey] = useState("k2b");
  const [days, setDays] = useState(30);
  const waiting = !rates.current && !rates.failed;
  const changes = useChanges(rates.history, rates.current);
  const { points, stats } = useSeries(rates.history, rates.current, seriesKey, days);

  return (
    <div className="min-h-dvh bg-paper font-sans text-ink antialiased dark:bg-night dark:text-stone-100">
      <main className="mx-auto flex max-w-6xl flex-col gap-3 px-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 sm:gap-4 sm:px-6 sm:pt-6 lg:gap-5 lg:px-8 lg:pt-8">
        <RateBand rates={rates} changes={changes} waiting={waiting} />

        <div className="grid gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          <HistoryCard
            className="lg:col-span-2"
            points={points}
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
            <Contacts />
          </div>
        </div>
      </main>
    </div>
  );
}
