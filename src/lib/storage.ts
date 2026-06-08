import type { Car, Note } from "../types";
import { sanitizeCars } from "./cars";
import { sanitizeNotes } from "./notes";

const KEY = "car-loan-comparator:cars:v1";
const NOTES_KEY = "car-loan-comparator:notes:v1";

export function loadCars(): Car[] | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const cars = sanitizeCars(parsed);
    return cars.length ? cars : null;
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

export function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    if (!raw) return [];
    return sanitizeNotes(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function saveNotes(notes: Note[]): void {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch {
    /* ignore quota / unavailable storage */
  }
}
