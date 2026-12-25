let Chart = null;

async function loadChart() {
  try {
    const file = await import("../components/RateChart.jsx");
    Chart = file.default;
  } catch {
    Chart = null;
  }
}

export const chartReady = loadChart();

export function getChart() {
  return Chart;
}
