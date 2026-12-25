import { RATES_URL, HISTORY_URL, PAST_DAYS_URL } from "@/features/rates/constants.js";

function parseCsv(text) {
  return text
    .trim()
    .split(/\r?\n/)
    .map((line) => [...line.matchAll(/"([^"]*)"/g)].map((match) => match[1]));
}

export function toRate(cell) {
  const value = parseFloat(String(cell ?? "").replace(/,/g, ""));
  return value > 0 ? value : null;
}

async function getCsv(url) {
  const response = await fetch(`${url}&t=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return parseCsv(await response.text());
}

function toEntry(at, k2b, b2k) {
  return { at: Date.parse(at || ""), k2b: toRate(k2b), b2k: toRate(b2k) };
}

function isUsable(entry) {
  return entry.at > 0 && (entry.k2b || entry.b2k);
}

export async function loadCurrent() {
  const rows = await getCsv(RATES_URL);
  const k2b = toRate(rows[1]?.[1]);
  const b2k = toRate(rows[2]?.[1]);
  if (!k2b && !b2k) throw new Error("No rates in the sheet");
  const at = Date.parse(rows[1]?.[2] || rows[2]?.[2] || "");
  return { k2b, b2k, at: at > 0 ? at : null };
}

async function loadPastDays() {
  try {
    const response = await fetch(PAST_DAYS_URL, { cache: "no-cache" });
    const days = await response.json();
    return days.map((day) => toEntry(day.at, day.k2b, day.b2k));
  } catch {
    return [];
  }
}

async function loadSheetHistory() {
  try {
    const rows = await getCsv(HISTORY_URL);
    return rows.map((row) => toEntry(row[0], row[1], row[2]));
  } catch {
    return [];
  }
}

export async function loadHistory() {
  const [past, sheet] = await Promise.all([loadPastDays(), loadSheetHistory()]);
  return [...past, ...sheet].filter(isUsable).sort((a, b) => a.at - b.at);
}
