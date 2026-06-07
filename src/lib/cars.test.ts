import { describe, it, expect } from "vitest";
import { makeCar, updateCar, isInsuranceAvailable, normalizeInsurance, bestDealId, sanitizeCars } from "./cars";
import type { Car } from "../types";

describe("car helpers", () => {
  it("makeCar produces a valid default with a unique id", () => {
    const a = makeCar();
    const b = makeCar();
    expect(a.id).not.toBe(b.id);
    expect(a.price).toBeGreaterThan(0);
    expect(a.downPayment).toBe(40);
    expect(a.years).toBe(4);
    expect(a.insurance).toBe(false);
  });

  it("updateCar replaces fields by id only", () => {
    const cars = [makeCar(), makeCar()];
    const updated = updateCar(cars, cars[0].id, { price: 999 });
    expect(updated[0].price).toBe(999);
    expect(updated[1]).toBe(cars[1]);
  });

  it("insurance is unavailable at 60% down payment", () => {
    expect(isInsuranceAvailable(40)).toBe(true);
    expect(isInsuranceAvailable(60)).toBe(false);
  });

  it("normalizeInsurance forces insurance off at 60%", () => {
    expect(normalizeInsurance({ ...makeCar(), downPayment: 60, insurance: true }).insurance).toBe(false);
    expect(normalizeInsurance({ ...makeCar(), downPayment: 40, insurance: true }).insurance).toBe(true);
  });
});

describe("bestDealId", () => {
  it("returns the id of the car with the lowest valid monthly installment", () => {
    const cheap: Car = { id: "cheap", name: "", price: 1_000_000, downPayment: 60, years: 5, insurance: false };
    const pricey: Car = { id: "pricey", name: "", price: 2_000_000, downPayment: 30, years: 9, insurance: false };
    expect(bestDealId([pricey, cheap])).toBe("cheap");
  });

  it("ignores cars with invalid prices and returns null when none are valid", () => {
    const bad: Car = { id: "bad", name: "", price: 0, downPayment: 40, years: 4, insurance: false };
    expect(bestDealId([bad])).toBeNull();
  });
});

describe("sanitizeCars", () => {
  const good = { id: "a", name: "BMW", price: 1_500_000, downPayment: 40, years: 4, insurance: false };

  it("keeps a valid car unchanged", () => {
    expect(sanitizeCars([good])).toEqual([good]);
  });

  it("returns [] for non-array input", () => {
    expect(sanitizeCars(null)).toEqual([]);
    expect(sanitizeCars("nope")).toEqual([]);
    expect(sanitizeCars({})).toEqual([]);
  });

  it("drops elements with an invalid down payment", () => {
    expect(sanitizeCars([{ ...good, downPayment: 99 }])).toEqual([]);
  });

  it("drops elements with non-finite or negative price", () => {
    expect(sanitizeCars([{ ...good, price: NaN }])).toEqual([]);
    expect(sanitizeCars([{ ...good, price: -1 }])).toEqual([]);
    expect(sanitizeCars([{ ...good, price: "x" }])).toEqual([]);
  });

  it("clamps years to the 1..10 integer range", () => {
    expect(sanitizeCars([{ ...good, years: 0 }])[0].years).toBe(1);
    expect(sanitizeCars([{ ...good, years: 99 }])[0].years).toBe(10);
    expect(sanitizeCars([{ ...good, years: 4.7 }])[0].years).toBe(5);
  });

  it("coerces missing/invalid name, id, insurance", () => {
    const r = sanitizeCars([{ price: 1000, downPayment: 40, years: 3 }])[0];
    expect(r.name).toBe("");
    expect(typeof r.id).toBe("string");
    expect(r.id.length).toBeGreaterThan(0);
    expect(r.insurance).toBe(false);
  });

  it("forces insurance off at 60% (applies normalizeInsurance)", () => {
    expect(sanitizeCars([{ ...good, downPayment: 60, insurance: true }])[0].insurance).toBe(false);
  });

  it("keeps valid elements and drops invalid ones in a mixed array", () => {
    const out = sanitizeCars([good, { ...good, downPayment: 99 }, { ...good, id: "b" }]);
    expect(out.map((c) => c.id)).toEqual(["a", "b"]);
  });
});
