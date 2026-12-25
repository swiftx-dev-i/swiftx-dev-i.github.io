import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { changeSinceYesterday, dailyPoints, rateBefore, summary } from "@/features/rates/utils/days.js";

const history = [
  { at: Date.parse("2026-12-23T12:00:00+07:00"), k2b: 603, b2k: 615 },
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

describe("rateBefore", () => {
  it("returns the last rate before the time", () => {
    expect(rateBefore(history, "k2b", Date.parse("2026-12-25T00:00:00+07:00"))).toBe(600);
  });

  it("returns null when there is no older rate", () => {
    expect(rateBefore(history, "k2b", Date.parse("2026-12-01T00:00:00+07:00"))).toBeNull();
  });
});

describe("changeSinceYesterday", () => {
  it("compares today with the last rate of yesterday", () => {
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

describe("dailyPoints", () => {
  it("gives one point per day and ends with the current rate", () => {
    const points = dailyPoints(history, current, "k2b", 3);
    expect(points.map((point) => point.rate)).toEqual([603, 600, 598]);
    expect(points[2].label).toBe("Today");
  });
});

describe("summary", () => {
  it("finds high, low, average and change", () => {
    const points = [{ rate: 603 }, { rate: 600 }, { rate: 598 }];
    expect(summary(points)).toEqual({ high: 603, low: 598, average: 600, change: -5 });
  });

  it("returns null when every day is empty", () => {
    expect(summary([{ rate: null }])).toBeNull();
  });
});
