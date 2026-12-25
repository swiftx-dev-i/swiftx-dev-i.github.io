import { useEffect, useRef, useState } from "react";
import { AreaSeries, CandlestickSeries, createChart, LineSeries } from "lightweight-charts";
import { averageOptions, candleOptions, CHART_OPTIONS, lineOptions, themeOptions } from "@/features/rates/utils/chartTheme.js";
import { useDarkMode } from "@/shared/hooks/useDarkMode.js";

function addRates(chart, { candles, chartStyle, seriesKey, dark }) {
  if (chartStyle === "candles") {
    const series = chart.addSeries(CandlestickSeries, candleOptions());
    series.setData(candles);
    return series;
  }
  const series = chart.addSeries(AreaSeries, lineOptions(seriesKey, dark));
  series.setData(candles.map((candle) => ({ time: candle.time, value: candle.close })));
  return series;
}

function addAverage(chart, average, dark) {
  const series = chart.addSeries(LineSeries, averageOptions(dark));
  series.setData(average);
  return series;
}

function showLastDays(chart, total, days) {
  const first = Math.max(0, total - days);
  chart.timeScale().setVisibleLogicalRange({ from: first - 0.5, to: total });
}

export function useRateChart({ candles, average, chartStyle, seriesKey, days }) {
  const dark = useDarkMode();
  const boxRef = useRef(null);
  const chartRef = useRef(null);
  const [hoverTime, setHoverTime] = useState(null);

  useEffect(() => {
    const chart = createChart(boxRef.current, CHART_OPTIONS);
    chart.subscribeCrosshairMove((move) => setHoverTime(move.time ?? null));
    chartRef.current = chart;
    return () => {
      chart.remove();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    chart.applyOptions(themeOptions(dark));
    const rateSeries = addRates(chart, { candles, chartStyle, seriesKey, dark });
    const averageSeries = addAverage(chart, average, dark);
    showLastDays(chart, candles.length, days);
    return () => {
      if (chartRef.current === null) return;
      chart.removeSeries(rateSeries);
      chart.removeSeries(averageSeries);
    };
  }, [candles, average, chartStyle, seriesKey, days, dark]);

  return { boxRef, hoverTime };
}
