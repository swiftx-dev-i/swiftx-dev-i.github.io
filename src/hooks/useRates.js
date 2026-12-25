import { useCallback, useEffect, useState } from "react";
import { loadCurrent, loadHistory } from "../lib/sheet.js";

export function useRates() {
  const [current, setCurrent] = useState(null);
  const [history, setHistory] = useState([]);
  const [checkedAt, setCheckedAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const [rates, past] = await Promise.all([loadCurrent(), loadHistory()]);
      setCurrent(rates);
      setHistory(past);
      setCheckedAt(Date.now());
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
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

  return { current, history, checkedAt, loading, failed, reload };
}
