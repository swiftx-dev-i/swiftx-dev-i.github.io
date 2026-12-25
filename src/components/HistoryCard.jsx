import { lazy, memo, Suspense } from "react";
import Shimmer from "./Shimmer.jsx";
import StatBox from "./StatBox.jsx";
import Tabs from "./Tabs.jsx";
import { RANGES, SERIES } from "../config.js";
import { sayChange, sayRate } from "../lib/format.js";

const chartFile = import("./RateChart.jsx");
const RateChart = lazy(() => chartFile);

const SERIES_TABS = SERIES.map((series) => ({ value: series.key, label: series.name }));
const SHORT_RANGES = RANGES.map((range) => ({ value: range.days, label: range.short }));
const LONG_RANGES = RANGES.map((range) => ({ value: range.days, label: range.name }));

function describe(seriesName, days, stats) {
  if (!stats) return `${seriesName} rate chart, no data yet`;
  return `${seriesName} rate over ${days} days: high ${stats.high}, low ${stats.low}, change ${sayChange(stats.change)} THB per lakh`;
}

function ChartSlot({ points, seriesKey, description, waiting }) {
  const placeholder = <Shimmer className="h-full w-full rounded-xl" />;
  return (
    <div className="mt-4 h-44 w-full sm:h-52 lg:h-72">
      {waiting ? (
        placeholder
      ) : (
        <Suspense fallback={placeholder}>
          <RateChart points={points} seriesKey={seriesKey} description={description} />
        </Suspense>
      )}
    </div>
  );
}

function HistoryCard({ points, stats, seriesKey, days, onSeries, onDays, waiting, className = "" }) {
  const series = SERIES.find((item) => item.key === seriesKey);
  return (
    <section className={`rounded-3xl border border-black/5 bg-white p-4 dark:border-white/5 dark:bg-night-card sm:p-5 lg:p-6 ${className}`}>
      <h2 className="font-display text-base font-medium sm:text-lg">Rate history</h2>

      <div className="mt-2 flex items-end justify-between gap-4">
        <Tabs label="Rate" options={SERIES_TABS} value={seriesKey} onChange={onSeries} />
        <div className="lg:hidden">
          <Tabs label="Range" options={SHORT_RANGES} value={days} onChange={onDays} />
        </div>
        <div className="hidden lg:block">
          <Tabs label="Range" options={LONG_RANGES} value={days} onChange={onDays} />
        </div>
      </div>

      <ChartSlot points={points} seriesKey={seriesKey} description={describe(series.long, days, stats)} waiting={waiting} />

      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:hidden">
        <StatBox label="High" value={sayRate(stats?.high)} waiting={waiting} />
        <StatBox label="Low" value={sayRate(stats?.low)} waiting={waiting} />
        <StatBox label="Average" value={sayRate(stats?.average)} waiting={waiting} className="hidden sm:block" />
        <StatBox label="Change" value={sayChange(stats?.change)} waiting={waiting} />
      </div>
    </section>
  );
}

export default memo(HistoryCard);
