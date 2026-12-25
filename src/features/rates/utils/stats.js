import { startOfDay } from "@/features/rates/utils/days.js";

function oneDecimal(value) {
  return Math.round(value * 10) / 10;
}

function rateBefore(history, key, ms) {
  let value = null;
  for (const entry of history) {
    if (entry.at >= ms) break;
    if (entry[key]) value = entry[key];
  }
  return value;
}

export function changeSinceYesterday(history, current, key) {
  const before = rateBefore(history, key, startOfDay(Date.now()));
  const now = current?.[key];
  if (!before || !now) return null;
  return oneDecimal(now - before);
}

export function summary(candles) {
  if (candles.length === 0) return null;
  const total = candles.reduce((sum, candle) => sum + candle.close, 0);
  return {
    high: Math.max(...candles.map((candle) => candle.high)),
    low: Math.min(...candles.map((candle) => candle.low)),
    average: Math.round(total / candles.length),
    change: oneDecimal(candles[candles.length - 1].close - candles[0].close),
  };
}
