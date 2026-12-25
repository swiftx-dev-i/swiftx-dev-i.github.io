import { isToday } from "@/features/rates/utils/days.js";

export function sayRate(value) {
  if (value == null) return "–";
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

export function perBaht(value) {
  return value ? `1 B = ${Math.round(100000 / value)} Ks` : "";
}

export function sayChange(value) {
  if (value == null) return "–";
  return value > 0 ? `+${value}` : String(value);
}

export function sayTime(ms) {
  return new Date(ms).toLocaleTimeString("en", { hour: "numeric", minute: "2-digit" });
}

export function sayWhen(ms) {
  if (isToday(ms)) return `today ${sayTime(ms)}`;
  return `${new Date(ms).toLocaleDateString("en", { day: "numeric", month: "short" })} ${sayTime(ms)}`;
}
