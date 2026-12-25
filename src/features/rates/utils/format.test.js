import { describe, expect, it } from "vitest";
import { perBaht, sayChange, sayRate } from "@/features/rates/utils/format.js";

describe("format", () => {
  it("shows rates", () => {
    expect(sayRate(598)).toBe("598");
    expect(sayRate(598.25)).toBe("598.3");
    expect(sayRate(null)).toBe("–");
  });

  it("shows kyat for 1 baht", () => {
    expect(perBaht(598)).toBe("1 B = 167 Ks");
    expect(perBaht(null)).toBe("");
  });

  it("shows changes with a sign", () => {
    expect(sayChange(10)).toBe("+10");
    expect(sayChange(-2)).toBe("-2");
    expect(sayChange(0)).toBe("0");
  });
});
