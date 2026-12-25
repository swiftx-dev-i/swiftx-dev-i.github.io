import { useEffect, useState } from "react";
import { chartReady, getChart } from "../lib/chartFile.js";

export function useChart() {
  const [ready, setReady] = useState(getChart() !== null);

  useEffect(() => {
    if (ready) return;
    chartReady.then(() => setReady(getChart() !== null));
  }, [ready]);

  return ready ? getChart() : null;
}
