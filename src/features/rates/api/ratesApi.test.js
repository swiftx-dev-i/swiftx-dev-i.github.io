import { afterEach, describe, expect, it, vi } from "vitest";
import { loadCurrent, loadHistory } from "@/features/rates/api/ratesApi.js";

const RATES = '"Rate","Per 1 lakh","Updated"\n"K → B","598","2026-12-25T18:13:00+07:00"\n"B → K","1,615","2026-12-25T18:13:00+07:00"';
const HISTORY = '"Time","K → B","B → K"\n"2026-12-25T18:13:00+07:00","598","615"';
const PAST = [{ at: "2026-12-24T12:00:00+07:00", k2b: 600, b2k: 605 }];

function answer(url) {
  if (url.startsWith("/history.json")) return { ok: true, json: async () => PAST };
  return { ok: true, text: async () => (url.includes("sheet=History") ? HISTORY : RATES) };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("loadCurrent", () => {
  it("reads both rates and the update time", async () => {
    vi.stubGlobal("fetch", async (url) => answer(url));
    expect(await loadCurrent()).toEqual({ k2b: 598, b2k: 1615, at: Date.parse("2026-12-25T18:13:00+07:00") });
  });

  it("fails when Google answers with an error", async () => {
    vi.stubGlobal("fetch", async () => ({ ok: false, status: 500 }));
    await expect(loadCurrent()).rejects.toThrow("HTTP 500");
  });

  it("fails when the sheet has no rates", async () => {
    vi.stubGlobal("fetch", async () => ({ ok: true, text: async () => '"Rate","Per 1 lakh","Updated"' }));
    await expect(loadCurrent()).rejects.toThrow("No rates");
  });
});

describe("loadHistory", () => {
  it("joins old days and the History tab, oldest first", async () => {
    vi.stubGlobal("fetch", async (url) => answer(url));
    const history = await loadHistory();
    expect(history.map((entry) => entry.k2b)).toEqual([600, 598]);
  });

  it("skips rows that are not history", async () => {
    vi.stubGlobal("fetch", async (url) => (url.startsWith("/history.json") ? answer(url) : { ok: true, text: async () => RATES }));
    expect(await loadHistory()).toHaveLength(1);
  });

  it("fails when the past days do not load, so a part is never shown as the whole", async () => {
    vi.stubGlobal("fetch", async (url) => (url.startsWith("/history.json") ? { ok: false, status: 503 } : answer(url)));
    await expect(loadHistory()).rejects.toThrow("HTTP 503");
  });
});
