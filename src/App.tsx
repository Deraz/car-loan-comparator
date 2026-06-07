import { useEffect, useRef, useState } from "react";
import type { Car } from "./types";
import { makeCar, updateCar, removeCar, bestDealId } from "./lib/cars";
import { loadCars, saveCars } from "./lib/storage";
import { decodeCars } from "./lib/share";
import { CarCard } from "./components/CarCard";
import { Toolbar } from "./components/Toolbar";

function initialCars(): Car[] {
  const shared = new URLSearchParams(window.location.search).get("c");
  if (shared) {
    const decoded = decodeCars(shared);
    if (decoded && decoded.length) return decoded;
  }
  const stored = loadCars();
  if (stored && stored.length) return stored;
  return [makeCar(), makeCar()];
}

export default function App() {
  const [cars, setCars] = useState<Car[]>(initialCars);
  const cardsRef = useRef<HTMLDivElement>(null);

  // If we arrived via a share link, persist the imported cars and strip the
  // ?c= param so a refresh uses the now-saved copy.
  useEffect(() => {
    const shared = new URLSearchParams(window.location.search).get("c");
    if (shared && decodeCars(shared)?.length) {
      saveCars(cars);
      window.history.replaceState({}, "", window.location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    saveCars(cars);
  }, [cars]);

  const best = bestDealId(cars);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Car Loan Comparator</h1>
          <p className="text-sm text-slate-500">
            Flat-rate financing · 5% cashback on the loan amount · figures in EGP
          </p>
        </header>

        <Toolbar
          cars={cars}
          cardsRef={cardsRef}
          onAdd={() => setCars((cs) => [...cs, makeCar()])}
        />

        <div
          ref={cardsRef}
          className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {cars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              isBest={car.id === best && cars.length > 1}
              onChange={(patch) => setCars((cs) => updateCar(cs, car.id, patch))}
              onRemove={() => setCars((cs) => removeCar(cs, car.id))}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
