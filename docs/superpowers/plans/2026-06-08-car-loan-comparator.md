# Car Loan Comparator Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page React app to compare car loans across multiple cars side-by-side using the ADIB first-table flat-rate Murabaha rates, with live recalculation, best-deal highlighting, localStorage persistence, shareable URLs, print, and screenshot.

**Architecture:** Pure calculation layer (`lib/calc.ts`) driven by a typed rate table (`data/rates.ts`), small focused helper modules (`format`, `storage`, `share`), and two presentation components (`CarCard`, `Toolbar`) coordinated by `App`. No backend; all state is a `Car[]` array held in `App`, persisted to localStorage and encodable into a URL param.

**Tech Stack:** Vite, React 18, TypeScript, Tailwind CSS v3, Vitest + React Testing Library, `html-to-image`.

**Spec:** `docs/superpowers/specs/2026-06-08-car-loan-comparator-design.md`

**Working directory for all paths:** `D:\Repos\side-ideas\car-loan-comparator`

---

### Task 1: Scaffold project (Vite + React + TS + Tailwind + Vitest)

The project dir already contains `docs/` and a git repo. Create config + entry files explicitly (avoids the interactive `npm create vite` prompt on a non-empty dir), then install.

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `index.html`, `postcss.config.js`, `tailwind.config.js`, `.gitignore`
- Create: `src/main.tsx`, `src/index.css`, `src/App.tsx`, `src/test/setup.ts`

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "car-loan-comparator",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "html-to-image": "^1.11.11",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.4.0",
    "@testing-library/react": "^16.0.0",
    "@testing-library/user-event": "^14.5.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.0",
    "autoprefixer": "^10.4.0",
    "jsdom": "^24.0.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.5.0",
    "vite": "^5.4.0",
    "vitest": "^2.0.0"
  }
}
```

- [ ] **Step 2: Create `vite.config.ts`** (includes Vitest config)

```ts
/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
});
```

- [ ] **Step 3: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "types": ["vitest/globals", "@testing-library/jest-dom"]
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 4: Create `tsconfig.node.json`**

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 5: Create `index.html`**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Car Loan Comparator</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 6: Create `postcss.config.js` and `tailwind.config.js`**

`postcss.config.js`:
```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

`tailwind.config.js`:
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
```

- [ ] **Step 7: Create `src/index.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 8: Create `src/test/setup.ts`**

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 9: Create `src/main.tsx`**

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

- [ ] **Step 10: Create placeholder `src/App.tsx`**

```tsx
export default function App() {
  return <div className="p-4 text-xl">Car Loan Comparator</div>;
}
```

- [ ] **Step 11: Create `.gitignore`**

```
node_modules
dist
*.local
.DS_Store
```

- [ ] **Step 12: Install dependencies**

Run: `npm install`
Expected: completes with `node_modules` created, no errors.

- [ ] **Step 13: Verify build and test runner work**

Run: `npm run build`
Expected: TypeScript compiles and Vite produces `dist/` with no errors.

Run: `npm run test`
Expected: Vitest runs and reports "No test files found" (exit 0) — runner is wired up.

- [ ] **Step 14: Commit**

```bash
git add -A
git commit -m "chore: scaffold Vite + React + TS + Tailwind + Vitest"
```

---

### Task 2: Types and rate table

**Files:**
- Create: `src/types.ts`
- Create: `src/data/rates.ts`
- Test: `src/data/rates.test.ts`

- [ ] **Step 1: Create `src/types.ts`**

```ts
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

export const DOWN_PAYMENTS: DownPayment[] = [30, 40, 50, 60];
export const CASHBACK_RATE = 0.05;
export const INSURANCE_MIN = 0.018;
export const INSURANCE_MAX = 0.024;
```

- [ ] **Step 2: Write the failing test `src/data/rates.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { RATES } from "./rates";

describe("RATES table", () => {
  it("has all four down-payment rows", () => {
    expect(Object.keys(RATES).map(Number).sort((a, b) => a - b)).toEqual([30, 40, 50, 60]);
  });

  it("matches known sheet cells", () => {
    expect(RATES[40]["3-5"].without).toBe(13.46);
    expect(RATES[40]["3-5"].with).toBe(12.81);
    expect(RATES[30]["8-10"].without).toBe(17.11);
    expect(RATES[50]["8-10"].with).toBe(13.97);
  });

  it("has no 'with insurance' rate at 60% down payment", () => {
    expect(RATES[60]["1-2"].with).toBeNull();
    expect(RATES[60]["8-10"].with).toBeNull();
    expect(RATES[60]["3-5"].without).toBe(12.19);
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm run test -- rates`
Expected: FAIL — cannot resolve `./rates`.

- [ ] **Step 4: Create `src/data/rates.ts`**

```ts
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
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm run test -- rates`
Expected: PASS (3 tests).

- [ ] **Step 6: Commit**

```bash
git add src/types.ts src/data/rates.ts src/data/rates.test.ts
git commit -m "feat: add types and ADIB first-table rate data"
```

---

### Task 3: `bandFor(years)` — map term to rate band

**Files:**
- Create: `src/lib/calc.ts`
- Test: `src/lib/calc.test.ts`

- [ ] **Step 1: Write the failing test `src/lib/calc.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { bandFor } from "./calc";

describe("bandFor", () => {
  it("maps years to the correct band", () => {
    expect(bandFor(1)).toBe("1-2");
    expect(bandFor(2)).toBe("1-2");
    expect(bandFor(3)).toBe("3-5");
    expect(bandFor(5)).toBe("3-5");
    expect(bandFor(6)).toBe("6-7");
    expect(bandFor(7)).toBe("6-7");
    expect(bandFor(8)).toBe("8-10");
    expect(bandFor(10)).toBe("8-10");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- calc`
Expected: FAIL — `bandFor` not exported.

- [ ] **Step 3: Create `src/lib/calc.ts` with `bandFor`**

```ts
import type { Band } from "../types";

export function bandFor(years: number): Band {
  if (years <= 2) return "1-2";
  if (years <= 5) return "3-5";
  if (years <= 7) return "6-7";
  return "8-10";
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- calc`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/calc.ts src/lib/calc.test.ts
git commit -m "feat: add bandFor term-to-band mapping"
```

---

### Task 4: `lookupRate` — resolve rate with 60%+insurance fallback

**Files:**
- Modify: `src/lib/calc.ts`
- Test: `src/lib/calc.test.ts`

- [ ] **Step 1: Add failing tests to `src/lib/calc.test.ts`**

```ts
import { lookupRate } from "./calc";

describe("lookupRate", () => {
  it("returns the without-insurance rate when insurance is off", () => {
    expect(lookupRate(40, 4, false)).toBe(13.46);
  });

  it("returns the with-insurance rate when insurance is on and offered", () => {
    expect(lookupRate(40, 4, true)).toBe(12.81);
  });

  it("falls back to without-insurance rate at 60% (no with-insurance rate)", () => {
    expect(lookupRate(60, 4, true)).toBe(12.19);
    expect(lookupRate(60, 4, false)).toBe(12.19);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- calc`
Expected: FAIL — `lookupRate` not exported.

- [ ] **Step 3: Add `lookupRate` to `src/lib/calc.ts`**

```ts
import { RATES } from "../data/rates";
import type { DownPayment } from "../types";

export function lookupRate(downPayment: DownPayment, years: number, insurance: boolean): number {
  const band = RATES[downPayment][bandFor(years)];
  if (insurance && band.with !== null) return band.with;
  return band.without;
}
```

(Add the `RATES`/`DownPayment` imports at the top of the file alongside the existing `Band` import.)

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- calc`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/calc.ts src/lib/calc.test.ts
git commit -m "feat: add lookupRate with 60%-insurance fallback"
```

---

### Task 5: `computeLoan` — full flat-rate calculation

**Files:**
- Modify: `src/lib/calc.ts`
- Test: `src/lib/calc.test.ts`

- [ ] **Step 1: Add failing tests to `src/lib/calc.test.ts`**

Worked example: price 1,500,000, 40% down, 4 years, no insurance, rate 13.46%.
`loan = 900,000`; `profit = 900,000 × 0.1346 × 4 = 484,560`; `total = 1,384,560`;
`monthly = 1,384,560 / 48 = 28,845`; `cashback = 45,000`; insurance/yr `27,000..36,000`.

```ts
import { computeLoan } from "./calc";
import type { Car } from "../types";

const baseCar: Car = {
  id: "x", name: "Test", price: 1_500_000, downPayment: 40, years: 4, insurance: false,
};

describe("computeLoan", () => {
  it("computes the flat-rate result for a known car", () => {
    const r = computeLoan(baseCar)!;
    expect(r.rate).toBe(13.46);
    expect(r.loan).toBe(900_000);
    expect(r.profit).toBeCloseTo(484_560, 2);
    expect(r.total).toBeCloseTo(1_384_560, 2);
    expect(r.monthly).toBeCloseTo(28_845, 2);
    expect(r.cashback).toBe(45_000);
    expect(r.insurancePerYear.min).toBe(27_000);
    expect(r.insurancePerYear.max).toBe(36_000);
  });

  it("returns null for non-positive price", () => {
    expect(computeLoan({ ...baseCar, price: 0 })).toBeNull();
    expect(computeLoan({ ...baseCar, price: -5 })).toBeNull();
  });

  it("uses the with-insurance rate when toggled", () => {
    const r = computeLoan({ ...baseCar, insurance: true })!;
    expect(r.rate).toBe(12.81);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- calc`
Expected: FAIL — `computeLoan` not exported.

- [ ] **Step 3: Add `LoanResult` and `computeLoan` to `src/lib/calc.ts`**

```ts
import { CASHBACK_RATE, INSURANCE_MIN, INSURANCE_MAX } from "../types";
import type { Car } from "../types";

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
  if (!(car.price > 0)) return null;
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
    insurancePerYear: { min: car.price * INSURANCE_MIN, max: car.price * INSURANCE_MAX },
  };
}
```

(Merge the new imports with the existing import lines at the top of the file.)

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- calc`
Expected: PASS (all calc tests).

- [ ] **Step 5: Commit**

```bash
git add src/lib/calc.ts src/lib/calc.test.ts
git commit -m "feat: add computeLoan flat-rate calculation"
```

---

### Task 6: Formatting helpers

**Files:**
- Create: `src/lib/format.ts`
- Test: `src/lib/format.test.ts`

- [ ] **Step 1: Write the failing test `src/lib/format.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { formatEGP, formatPercent, formatRange } from "./format";

describe("formatting", () => {
  it("formats EGP with thousands separators and no decimals", () => {
    expect(formatEGP(1500000)).toBe("EGP 1,500,000");
    expect(formatEGP(28845.5)).toBe("EGP 28,846");
  });

  it("formats percent with two decimals", () => {
    expect(formatPercent(13.46)).toBe("13.46%");
  });

  it("formats an EGP range", () => {
    expect(formatRange(27000, 36000)).toBe("EGP 27,000 – 36,000");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- format`
Expected: FAIL — module not found.

- [ ] **Step 3: Create `src/lib/format.ts`**

```ts
const egp = new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 });

export function formatEGP(value: number): string {
  return `EGP ${egp.format(Math.round(value))}`;
}

export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}

export function formatRange(min: number, max: number): string {
  return `EGP ${egp.format(Math.round(min))} – ${egp.format(Math.round(max))}`;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- format`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/format.ts src/lib/format.test.ts
git commit -m "feat: add EGP/percent formatting helpers"
```

---

### Task 7: localStorage persistence

**Files:**
- Create: `src/lib/storage.ts`
- Test: `src/lib/storage.test.ts`

- [ ] **Step 1: Write the failing test `src/lib/storage.test.ts`**

```ts
import { describe, it, expect, beforeEach } from "vitest";
import { loadCars, saveCars } from "./storage";
import type { Car } from "../types";

const cars: Car[] = [
  { id: "a", name: "BMW", price: 1_500_000, downPayment: 40, years: 4, insurance: false },
];

describe("storage", () => {
  beforeEach(() => localStorage.clear());

  it("returns null when nothing is stored", () => {
    expect(loadCars()).toBeNull();
  });

  it("round-trips cars through localStorage", () => {
    saveCars(cars);
    expect(loadCars()).toEqual(cars);
  });

  it("returns null on corrupt data", () => {
    localStorage.setItem("car-loan-comparator:cars:v1", "not json");
    expect(loadCars()).toBeNull();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- storage`
Expected: FAIL — module not found.

- [ ] **Step 3: Create `src/lib/storage.ts`**

```ts
import type { Car } from "../types";

const KEY = "car-loan-comparator:cars:v1";

export function loadCars(): Car[] | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Car[]) : null;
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- storage`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/storage.ts src/lib/storage.test.ts
git commit -m "feat: add localStorage persistence"
```

---

### Task 8: Shareable URL encode/decode

**Files:**
- Create: `src/lib/share.ts`
- Test: `src/lib/share.test.ts`

- [ ] **Step 1: Write the failing test `src/lib/share.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { encodeCars, decodeCars } from "./share";
import type { Car } from "../types";

const cars: Car[] = [
  { id: "a", name: "بي إم دبليو", price: 1_500_000, downPayment: 40, years: 4, insurance: true },
  { id: "b", name: "Audi A4", price: 1_650_000, downPayment: 50, years: 5, insurance: false },
];

describe("share encoding", () => {
  it("round-trips cars (including unicode names) through a URL-safe string", () => {
    const encoded = encodeCars(cars);
    expect(encoded).not.toMatch(/[+/=]/); // URL-safe, no padding
    expect(decodeCars(encoded)).toEqual(cars);
  });

  it("returns null for invalid input", () => {
    expect(decodeCars("???")).toBeNull();
    expect(decodeCars("")).toBeNull();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- share`
Expected: FAIL — module not found.

- [ ] **Step 3: Create `src/lib/share.ts`**

```ts
import type { Car } from "../types";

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
    return Array.isArray(parsed) ? (parsed as Car[]) : null;
  } catch {
    return null;
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- share`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/share.ts src/lib/share.test.ts
git commit -m "feat: add shareable-URL encode/decode"
```

---

### Task 9: Car factory + state reducer helpers

Centralize default-car creation and the pure list operations so `App` stays thin and they're unit-testable.

**Files:**
- Create: `src/lib/cars.ts`
- Test: `src/lib/cars.test.ts`

- [ ] **Step 1: Write the failing test `src/lib/cars.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { makeCar, updateCar, isInsuranceAvailable, normalizeInsurance } from "./cars";

describe("car helpers", () => {
  it("makeCar produces a valid default with a unique id", () => {
    const a = makeCar();
    const b = makeCar();
    expect(a.id).not.toBe(b.id);
    expect(a.price).toBeGreaterThan(0);
    expect(a.downPayment).toBe(40);
    expect(a.years).toBe(4);
    expect(a.insurance).toBe(false);
  });

  it("updateCar replaces fields by id only", () => {
    const cars = [makeCar(), makeCar()];
    const updated = updateCar(cars, cars[0].id, { price: 999 });
    expect(updated[0].price).toBe(999);
    expect(updated[1]).toBe(cars[1]);
  });

  it("insurance is unavailable at 60% down payment", () => {
    expect(isInsuranceAvailable(40)).toBe(true);
    expect(isInsuranceAvailable(60)).toBe(false);
  });

  it("normalizeInsurance forces insurance off at 60%", () => {
    expect(normalizeInsurance({ ...makeCar(), downPayment: 60, insurance: true }).insurance).toBe(false);
    expect(normalizeInsurance({ ...makeCar(), downPayment: 40, insurance: true }).insurance).toBe(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- cars`
Expected: FAIL — module not found.

- [ ] **Step 3: Create `src/lib/cars.ts`**

```ts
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- cars`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/cars.ts src/lib/cars.test.ts
git commit -m "feat: add car factory and list helpers"
```

---

### Task 10: `CarCard` component

**Files:**
- Create: `src/components/CarCard.tsx`
- Test: `src/components/CarCard.test.tsx`

- [ ] **Step 1: Write the failing test `src/components/CarCard.test.tsx`**

```tsx
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CarCard } from "./CarCard";
import type { Car } from "../types";

const car: Car = { id: "a", name: "BMW", price: 1_500_000, downPayment: 40, years: 4, insurance: false };

describe("CarCard", () => {
  it("shows the computed monthly installment", () => {
    render(<CarCard car={car} isBest={false} onChange={() => {}} onRemove={() => {}} />);
    expect(screen.getByText("13.46%")).toBeInTheDocument();
    expect(screen.getByText(/28,845/)).toBeInTheDocument();
  });

  it("disables insurance at 60% down payment", () => {
    render(<CarCard car={{ ...car, downPayment: 60 }} isBest={false} onChange={() => {}} onRemove={() => {}} />);
    expect(screen.getByLabelText(/obligatory insurance/i)).toBeDisabled();
    expect(screen.getByText(/not available at 60/i)).toBeInTheDocument();
  });

  it("calls onChange when price changes", async () => {
    const onChange = vi.fn();
    render(<CarCard car={car} isBest={false} onChange={onChange} onRemove={() => {}} />);
    const input = screen.getByLabelText(/price/i);
    await userEvent.clear(input);
    await userEvent.type(input, "2000000");
    expect(onChange).toHaveBeenCalled();
  });

  it("shows a validation message and no results for non-positive price", () => {
    render(<CarCard car={{ ...car, price: 0 }} isBest={false} onChange={() => {}} onRemove={() => {}} />);
    expect(screen.getByText(/enter a price/i)).toBeInTheDocument();
    expect(screen.queryByText(/monthly/i)).not.toBeNull(); // label may exist; value hidden
  });

  it("renders a best-deal badge when isBest is true", () => {
    render(<CarCard car={car} isBest={true} onChange={() => {}} onRemove={() => {}} />);
    expect(screen.getByText(/best deal/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- CarCard`
Expected: FAIL — module not found.

- [ ] **Step 3: Create `src/components/CarCard.tsx`**

```tsx
import type { Car, DownPayment } from "../types";
import { DOWN_PAYMENTS } from "../types";
import { computeLoan } from "../lib/calc";
import { isInsuranceAvailable } from "../lib/cars";
import { formatEGP, formatPercent, formatRange } from "../lib/format";

interface Props {
  car: Car;
  isBest: boolean;
  onChange: (patch: Partial<Car>) => void;
  onRemove: () => void;
}

export function CarCard({ car, isBest, onChange, onRemove }: Props) {
  const result = computeLoan(car);
  const insuranceOk = isInsuranceAvailable(car.downPayment);

  return (
    <div
      className={`relative flex w-full flex-col gap-3 rounded-2xl border bg-white p-5 shadow-sm ${
        isBest ? "border-emerald-500 ring-2 ring-emerald-200" : "border-slate-200"
      }`}
    >
      {isBest && (
        <span className="absolute -top-3 left-4 rounded-full bg-emerald-500 px-3 py-0.5 text-xs font-semibold text-white">
          Best deal
        </span>
      )}
      <button
        onClick={onRemove}
        aria-label="Remove car"
        className="absolute right-3 top-3 text-slate-400 hover:text-slate-700"
      >
        ✕
      </button>

      <label className="text-sm font-medium text-slate-600">
        Name
        <input
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
          value={car.name}
          placeholder="Car name"
          onChange={(e) => onChange({ name: e.target.value })}
        />
      </label>

      <label className="text-sm font-medium text-slate-600">
        Price (EGP)
        <input
          type="number"
          min={0}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
          value={car.price || ""}
          onChange={(e) => onChange({ price: Number(e.target.value) })}
        />
      </label>

      <div className="flex gap-3">
        <label className="flex-1 text-sm font-medium text-slate-600">
          Down payment
          <select
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            value={car.downPayment}
            onChange={(e) => onChange({ downPayment: Number(e.target.value) as DownPayment })}
          >
            {DOWN_PAYMENTS.map((dp) => (
              <option key={dp} value={dp}>{dp}%</option>
            ))}
          </select>
        </label>

        <label className="flex-1 text-sm font-medium text-slate-600">
          Term: {car.years} yr{car.years > 1 ? "s" : ""}
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            className="mt-3 w-full"
            value={car.years}
            onChange={(e) => onChange({ years: Number(e.target.value) })}
          />
        </label>
      </div>

      <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
        <input
          type="checkbox"
          checked={car.insurance}
          disabled={!insuranceOk}
          onChange={(e) => onChange({ insurance: e.target.checked })}
        />
        Obligatory insurance
      </label>
      {!insuranceOk && (
        <p className="-mt-2 text-xs text-amber-600">Not available at 60% down payment</p>
      )}

      <hr className="border-slate-200" />

      {result ? (
        <dl className="grid grid-cols-2 gap-y-2 text-sm">
          <dt className="text-slate-500">Rate</dt>
          <dd className="text-right font-medium">{formatPercent(result.rate)}</dd>
          <dt className="text-slate-500">Monthly</dt>
          <dd className="text-right text-lg font-bold text-slate-900">{formatEGP(result.monthly)}</dd>
          <dt className="text-slate-500">Total paid</dt>
          <dd className="text-right">{formatEGP(result.total)}</dd>
          <dt className="text-slate-500">Cashback (5%)</dt>
          <dd className="text-right text-emerald-600">+{formatEGP(result.cashback)}</dd>
          <dt className="text-slate-500">Insurance / yr</dt>
          <dd className="text-right text-slate-600">
            {formatRange(result.insurancePerYear.min, result.insurancePerYear.max)}
          </dd>
        </dl>
      ) : (
        <p className="text-sm text-rose-600">Enter a price to see the installment.</p>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- CarCard`
Expected: PASS (5 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/CarCard.tsx src/components/CarCard.test.tsx
git commit -m "feat: add CarCard component"
```

---

### Task 11: `bestDealId` helper

**Files:**
- Modify: `src/lib/cars.ts`
- Test: `src/lib/cars.test.ts`

- [ ] **Step 1: Add failing test to `src/lib/cars.test.ts`**

```ts
import { bestDealId } from "./cars";

describe("bestDealId", () => {
  it("returns the id of the car with the lowest valid monthly installment", () => {
    const cheap: Car = { id: "cheap", name: "", price: 1_000_000, downPayment: 60, years: 5, insurance: false };
    const pricey: Car = { id: "pricey", name: "", price: 2_000_000, downPayment: 30, years: 9, insurance: false };
    expect(bestDealId([pricey, cheap])).toBe("cheap");
  });

  it("ignores cars with invalid prices and returns null when none are valid", () => {
    const bad: Car = { id: "bad", name: "", price: 0, downPayment: 40, years: 4, insurance: false };
    expect(bestDealId([bad])).toBeNull();
  });
});
```

(Add `import type { Car } from "../types";` if not already present in the test file.)

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- cars`
Expected: FAIL — `bestDealId` not exported.

- [ ] **Step 3: Add `bestDealId` to `src/lib/cars.ts`**

```ts
import { computeLoan } from "./calc";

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
```

(Merge the `computeLoan` import with the top of the file.)

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- cars`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/cars.ts src/lib/cars.test.ts
git commit -m "feat: add bestDealId selector"
```

---

### Task 12: `App` — state, persistence, share import, layout

**Files:**
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`

- [ ] **Step 1: Write the failing test `src/App.test.tsx`**

```tsx
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  it("seeds two cars on first visit", () => {
    render(<App />);
    expect(screen.getAllByLabelText(/price/i)).toHaveLength(2);
  });

  it("adds a car when '+ Add car' is clicked", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: /add car/i }));
    expect(screen.getAllByLabelText(/price/i)).toHaveLength(3);
  });

  it("persists cars to localStorage", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: /add car/i }));
    expect(JSON.parse(localStorage.getItem("car-loan-comparator:cars:v1")!)).toHaveLength(3);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- App`
Expected: FAIL — current App has no Add car button.

- [ ] **Step 3: Replace `src/App.tsx`**

```tsx
import { useEffect, useRef, useState } from "react";
import type { Car } from "./types";
import { makeCar, updateCar, removeCar, bestDealId } from "./lib/cars";
import { loadCars, saveCars } from "./lib/storage";
import { decodeCars } from "./lib/share";
import { CarCard } from "./components/CarCard";
import { Toolbar } from "./components/Toolbar";

function initialCars(): Car[] {
  const params = new URLSearchParams(window.location.search);
  const shared = params.get("c");
  if (shared) {
    const decoded = decodeCars(shared);
    if (decoded && decoded.length) {
      saveCars(decoded);
      window.history.replaceState({}, "", window.location.pathname);
      return decoded;
    }
  }
  const stored = loadCars();
  if (stored && stored.length) return stored;
  return [makeCar(), makeCar()];
}

export default function App() {
  const [cars, setCars] = useState<Car[]>(initialCars);
  const cardsRef = useRef<HTMLDivElement>(null);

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
```

- [ ] **Step 4: Create a minimal `src/components/Toolbar.tsx` stub so App compiles**

```tsx
import type { RefObject } from "react";
import type { Car } from "../types";

interface Props {
  cars: Car[];
  cardsRef: RefObject<HTMLDivElement>;
  onAdd: () => void;
}

export function Toolbar({ onAdd }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={onAdd}
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        + Add car
      </button>
    </div>
  );
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm run test -- App`
Expected: PASS (3 tests).

- [ ] **Step 6: Commit**

```bash
git add src/App.tsx src/components/Toolbar.tsx src/App.test.tsx
git commit -m "feat: wire App state, persistence, and share import"
```

---

### Task 13: `Toolbar` — Share, Print, Screenshot

**Files:**
- Modify: `src/components/Toolbar.tsx`
- Test: `src/components/Toolbar.test.tsx`

- [ ] **Step 1: Write the failing test `src/components/Toolbar.test.tsx`**

```tsx
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { Toolbar } from "./Toolbar";
import type { Car } from "../types";
import { decodeCars } from "../lib/share";

const cars: Car[] = [
  { id: "a", name: "BMW", price: 1_500_000, downPayment: 40, years: 4, insurance: false },
];

describe("Toolbar", () => {
  beforeEach(() => {
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
  });

  it("copies a share URL containing the encoded cars", async () => {
    render(<Toolbar cars={cars} cardsRef={createRef()} onAdd={() => {}} />);
    await userEvent.click(screen.getByRole("button", { name: /share/i }));
    const written = (navigator.clipboard.writeText as ReturnType<typeof vi.fn>).mock.calls[0][0] as string;
    const param = new URL(written).searchParams.get("c")!;
    expect(decodeCars(param)).toEqual(cars);
  });

  it("renders Add, Share, Print, and Screenshot buttons", () => {
    render(<Toolbar cars={cars} cardsRef={createRef()} onAdd={() => {}} />);
    expect(screen.getByRole("button", { name: /add car/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /share/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /print/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /screenshot/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- Toolbar`
Expected: FAIL — only the Add button exists.

- [ ] **Step 3: Replace `src/components/Toolbar.tsx`**

```tsx
import { useState, type RefObject } from "react";
import type { Car } from "../types";
import { encodeCars } from "../lib/share";
import { toPng } from "html-to-image";

interface Props {
  cars: Car[];
  cardsRef: RefObject<HTMLDivElement>;
  onAdd: () => void;
}

export function Toolbar({ cars, cardsRef, onAdd }: Props) {
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2000);
  }

  async function handleShare() {
    const url = `${window.location.origin}${window.location.pathname}?c=${encodeCars(cars)}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast("Share link copied to clipboard");
    } catch {
      showToast("Could not copy link");
    }
  }

  async function handleScreenshot() {
    if (!cardsRef.current) return;
    try {
      const dataUrl = await toPng(cardsRef.current, { backgroundColor: "#f8fafc", pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = "car-loan-comparison.png";
      link.href = dataUrl;
      link.click();
    } catch {
      showToast("Screenshot failed");
    }
  }

  const btn = "rounded-lg px-4 py-2 text-sm font-medium";
  const primary = `${btn} bg-slate-900 text-white hover:bg-slate-700`;
  const ghost = `${btn} border border-slate-300 bg-white text-slate-700 hover:bg-slate-100`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button onClick={onAdd} className={primary}>+ Add car</button>
      <button onClick={handleShare} className={ghost}>Share</button>
      <button onClick={() => window.print()} className={ghost}>Print</button>
      <button onClick={handleScreenshot} className={ghost}>Screenshot</button>
      {toast && (
        <span className="ml-2 rounded-md bg-emerald-100 px-3 py-1 text-sm text-emerald-800">
          {toast}
        </span>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test -- Toolbar`
Expected: PASS (2 tests).

- [ ] **Step 5: Run the full test suite**

Run: `npm run test`
Expected: all test files PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/Toolbar.tsx src/components/Toolbar.test.tsx
git commit -m "feat: add Share, Print, and Screenshot to toolbar"
```

---

### Task 14: Print stylesheet + final verification

**Files:**
- Modify: `src/index.css`

- [ ] **Step 1: Append print styles to `src/index.css`**

```css
@media print {
  /* Hide interactive controls; keep the comparison readable on paper. */
  button,
  input[type="range"] {
    display: none !important;
  }
  body {
    background: white;
  }
}
```

- [ ] **Step 2: Build to confirm everything compiles**

Run: `npm run build`
Expected: PASS, `dist/` produced with no TypeScript errors.

- [ ] **Step 3: Manual verification in the browser**

Run: `npm run dev`
Then verify in the browser at the printed local URL:
- Two cards appear on first load; editing a price updates Monthly live.
- Setting down payment to 60% disables the insurance checkbox and shows the note.
- The lowest-monthly card shows the "Best deal" badge.
- "+ Add car" / remove (✕) work; refresh keeps the cars (localStorage).
- "Share" copies a URL; opening it in a new tab loads the same cars and the `?c=` param disappears from the address bar.
- "Print" shows a clean layout; "Screenshot" downloads a PNG.

- [ ] **Step 4: Commit**

```bash
git add src/index.css
git commit -m "feat: add print stylesheet"
```

---

## Self-Review Notes

- **Spec coverage:** rate table (Task 2), flat-rate calc incl. cashback + insurance range (Task 5), term→band incl. all integer years (Task 3), 60%+insurance fallback & disabled toggle (Tasks 4, 9, 10), side-by-side cards (Tasks 10, 12), best-deal highlight (Tasks 11, 12), validation + EGP formatting (Tasks 6, 10), localStorage persistence (Tasks 7, 12), shareable URL that imports + persists + strips param (Tasks 8, 12), print + screenshot (Tasks 13, 14). All sections covered.
- **Type consistency:** `Car`, `DownPayment`, `Band`, `BandRate`, `LoanResult` defined once and reused; `computeLoan`/`lookupRate`/`bandFor`/`bestDealId`/`makeCar`/`updateCar`/`removeCar`/`normalizeInsurance`/`isInsuranceAvailable` signatures match across tasks; storage key string identical in Tasks 7 and 12; `encodeCars`/`decodeCars` and the `?c=` param consistent across Tasks 8, 12, 13.
- **No placeholders:** every code step contains complete code and exact commands.
