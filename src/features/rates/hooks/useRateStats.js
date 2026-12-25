import { useMemo } from "react";
import { changeSinceYesterday, dailyPoints, summary } from "@/features/rates/utils/days.js";

export function useChanges(history, current) {
  return useMemo(
    () => ({
      k2b: changeSinceYesterday(history, current, "k2b"),
      b2k: changeSinceYesterday(history, current, "b2k"),
    }),
    [history, current],
  );
}

export function useSeries(history, current, seriesKey, days) {
  return useMemo(() => {
    const points = dailyPoints(history, current, seriesKey, days);
    return { points, stats: summary(points) };
  }, [history, current, seriesKey, days]);
}
