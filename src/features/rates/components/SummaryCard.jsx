import { memo } from "react";
import StatBox from "@/shared/ui/StatBox.jsx";
import { RANGES, SERIES } from "@/features/rates/constants.js";
import { sayChange, sayRate } from "@/features/rates/utils/format.js";

function SummaryCard({ stats, seriesKey, days, waiting }) {
  const series = SERIES.find((item) => item.key === seriesKey);
  const range = RANGES.find((item) => item.days === days);
  return (
    <section className="rounded-3xl border border-black/5 bg-white p-5 dark:border-white/5 dark:bg-night-card lg:p-6">
      <h2 className="font-display text-lg font-medium">{series.name} · {range.name}</h2>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <StatBox label="High" value={sayRate(stats?.high)} waiting={waiting} />
        <StatBox label="Low" value={sayRate(stats?.low)} waiting={waiting} />
        <StatBox label="Average" value={sayRate(stats?.average)} waiting={waiting} />
        <StatBox label="Change" value={sayChange(stats?.change)} waiting={waiting} />
      </div>
    </section>
  );
}

export default memo(SummaryCard);
