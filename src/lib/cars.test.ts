import { describe, it, expect } from "vitest";
import { makeCar, updateCar, isInsuranceAvailable, normalizeInsurance } from "./cars";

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
