export type DownPayment = 30 | 40 | 50 | 60;
export type Band = "1-2" | "3-5" | "6-7" | "8-10";

export interface BandRate {
  without: number;        // flat annual profit rate, percent
  with: number | null;    // null = not offered (60% + obligatory insurance)
}

export interface Car {
  id: string;
  name: string;
  price: number;          // EGP, must be > 0 to compute
  downPayment: DownPayment;
  years: number;          // 1..10
  insurance: boolean;     // obligatory insurance toggle
}

export interface Note {
  id: string;
  title: string;
  description: string;
}

export const DOWN_PAYMENTS: DownPayment[] = [30, 40, 50, 60];
export const TERMS: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const CASHBACK_RATES = { default: 0.05, agc: 0.08, xtreme: 0.07 } as const;
export const INSURANCE_MIN = 0.018;
export const INSURANCE_MAX = 0.024;
