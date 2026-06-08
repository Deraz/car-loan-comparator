import { describe, it, expect, beforeEach } from "vitest";
import { loadCars, saveCars, loadNotes, saveNotes } from "./storage";
import type { Car, Note } from "../types";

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

describe("notes storage", () => {
  beforeEach(() => localStorage.clear());

  const notes: Note[] = [{ id: "n1", title: "Budget", description: "Max 1.5M" }];

  it("returns [] when nothing is stored", () => {
    expect(loadNotes()).toEqual([]);
  });

  it("round-trips notes through localStorage", () => {
    saveNotes(notes);
    expect(loadNotes()).toEqual(notes);
  });

  it("returns [] on corrupt data", () => {
    localStorage.setItem("car-loan-comparator:notes:v1", "not json");
    expect(loadNotes()).toEqual([]);
  });

  it("sanitizes malformed note elements when loading", () => {
    localStorage.setItem(
      "car-loan-comparator:notes:v1",
      JSON.stringify([{ id: "n1", title: "ok", description: "d" }, 42, null]),
    );
    expect(loadNotes()).toEqual([{ id: "n1", title: "ok", description: "d" }]);
  });
});
