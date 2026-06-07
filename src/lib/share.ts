import type { Car } from "../types";
import { sanitizeCars } from "./cars";

// base64url of UTF-8 JSON
export function encodeCars(cars: Car[]): string {
  const json = JSON.stringify(cars);
  const b64 = btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeCars(value: string): Car[] | null {
  if (!value) return null;
  try {
    const b64 = value.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(escape(atob(b64)));
    const parsed = JSON.parse(json);
    const cars = sanitizeCars(parsed);
    return cars.length ? cars : null;
  } catch {
    return null;
  }
}
