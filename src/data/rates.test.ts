import { describe, it, expect } from "vitest";
import { RATES } from "./rates";

describe("RATES table", () => {
  it("has all four down-payment rows", () => {
    expect(Object.keys(RATES).map(Number).sort((a, b) => a - b)).toEqual([30, 40, 50, 60]);
  });

  it("matches known sheet cells", () => {
    expect(RATES[40]["3-5"].without).toBe(13.46);
    expect(RATES[40]["3-5"].with).toBe(12.81);
    expect(RATES[30]["8-10"].without).toBe(17.11);
    expect(RATES[50]["8-10"].with).toBe(13.97);
  });

  it("has no 'with insurance' rate at 60% down payment", () => {
    expect(RATES[60]["1-2"].with).toBeNull();
    expect(RATES[60]["8-10"].with).toBeNull();
    expect(RATES[60]["3-5"].without).toBe(12.19);
  });
});
