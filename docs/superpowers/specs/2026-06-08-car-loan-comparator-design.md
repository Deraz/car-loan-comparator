# Car Loan Comparator — Design

**Date:** 2026-06-08
**Status:** Approved (pending written-spec review)

## 1. Overview

A simple, good-looking single-page React app that lets a user compare **car
loans across multiple cars side by side**, based on the ADIB financing rate
sheet (first table only). The user enters each car's price and loan parameters
(down payment, term, obligatory insurance) and instantly sees the monthly
installment, total paid, 5% cashback, and an estimated insurance cost range.

No backend. The rate table is a hardcoded constant. All state is client-side
and persisted to `localStorage`. Comparisons can be shared via URL.

Currency: **EGP**.

## 2. Tech Stack

**Vite + React + TypeScript + Tailwind CSS.**

- Vite: fast dev/build, tiny static output (deployable anywhere).
- TypeScript: type-safety on the money math and the rate table.
- Tailwind: good-looking UI with minimal custom CSS; easy responsive layout.
- No backend / no router — static client-side calculator.

Rejected alternatives: plain-JS (no type safety on financial logic);
Next.js (SSR/routing overkill for a static calculator).

## 3. Data Model

The first-table rate grid, transcribed from the sheet. Each rate is a **flat
annual profit rate (%)**. `null` means the combination is not offered.

Keyed `[downPaymentPercent][tenureBand][insurance]`:

| Down payment | 1–2y (no ins / ins) | 3–5y (no ins / ins) | 6–7y (no ins / ins) | 8–10y (no ins / ins) |
|---|---|---|---|---|
| 30% | 15.76 / 15.09 | 14.96 / 14.29 | 16.03 / 15.29 | 17.11 / 16.31 |
| 40% | 14.86 / 14.18 | 13.46 / 12.81 | 14.38 / 13.67 | 15.32 / 14.54 |
| 50% | 14.35 / 13.69 | 12.97 / 12.32 | 13.84 / 13.13 | 14.74 / 13.97 |
| 60% | 13.55 / null | 12.19 / null | 12.98 / null | 13.81 / null |

```ts
type Insurance = "with" | "without";
type Band = "1-2" | "3-5" | "6-7" | "8-10";
type DownPayment = 30 | 40 | 50 | 60;

// rate in percent, or null if not offered
const RATES: Record<DownPayment, Record<Band, { without: number; with: number | null }>> = {
  30: { "1-2": { without: 15.76, with: 15.09 }, "3-5": { without: 14.96, with: 14.29 },
        "6-7": { without: 16.03, with: 15.29 }, "8-10": { without: 17.11, with: 16.31 } },
  40: { "1-2": { without: 14.86, with: 14.18 }, "3-5": { without: 13.46, with: 12.81 },
        "6-7": { without: 14.38, with: 13.67 }, "8-10": { without: 15.32, with: 14.54 } },
  50: { "1-2": { without: 14.35, with: 13.69 }, "3-5": { without: 12.97, with: 12.32 },
        "6-7": { without: 13.84, with: 13.13 }, "8-10": { without: 14.74, with: 13.97 } },
  60: { "1-2": { without: 13.55, with: null }, "3-5": { without: 12.19, with: null },
        "6-7": { without: 12.98, with: null }, "8-10": { without: 13.81, with: null } },
};
```

Term → band mapping (integer years 1–10, fully covered):
`1,2 → "1-2"`, `3,4,5 → "3-5"`, `6,7 → "6-7"`, `8,9,10 → "8-10"`.

Per-car input shape:

```ts
interface Car {
  id: string;
  name: string;
  price: number;          // EGP, > 0
  downPayment: DownPayment;
  years: number;          // 1..10
  insurance: boolean;     // obligatory insurance toggle
}
```

Constants: `CASHBACK_RATE = 0.05`, `INSURANCE_MIN = 0.018`, `INSURANCE_MAX = 0.024`.

## 4. Calculation Logic (pure function in `calc.ts`)

```
band      = bandFor(years)
rate      = RATES[downPayment][band][insurance ? "with" : "without"]
            // if null (60% + insurance) → fall back to "without" rate
loan      = price × (1 − downPayment / 100)
profit    = loan × (rate / 100) × years
total     = loan + profit
monthly   = total / (years × 12)
cashback  = loan × 0.05                          // displayed separately
insurancePerYear = { min: price × 0.018, max: price × 0.024 }
```

Output object: `{ rate, loan, profit, total, monthly, cashback, insurancePerYear }`.

**Edge cases:**
- **60% down + insurance ON**: no `with` rate exists. The insurance checkbox is
  **disabled** on a card whose down payment is 60%, with a small note
  ("Not available at 60% down payment"). Calculation uses the `without` rate.
  If down payment is changed to 60% while insurance was on, insurance is forced off.
- **Invalid price** (≤ 0 or empty): card shows a validation message; results are
  hidden/blanked for that card (it is excluded from best-deal comparison).

## 5. UI / Components

- **`App`** — page header (title + "5% cashback on the loan amount" note),
  toolbar (Add car, Share, Print, Screenshot), holds `Car[]` in state, computes
  results live, and determines the **best deal** (lowest valid monthly). Layout
  is a responsive flex/grid of cards (side by side on desktop, stacked on mobile).
- **`CarCard`** — inputs: name (text), price (number, EGP-formatted),
  down-payment (dropdown 30/40/50/60), term (slider + number, 1–10 yrs),
  obligatory-insurance (checkbox); results block: rate, monthly, total paid,
  cashback, insurance/yr range; remove (✕) button. The best-deal card gets a
  highlight badge.
- **`calc.ts`** — `bandFor(years)`, `lookupRate(...)`, `computeLoan(car)`.
- **`format.ts`** — EGP / percent formatting helpers.
- **`storage.ts`** — load/save `Car[]` to `localStorage`.
- **`share.ts`** — encode/decode `Car[]` to/from a URL param.

State: single `Car[]` array in `App` (via `useState`/`useReducer`). Every edit
recomputes synchronously (pure function, cheap).

## 6. Persistence, Sharing, Print, Screenshot

- **localStorage** (core): `Car[]` is saved on every change under a fixed key and
  restored on load. This is the source of truth across refreshes.
- **Shareable URL**: a "Share" button encodes the current `Car[]` as a compact,
  URL-safe value (base64url of JSON) on the `?c=` query param and copies the link.
- **Opening a shared URL**: on load, if the share param is present, decode it,
  **replace** the current comparison with the shared cars, **persist them to
  localStorage**, then strip the param from the address bar
  (`history.replaceState`) so a refresh uses the now-saved copy. (Shared link
  takes precedence over previously stored data; a toast notes the import.)
- **Print**: `window.print()` with a print stylesheet that lays cards out cleanly.
- **Screenshot**: export the comparison area to a PNG via a lightweight library
  (e.g. `html-to-image`) and trigger a download.

## 7. Testing (TDD)

`calc.ts` is built test-first. Cases:
- Known sheet rows, e.g. 40% / 4yr / no-ins → rate 13.46%; 50% / 9yr / ins → 13.97%.
- Band boundaries (years 2 vs 3, 5 vs 6, 7 vs 8).
- 60% + insurance → falls back to `without` rate.
- Cashback = 5% of loan; insurance range = 1.8–2.4% of price.
- Validation: price ≤ 0 produces no result / excluded from best-deal.

A couple of light component/integration checks (render a card, edit price →
monthly updates; best-deal highlight picks the lowest monthly).

## 8. Out of Scope (v1)

Second ("LUXURY CAR") table; effective-total-cost metric; down-payment
sensitivity mini-table; Arabic/RTL toggle; multi-currency. These are noted as
possible future enhancements.

## 9. v1 Feature Checklist

- [ ] Side-by-side car cards with live recalc
- [ ] Best-deal (lowest monthly) highlight
- [ ] Input validation + EGP/percent formatting
- [ ] localStorage persistence
- [ ] Shareable URL (import replaces + persists to localStorage)
- [ ] Print
- [ ] Screenshot (PNG download)
