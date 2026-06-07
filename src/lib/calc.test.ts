import { describe, it, expect } from "vitest";
import { bandFor, lookupRate } from "./calc";

describe("bandFor", () => {
  it("maps years to the correct band", () => {
    expect(bandFor(1)).toBe("1-2");
    expect(bandFor(2)).toBe("1-2");
    expect(bandFor(3)).toBe("3-5");
    expect(bandFor(5)).toBe("3-5");
    expect(bandFor(6)).toBe("6-7");
    expect(bandFor(7)).toBe("6-7");
    expect(bandFor(8)).toBe("8-10");
    expect(bandFor(10)).toBe("8-10");
  });
});

describe("lookupRate", () => {
  it("returns the without-insurance rate when insurance is off", () => {
    expect(lookupRate(40, 4, false)).toBe(13.46);
  });

  it("returns the with-insurance rate when insurance is on and offered", () => {
    expect(lookupRate(40, 4, true)).toBe(12.81);
  });

  it("falls back to without-insurance rate at 60% (no with-insurance rate)", () => {
    expect(lookupRate(60, 4, true)).toBe(12.19);
    expect(lookupRate(60, 4, false)).toBe(12.19);
  });
});
