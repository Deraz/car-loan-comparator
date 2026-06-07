import type { Band, BandRate, DownPayment } from "../types";

export const RATES: Record<DownPayment, Record<Band, BandRate>> = {
  30: {
    "1-2": { without: 15.76, with: 15.09 },
    "3-5": { without: 14.96, with: 14.29 },
    "6-7": { without: 16.03, with: 15.29 },
    "8-10": { without: 17.11, with: 16.31 },
  },
  40: {
    "1-2": { without: 14.86, with: 14.18 },
    "3-5": { without: 13.46, with: 12.81 },
    "6-7": { without: 14.38, with: 13.67 },
    "8-10": { without: 15.32, with: 14.54 },
  },
  50: {
    "1-2": { without: 14.35, with: 13.69 },
    "3-5": { without: 12.97, with: 12.32 },
    "6-7": { without: 13.84, with: 13.13 },
    "8-10": { without: 14.74, with: 13.97 },
  },
  60: {
    "1-2": { without: 13.55, with: null },
    "3-5": { without: 12.19, with: null },
    "6-7": { without: 12.98, with: null },
    "8-10": { without: 13.81, with: null },
  },
};
