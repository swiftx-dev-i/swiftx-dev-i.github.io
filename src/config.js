const SHEET_ID = "1DnzJQyU4wJrILwtzl7dbaE8QhuV_bA49E-ev4EC9OFA";

export const RATES_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv`;
export const HISTORY_URL = `${RATES_URL}&sheet=History`;
export const PAST_DAYS_URL = "/history.json";

export const LINE_URL = "https://line.me/ti/p/Yhj7EcNnUX";
export const MESSENGER_URL = "https://m.me/yan.yan.chan.38004";

export const ZONE = "Asia/Bangkok";

export const SERIES = [
  { key: "k2b", name: "K → B", long: "Kyat → Baht" },
  { key: "b2k", name: "B → K", long: "Baht → Kyat" },
];

export const RANGES = [
  { days: 7, name: "7 days", short: "7D" },
  { days: 30, name: "1 month", short: "1M" },
];
