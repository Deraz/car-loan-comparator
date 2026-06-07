import type { Car } from "../types";

const KEY = "car-loan-comparator:cars:v1";

export function loadCars(): Car[] | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Car[]) : null;
  } catch {
    return null;
  }
}

export function saveCars(cars: Car[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(cars));
  } catch {
    /* ignore quota / unavailable storage */
  }
}
