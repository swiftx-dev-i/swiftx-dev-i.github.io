import { ZONE } from "@/features/rates/constants.js";

const DAY = 24 * 60 * 60 * 1000;

function dayKey(ms) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(ms);
}

export function startOfToday() {
  return Date.parse(`${dayKey(Date.now())}T00:00:00+07:00`);
}

export function isToday(ms) {
  return dayKey(ms) === dayKey(Date.now());
}

export function rateBefore(history, key, ms) {
  let value = null;
  for (const entry of history) {
    if (entry.at >= ms) break;
    if (entry[key]) value = entry[key];
  }
  return value;
}

function dayLabel(ms, days, isLast) {
  if (isLast) return "Today";
  if (days <= 7) return new Date(ms).toLocaleDateString("en", { weekday: "short", timeZone: ZONE });
  return new Date(ms).toLocaleDateString("en", { day: "numeric", month: "short", timeZone: ZONE });
}

export function dailyPoints(history, current, key, days) {
  const todayStart = startOfToday();
  const points = [];
  for (let i = days - 1; i >= 0; i--) {
    const dayStart = todayStart - i * DAY;
    const isLast = i === 0;
    const rate = isLast ? current?.[key] ?? rateBefore(history, key, dayStart + DAY) : rateBefore(history, key, dayStart + DAY);
    points.push({ label: dayLabel(dayStart + DAY / 2, days, isLast), rate });
  }
  return points;
}

export function changeSinceYesterday(history, current, key) {
  const before = rateBefore(history, key, startOfToday());
  const now = current?.[key];
  if (!before || !now) return null;
  return Math.round((now - before) * 10) / 10;
}

export function summary(points) {
  const rates = points.map((point) => point.rate).filter((rate) => rate != null);
  if (rates.length === 0) return null;
  const total = rates.reduce((sum, rate) => sum + rate, 0);
  return {
    high: Math.max(...rates),
    low: Math.min(...rates),
    average: Math.round(total / rates.length),
    change: Math.round((rates[rates.length - 1] - rates[0]) * 10) / 10,
  };
}
