import { useCallback, useEffect, useState } from "react";
import { loadCurrent, loadHistory } from "@/features/rates/api/ratesApi.js";
import { readCache, writeCache } from "@/features/rates/utils/cache.js";

const EMPTY = { current: null, history: [], checkedAt: null };
let pending = null;

async function loadHistoryOrKeepSaved() {
  try {
    return await loadHistory();
  } catch {
    return readCache()?.history ?? [];
  }
}

async function requestRates() {
  try {
    const [current, history] = await Promise.all([loadCurrent(), loadHistoryOrKeepSaved()]);
    return { current, history, checkedAt: Date.now() };
  } catch {
    return null;
  } finally {
    pending = null;
  }
}

function fetchRates() {
  if (!pending) pending = requestRates();
  return pending;
}

function sameRates(a, b) {
  return JSON.stringify([a.current, a.history]) === JSON.stringify([b.current, b.history]);
}

export function useRates() {
  const [data, setData] = useState(() => readCache() ?? EMPTY);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const showResult = useCallback((fresh) => {
    setLoading(false);
    setFailed(fresh === null);
    if (fresh === null) return;
    writeCache(fresh);
    setData((old) => (sameRates(old, fresh) ? old : fresh));
  }, []);

  const reload = useCallback(() => {
    setLoading(true);
    fetchRates().then(showResult);
  }, [showResult]);

  useEffect(() => {
    fetchRates().then(showResult);
  }, [showResult]);

  useEffect(() => {
    const onShow = () => {
      if (!document.hidden) reload();
    };
    document.addEventListener("visibilitychange", onShow);
    return () => document.removeEventListener("visibilitychange", onShow);
  }, [reload]);

  return { ...data, loading, failed, reload };
}
