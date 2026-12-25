import { useEffect, useState } from "react";
import { chartReady, isChartLoaded } from "@/features/rates/utils/chartLoader.js";

export function useChartLoaded() {
  const [loaded, setLoaded] = useState(isChartLoaded);

  useEffect(() => {
    chartReady.then(() => setLoaded(isChartLoaded()));
  }, []);

  return loaded;
}
