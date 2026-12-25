import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { dailyCandles, movingAverage } from "@/features/rates/utils/candles.js";

function entry(at, k2b, b2k = null) {
  return { at: Date.parse(at), k2b, b2k };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-25T18:30:00+07:00"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("dailyCandles", () => {
  it("opens at yesterday's close and keeps the day's high and low", () => {
    const history = [
      entry("2026-12-24T12:00:00+07:00", 600),
      entry("2026-12-25T09:00:00+07:00", 604),
      entry("2026-12-25T17:45:00+07:00", 596),
    ];
    expect(dailyCandles(history, { k2b: 598 }, "k2b")).toEqual([
      { time: "2026-12-24", open: 600, high: 600, low: 600, close: 600 },
      { time: "2026-12-25", open: 600, high: 604, low: 596, close: 598 },
    ]);
  });

  it("repeats the last rate on a day with no change", () => {
    const candles = dailyCandles([entry("2026-12-23T12:00:00+07:00", 603)], { k2b: 598 }, "k2b");
    expect(candles[1]).toEqual({ time: "2026-12-24", open: 603, high: 603, low: 603, close: 603 });
    expect(candles).toHaveLength(3);
  });

  it("puts a rate from just after midnight in Bangkok on the new day", () => {
    const history = [entry("2026-12-24T23:59:00+07:00", 600), entry("2026-12-25T00:01:00+07:00", 610)];
    const candles = dailyCandles(history, null, "k2b");
    expect(candles.map((candle) => candle.close)).toEqual([600, 610]);
  });

  it("skips entries without this rate", () => {
    const candles = dailyCandles([entry("2026-12-25T09:00:00+07:00", null, 605)], { k2b: 598 }, "k2b");
    expect(candles).toEqual([{ time: "2026-12-25", open: 598, high: 598, low: 598, close: 598 }]);
  });

  it("is empty without any rate", () => {
    expect(dailyCandles([], null, "k2b")).toEqual([]);
  });
});

describe("movingAverage", () => {
  it("starts when enough days exist", () => {
    const candles = [600, 610, 620].map((close, index) => ({ time: `day ${index}`, close }));
    expect(movingAverage(candles, 2)).toEqual([
      { time: "day 1", value: 605 },
      { time: "day 2", value: 615 },
    ]);
    expect(movingAverage(candles, 7)).toEqual([]);
  });
});
