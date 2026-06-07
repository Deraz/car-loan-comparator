import { describe, it, expect } from "vitest";
import { formatEGP, formatPercent, formatRange } from "./format";

describe("formatting", () => {
  it("formats EGP with thousands separators and no decimals", () => {
    expect(formatEGP(1500000)).toBe("EGP 1,500,000");
    expect(formatEGP(28845.5)).toBe("EGP 28,846");
  });

  it("formats percent with two decimals", () => {
    expect(formatPercent(13.46)).toBe("13.46%");
  });

  it("formats an EGP range", () => {
    expect(formatRange(27000, 36000)).toBe("EGP 27,000 – 36,000");
  });
});
