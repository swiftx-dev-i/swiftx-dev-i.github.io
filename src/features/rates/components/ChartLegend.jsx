import { AVERAGE_DAYS } from "@/features/rates/constants.js";
import { sayDay } from "@/features/rates/utils/days.js";
import { sayChange, sayRate } from "@/features/rates/utils/format.js";

function changeColor(change) {
  if (change > 0) return "text-brand dark:text-mint";
  if (change < 0) return "text-red-700 dark:text-red-300";
  return "text-ink dark:text-white";
}

function Item({ label, value, color = "text-ink dark:text-white" }) {
  return (
    <span className="whitespace-nowrap">
      {label} <span className={`font-medium ${color}`}>{value}</span>
    </span>
  );
}

export default function ChartLegend({ candle, average, chartStyle }) {
  if (!candle) return null;
  const change = Math.round((candle.close - candle.open) * 10) / 10;
  return (
    <div className="flex flex-wrap gap-x-3 text-[11px] leading-[18px] tabular-nums text-stone-500 dark:text-stone-400 sm:text-xs sm:leading-[18px]">
      <span className="whitespace-nowrap">{sayDay(candle.time)}</span>
      {chartStyle === "candles" ? (
        <>
          <Item label="Open" value={sayRate(candle.open)} />
          <Item label="High" value={sayRate(candle.high)} />
          <Item label="Low" value={sayRate(candle.low)} />
          <Item label="Close" value={sayRate(candle.close)} />
        </>
      ) : (
        <Item label="Rate" value={sayRate(candle.close)} />
      )}
      <Item label="Change" value={sayChange(change)} color={changeColor(change)} />
      {average != null && <Item label={`${AVERAGE_DAYS}-day avg`} value={sayRate(average)} color="text-[#8a560f] dark:text-[#ef9f27]" />}
    </div>
  );
}
