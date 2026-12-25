import { memo, useMemo } from "react";
import ChartLegend from "@/features/rates/components/ChartLegend.jsx";
import { AVERAGE_DAYS } from "@/features/rates/constants.js";
import { useRateChart } from "@/features/rates/hooks/useRateChart.js";
import { movingAverage } from "@/features/rates/utils/candles.js";

function findDay(items, time) {
  return items.find((item) => item.time === time);
}

function RateChart({ candles, chartStyle, seriesKey, days, description }) {
  const average = useMemo(() => movingAverage(candles, AVERAGE_DAYS), [candles]);
  const { boxRef, hoverTime } = useRateChart({ candles, average, chartStyle, seriesKey, days });
  const candle = findDay(candles, hoverTime) ?? candles[candles.length - 1];

  return (
    <div className="flex h-full flex-col">
      <div className="h-9 shrink-0 lg:h-6">
        <ChartLegend candle={candle} average={findDay(average, candle?.time)?.value} chartStyle={chartStyle} />
      </div>
      <div ref={boxRef} role="img" aria-label={description} className="min-h-0 flex-1" />
    </div>
  );
}

export default memo(RateChart);
