import { describe, it, expect } from "vitest";
import { makeCar, updateCar, isInsuranceAvailable, normalizeInsurance, bestDealId } from "./cars";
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
