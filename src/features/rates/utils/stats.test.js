import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { changeSinceYesterday, summary } from "@/features/rates/utils/stats.js";

const history = [
  { at: Date.parse("2026-12-24T12:00:00+07:00"), k2b: 600, b2k: 605 },
  { at: Date.parse("2026-12-25T09:00:00+07:00"), k2b: 596, b2k: 605 },
];
const current = { k2b: 598, b2k: 615 };

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-25T18:00:00+07:00"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("changeSinceYesterday", () => {
  it("compares now with the last rate of yesterday", () => {
    expect(changeSinceYesterday(history, current, "k2b")).toBe(-2);
    expect(changeSinceYesterday(history, current, "b2k")).toBe(10);
  });

  it("uses the Bangkok day just after midnight", () => {
    vi.setSystemTime(new Date("2026-12-26T00:30:00+07:00"));
    expect(changeSinceYesterday(history, current, "k2b")).toBe(2);
  });

  it("returns null without rates", () => {
    expect(changeSinceYesterday([], current, "k2b")).toBeNull();
    expect(changeSinceYesterday(history, null, "k2b")).toBeNull();
  });
});

describe("summary", () => {
  it("uses the highest and lowest rate inside the days", () => {
    const candles = [
      { high: 603, low: 600, close: 600 },
      { high: 604, low: 596, close: 598 },
    ];
    expect(summary(candles)).toEqual({ high: 604, low: 596, average: 599, change: -2 });
  });

  it("returns null without days", () => {
    expect(summary([])).toBeNull();
  });
});
