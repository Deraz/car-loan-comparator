import { describe, it, expect, beforeEach } from "vitest";
import { loadCars, saveCars } from "./storage";
import type { Car } from "../types";

const cars: Car[] = [
  { id: "a", name: "BMW", price: 1_500_000, downPayment: 40, years: 4, insurance: false },
];

describe("storage", () => {
  beforeEach(() => localStorage.clear());

  it("returns null when nothing is stored", () => {
    expect(loadCars()).toBeNull();
  });

  it("round-trips cars through localStorage", () => {
    saveCars(cars);
    expect(loadCars()).toEqual(cars);
  });

  it("returns null on corrupt data", () => {
    localStorage.setItem("car-loan-comparator:cars:v1", "not json");
    expect(loadCars()).toBeNull();
  });

  it("drops malformed elements when loading", () => {
    localStorage.setItem(
      "car-loan-comparator:cars:v1",
      JSON.stringify([{ id: "a", name: "ok", price: 1000, downPayment: 40, years: 4, insurance: false },
                      { id: "b", name: "bad", price: 1000, downPayment: 99, years: 4, insurance: false }]),
    );
    expect(loadCars()).toHaveLength(1);
  });
});
