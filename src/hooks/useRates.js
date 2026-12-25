import { useCallback, useEffect, useRef, useState } from "react";
import { readCache, writeCache } from "../lib/cache.js";
import { loadCurrent, loadHistory } from "../lib/sheet.js";

const EMPTY = { current: null, history: [], checkedAt: null };

function sameRates(a, b) {
  return JSON.stringify([a.current, a.history]) === JSON.stringify([b.current, b.history]);
}

export function useRates() {
  const [data, setData] = useState(() => readCache() ?? EMPTY);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);

  const reload = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    try {
      const [current, history] = await Promise.all([loadCurrent(), loadHistory()]);
      const fresh = { current, history, checkedAt: Date.now() };
      writeCache(fresh);
      setData((old) => (sameRates(old, fresh) ? old : fresh));
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
    const onShow = () => {
      if (!document.hidden) reload();
    };
    document.addEventListener("visibilitychange", onShow);
    return () => document.removeEventListener("visibilitychange", onShow);
  }, [reload]);

  return { ...data, loading, failed, reload };
}
