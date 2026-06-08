import type { Car, Note } from "../types";
import { sanitizeCars } from "./cars";
import { sanitizeNotes } from "./notes";

// base64url of UTF-8 JSON
function encodeJson(value: unknown): string {
  const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(value))));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeJson(value: string): unknown {
  const b64 = value.replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(decodeURIComponent(escape(atob(b64))));
}

export function encodeCars(cars: Car[]): string {
  return encodeJson(cars);
}

export function decodeCars(value: string): Car[] | null {
  if (!value) return null;
  try {
    const cars = sanitizeCars(decodeJson(value));
    return cars.length ? cars : null;
  } catch {
    return null;
  }
}

export function encodeNotes(notes: Note[]): string {
  return encodeJson(notes);
}

export function decodeNotes(value: string): Note[] | null {
  if (!value) return null;
  try {
    const notes = sanitizeNotes(decodeJson(value));
    return notes.length ? notes : null;
  } catch {
    return null;
  }
}
