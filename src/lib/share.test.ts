import { describe, it, expect } from "vitest";
import { encodeCars, decodeCars } from "./share";
import type { Car } from "../types";

const cars: Car[] = [
  { id: "a", name: "بي إم دبليو", price: 1_500_000, downPayment: 40, years: 4, insurance: true },
  { id: "b", name: "Audi A4", price: 1_650_000, downPayment: 50, years: 5, insurance: false },
];

describe("share encoding", () => {
  it("round-trips cars (including unicode names) through a URL-safe string", () => {
    const encoded = encodeCars(cars);
    expect(encoded).not.toMatch(/[+/=]/); // URL-safe, no padding
    expect(decodeCars(encoded)).toEqual(cars);
  });

  it("returns null for invalid input", () => {
    expect(decodeCars("???")).toBeNull();
    expect(decodeCars("")).toBeNull();
  });
});
