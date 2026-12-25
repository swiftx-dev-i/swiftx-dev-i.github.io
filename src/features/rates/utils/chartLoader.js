import { createElement } from "react";

let Chart = null;

async function loadChart() {
  try {
    const file = await import("@/features/rates/components/RateChart.jsx");
    Chart = file.default;
  } catch {
    Chart = null;
  }
}

export const chartReady = loadChart();

export function isChartLoaded() {
  return Chart !== null;
}

export function LoadedChart(props) {
  return createElement(Chart, props);
}
