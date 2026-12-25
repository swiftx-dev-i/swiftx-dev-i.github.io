import RateChart from "./RateChart.jsx";
import StatBox from "./StatBox.jsx";
import Tabs from "./Tabs.jsx";
import { RANGES, SERIES } from "../config.js";
import { sayChange, sayRate } from "../lib/format.js";

const SERIES_TABS = SERIES.map((series) => ({ value: series.key, label: series.name }));

function rangeTabs(short) {
  return RANGES.map((range) => ({ value: range.days, label: short ? range.short : range.name }));
}

function describe(seriesName, days, stats) {
  if (!stats) return `${seriesName} rate chart, no data yet`;
  return `${seriesName} rate over ${days} days: high ${stats.high}, low ${stats.low}, change ${sayChange(stats.change)} THB per lakh`;
}

export default function HistoryCard({ points, stats, seriesKey, days, onSeries, onDays, className = "" }) {
  const series = SERIES.find((item) => item.key === seriesKey);
  return (
    <section className={`rounded-3xl border border-black/5 bg-white p-4 dark:border-white/5 dark:bg-night-card sm:p-5 lg:p-6 ${className}`}>
      <h2 className="font-display text-base font-medium sm:text-lg">Rate history</h2>

      <div className="mt-2 flex items-end justify-between gap-4">
        <Tabs label="Rate" options={SERIES_TABS} value={seriesKey} onChange={onSeries} />
        <div className="lg:hidden">
          <Tabs label="Range" options={rangeTabs(true)} value={days} onChange={onDays} />
        </div>
        <div className="hidden lg:block">
          <Tabs label="Range" options={rangeTabs(false)} value={days} onChange={onDays} />
        </div>
      </div>

      <div className="mt-4">
        <RateChart points={points} seriesKey={seriesKey} description={describe(series.long, days, stats)} />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:hidden">
        <StatBox label="High" value={sayRate(stats?.high)} />
        <StatBox label="Low" value={sayRate(stats?.low)} />
        <StatBox label="Average" value={sayRate(stats?.average)} className="hidden sm:block" />
        <StatBox label="Change" value={sayChange(stats?.change)} />
      </div>
    </section>
  );
}
