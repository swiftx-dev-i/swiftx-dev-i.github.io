import { ZONE } from "@/features/rates/constants.js";

export const DAY = 24 * 60 * 60 * 1000;

const dayFormat = new Intl.DateTimeFormat("en-CA", { timeZone: ZONE, year: "numeric", month: "2-digit", day: "2-digit" });

export function dayKey(ms) {
  return dayFormat.format(ms);
}

export function startOfDay(ms) {
  return Date.parse(`${dayKey(ms)}T00:00:00+07:00`);
}

export function isToday(ms) {
  return dayKey(ms) === dayKey(Date.now());
}

export function sayDay(key) {
  return new Date(`${key}T00:00:00Z`).toLocaleDateString("en", { day: "numeric", month: "short", timeZone: "UTC" });
}
