import type { Car, DownPayment } from "../types";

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
