import { RATES } from "../data/rates";
import { CASHBACK_RATE, INSURANCE_MIN, INSURANCE_MAX } from "../types";
import type { Band, DownPayment, Car } from "../types";

// Maps an integer term in years (1..10) to its rate band; values > 10 fall through to "8-10".
export function bandFor(years: number): Band {
  if (years <= 2) return "1-2";
  if (years <= 5) return "3-5";
  if (years <= 7) return "6-7";
  return "8-10";
}

export function lookupRate(downPayment: DownPayment, years: number, insurance: boolean): number {
  const band = RATES[downPayment][bandFor(years)];
  if (insurance && band.with !== null) return band.with;
  return band.without;
}

export interface LoanResult {
  rate: number;
  loan: number;
  profit: number;
  total: number;
  monthly: number;
  cashback: number;
  insurancePerYear: { min: number; max: number };
}

export function computeLoan(car: Car): LoanResult | null {
  if (car.price <= 0) return null;
  const rate = lookupRate(car.downPayment, car.years, car.insurance);
  const loan = car.price * (1 - car.downPayment / 100);
  const profit = loan * (rate / 100) * car.years;
  const total = loan + profit;
  const monthly = total / (car.years * 12);
  return {
    rate,
    loan,
    profit,
    total,
    monthly,
    cashback: loan * CASHBACK_RATE,
    // Insurance ranges are shown as whole EGP; other money fields stay as raw
    // floats for the UI's formatter to round at display time.
    insurancePerYear: {
      min: Math.round(car.price * INSURANCE_MIN),
      max: Math.round(car.price * INSURANCE_MAX),
    },
  };
}
