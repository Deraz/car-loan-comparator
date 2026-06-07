import type { Car, DownPayment } from "../types";
import { DOWN_PAYMENTS } from "../types";
import { computeLoan } from "./calc";

export function makeCar(): Car {
  return {
    id: crypto.randomUUID(),
    name: "",
    price: 1_000_000,
    downPayment: 40,
    years: 4,
    insurance: false,
  };
}

export function isInsuranceAvailable(downPayment: DownPayment): boolean {
  return downPayment !== 60;
}

export function normalizeInsurance(car: Car): Car {
  if (!isInsuranceAvailable(car.downPayment) && car.insurance) {
    return { ...car, insurance: false };
  }
  return car;
}

export function updateCar(cars: Car[], id: string, patch: Partial<Car>): Car[] {
  return cars.map((c) => (c.id === id ? normalizeInsurance({ ...c, ...patch }) : c));
}

export function removeCar(cars: Car[], id: string): Car[] {
  return cars.filter((c) => c.id !== id);
}

export function bestDealId(cars: Car[]): string | null {
  let bestId: string | null = null;
  let bestMonthly = Infinity;
  for (const car of cars) {
    const r = computeLoan(car);
    if (r && r.monthly < bestMonthly) {
      bestMonthly = r.monthly;
      bestId = car.id;
    }
  }
  return bestId;
}

export function sanitizeCars(value: unknown): Car[] {
  if (!Array.isArray(value)) return [];
  const result: Car[] = [];
  for (const item of value) {
    const car = sanitizeCar(item);
    if (car) result.push(car);
  }
  return result;
}

function sanitizeCar(item: unknown): Car | null {
  if (typeof item !== "object" || item === null) return null;
  const o = item as Record<string, unknown>;

  const downPayment = Number(o.downPayment);
  if (!DOWN_PAYMENTS.includes(downPayment as DownPayment)) return null;

  const price = Number(o.price);
  if (!Number.isFinite(price) || price < 0) return null;

  const yearsRaw = Number(o.years);
  if (!Number.isFinite(yearsRaw)) return null;
  const years = Math.min(10, Math.max(1, Math.round(yearsRaw)));

  const name = typeof o.name === "string" ? o.name : "";
  const id = typeof o.id === "string" && o.id.length > 0 ? o.id : crypto.randomUUID();
  const insurance = typeof o.insurance === "boolean" ? o.insurance : false;

  return normalizeInsurance({ id, name, price, downPayment: downPayment as DownPayment, years, insurance });
}
