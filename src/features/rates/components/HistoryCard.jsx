import { memo, useState } from "react";
import Shimmer from "@/shared/ui/Shimmer.jsx";
import StatBox from "@/shared/ui/StatBox.jsx";
import Tabs from "@/shared/ui/Tabs.jsx";
import { CHART_STYLES, RANGES, SERIES } from "@/features/rates/constants.js";
import { useChartLoaded } from "@/features/rates/hooks/useChartLoaded.js";
import { LoadedChart } from "@/features/rates/utils/chartLoader.js";
import { sayChange, sayRate } from "@/features/rates/utils/format.js";

const SERIES_TABS = SERIES.map((series) => ({ value: series.key, label: series.name }));
const SHORT_RANGES = RANGES.map((range) => ({ value: range.days, label: range.short }));
const STYLE_TABS = CHART_STYLES.map((style) => ({ value: style.key, label: style.name }));
const LONG_RANGES = RANGES.map((range) => ({ value: range.days, label: range.name }));

function describe(seriesName, days, stats) {
  if (!stats) return `${seriesName} rate chart, no data yet`;
  return `${seriesName} rate over ${days} days: high ${stats.high}, low ${stats.low}, change ${sayChange(stats.change)} THB per lakh`;
}

function ChartSlot({ waiting, ...chart }) {
  const chartLoaded = useChartLoaded();
  return (
    <div className="mt-4 h-72 w-full lg:h-88">
      {chartLoaded && !waiting ? (
        <LoadedChart {...chart} />
      ) : (
        <Shimmer className="h-full w-full rounded-xl" />
      )}
    </div>
  );
}

function HistoryCard({ candles, stats, seriesKey, days, onSeries, onDays, waiting, className = "" }) {
  const [chartStyle, setChartStyle] = useState("candles");
  const series = SERIES.find((item) => item.key === seriesKey);
  return (
    <section className={`rounded-3xl border border-black/5 bg-white p-4 dark:border-white/5 dark:bg-night-card sm:p-5 lg:p-6 ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-base font-medium sm:text-lg">Rate history</h2>
        <Tabs label="Chart style" options={STYLE_TABS} value={chartStyle} onChange={setChartStyle} />
      </div>

      <div className="mt-2 flex items-end justify-between gap-4">
        <Tabs label="Rate" options={SERIES_TABS} value={seriesKey} onChange={onSeries} />
        <div className="lg:hidden">
          <Tabs label="Range" options={SHORT_RANGES} value={days} onChange={onDays} />
        </div>
        <div className="hidden lg:block">
          <Tabs label="Range" options={LONG_RANGES} value={days} onChange={onDays} />
        </div>
      </div>

      <ChartSlot
        candles={candles}
        chartStyle={chartStyle}
        seriesKey={seriesKey}
        days={days}
        description={describe(series.long, days, stats)}
        waiting={waiting}
      />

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
