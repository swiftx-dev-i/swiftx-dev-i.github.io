import { CrosshairMode } from "lightweight-charts";
import { sayRate } from "@/features/rates/utils/format.js";

const UP = "#1d9e75";
const DOWN = "#e24b4a";

const LIGHT = { text: "#78716c", grid: "#ecebe6", average: "#ba7517", k2b: "#0b7a5a", b2k: "#185fa5" };
const DARK = { text: "#9ca3a0", grid: "#262b29", average: "#ef9f27", k2b: "#5dcaa5", b2k: "#85b7eb" };

const PRICE_FORMAT = { type: "custom", formatter: sayRate, minMove: 0.1 };

export const CHART_OPTIONS = {
  autoSize: true,
  layout: { background: { color: "transparent" }, fontFamily: '"Inter Variable", sans-serif', fontSize: 11 },
  localization: { locale: "en", dateFormat: "dd MMM yyyy" },
  crosshair: { mode: CrosshairMode.Normal },
  handleScroll: { mouseWheel: false, vertTouchDrag: false },
  handleScale: { mouseWheel: false },
  timeScale: { lockVisibleTimeRangeOnResize: true, fixLeftEdge: true },
};

function palette(dark) {
  return dark ? DARK : LIGHT;
}

export function themeOptions(dark) {
  const { text, grid } = palette(dark);
  return {
    layout: { textColor: text },
    grid: { vertLines: { color: grid }, horzLines: { color: grid } },
    rightPriceScale: { borderColor: grid },
    timeScale: { borderColor: grid },
  };
}

export function candleOptions() {
  return {
    upColor: UP,
    downColor: DOWN,
    wickUpColor: UP,
    wickDownColor: DOWN,
    borderVisible: false,
    priceFormat: PRICE_FORMAT,
  };
}

export function lineOptions(seriesKey, dark) {
  const color = palette(dark)[seriesKey];
  return { lineColor: color, lineWidth: 2, topColor: `${color}47`, bottomColor: `${color}00`, priceFormat: PRICE_FORMAT };
}

export function averageOptions(dark) {
  return {
    color: palette(dark).average,
    lineWidth: 1,
    lastValueVisible: false,
    priceLineVisible: false,
    crosshairMarkerVisible: false,
  };
}
