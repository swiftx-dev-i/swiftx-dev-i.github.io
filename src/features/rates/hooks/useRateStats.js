import { useMemo } from "react";
import { dailyCandles } from "@/features/rates/utils/candles.js";
import { changeSinceYesterday, summary } from "@/features/rates/utils/stats.js";

export function useChanges(history, current) {
  return useMemo(
    () => ({
      k2b: changeSinceYesterday(history, current, "k2b"),
      b2k: changeSinceYesterday(history, current, "b2k"),
    }),
    [history, current],
  );
}

export function useCandles(history, current, seriesKey) {
  return useMemo(() => dailyCandles(history, current, seriesKey), [history, current, seriesKey]);
}

export function useSummary(candles, days) {
  return useMemo(() => summary(candles.slice(-days)), [candles, days]);
}
