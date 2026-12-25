import { SHEET_ID } from "@/config/site.js";

export const RATES_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv`;
export const HISTORY_URL = `${RATES_URL}&sheet=History`;
export const PAST_DAYS_URL = "/history.json";

export const ZONE = "Asia/Bangkok";

export const SERIES = [
  { key: "k2b", name: "K → B", long: "Kyat → Baht" },
  { key: "b2k", name: "B → K", long: "Baht → Kyat" },
];

export const RANGES = [
  { days: 7, name: "7 days", short: "7D" },
  { days: 30, name: "1 month", short: "1M" },
];

export const CHART_STYLES = [
  { key: "candles", name: "Candles" },
  { key: "line", name: "Line" },
];

export const AVERAGE_DAYS = 7;
