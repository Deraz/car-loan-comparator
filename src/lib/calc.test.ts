import { describe, it, expect } from "vitest";
import { bandFor, lookupRate, computeLoan } from "./calc";
import type { Car } from "../types";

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

const baseCar: Car = {
  id: "x",
  name: "Test",
  price: 1_500_000,
  downPayment: 40,
  years: 4,
  insurance: false,
};

describe("computeLoan", () => {
  it("computes the flat-rate result for a known car", () => {
    const r = computeLoan(baseCar)!;
    expect(r.rate).toBe(13.46);
    expect(r.loan).toBe(900_000);
    expect(r.profit).toBeCloseTo(484_560, 2);
    expect(r.total).toBeCloseTo(1_384_560, 2);
    expect(r.monthly).toBeCloseTo(28_845, 2);
    expect(r.downPaymentValue).toBe(600_000);
    expect(r.cashbacks.default).toBeCloseTo(45_000, 2);
    expect(r.cashbacks.agc).toBeCloseTo(72_000, 2);
    expect(r.cashbacks.xtreme).toBeCloseTo(63_000, 2);
    expect(r.insurancePerYear.min).toBe(27_000);
    expect(r.insurancePerYear.max).toBe(36_000);
  });

  it("returns null for non-positive price", () => {
    expect(computeLoan({ ...baseCar, price: 0 })).toBeNull();
    expect(computeLoan({ ...baseCar, price: -5 })).toBeNull();
  });

  it("uses the with-insurance rate when toggled", () => {
    const r = computeLoan({ ...baseCar, insurance: true })!;
    expect(r.rate).toBe(12.81);
  });
});
