import { describe, expect, it } from "vitest";
import { dayKey, sayDay, startOfDay } from "@/features/rates/utils/days.js";

describe("days", () => {
  it("uses the Bangkok day, not the UTC day", () => {
    const halfPastMidnight = Date.parse("2026-12-26T00:30:00+07:00");
    expect(dayKey(halfPastMidnight)).toBe("2026-12-26");
    expect(startOfDay(halfPastMidnight)).toBe(Date.parse("2026-12-26T00:00:00+07:00"));
  });

  it("writes a short day", () => {
    expect(sayDay("2026-12-25")).toBe("Dec 25");
  });
});
