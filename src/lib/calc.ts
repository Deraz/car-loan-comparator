import type { Band } from "../types";

export function bandFor(years: number): Band {
  if (years <= 2) return "1-2";
  if (years <= 5) return "3-5";
  if (years <= 7) return "6-7";
  return "8-10";
}
