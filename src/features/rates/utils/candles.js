import { DAY, dayKey, startOfDay } from "@/features/rates/utils/days.js";

function makeCandle(day, rates, lastClose) {
  const open = lastClose ?? rates[0];
  const close = rates.length > 0 ? rates[rates.length - 1] : lastClose;
  return {
    time: dayKey(day),
    open,
    high: Math.max(open, ...rates),
    low: Math.min(open, ...rates),
    close,
  };
}

export function dailyCandles(history, current, key) {
  const entries = history.filter((entry) => entry[key]);
  const now = current?.[key];
  if (entries.length === 0 && !now) return [];

  const today = startOfDay(Date.now());
  const firstDay = entries.length > 0 ? startOfDay(entries[0].at) : today;
  const candles = [];
  let next = 0;
  let lastClose = null;

  for (let day = firstDay; day <= today; day += DAY) {
    const rates = [];
    while (next < entries.length && entries[next].at < day + DAY) {
      rates.push(entries[next][key]);
      next += 1;
    }
    if (day === today && now) rates.push(now);
    const candle = makeCandle(day, rates, lastClose);
    candles.push(candle);
    lastClose = candle.close;
  }
  return candles;
}

export function movingAverage(candles, days) {
  const points = [];
  for (let last = days - 1; last < candles.length; last += 1) {
    const window = candles.slice(last - days + 1, last + 1);
    const total = window.reduce((sum, candle) => sum + candle.close, 0);
    points.push({ time: candles[last].time, value: total / days });
  }
  return points;
}
