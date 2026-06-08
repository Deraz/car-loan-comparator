import type { Car, DownPayment } from "../types";
import { DOWN_PAYMENTS, TERMS } from "../types";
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
  const inputCls = "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2";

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
          className={inputCls}
          value={car.name}
          placeholder="Car name"
          onChange={(e) => onChange({ name: e.target.value })}
        />
      </label>

      <label className="text-sm font-medium text-slate-600">
        Price (EGP)
        <input
          type="number"
          min={1}
          className={inputCls}
          value={car.price || ""}
          onChange={(e) => onChange({ price: Number(e.target.value) })}
        />
      </label>

      <div className="flex gap-3">
        <label className="flex-1 text-sm font-medium text-slate-600">
          Down payment
          <select
            className={inputCls}
            value={car.downPayment}
            onChange={(e) => onChange({ downPayment: Number(e.target.value) as DownPayment })}
          >
            {DOWN_PAYMENTS.map((dp) => (
              <option key={dp} value={dp}>{dp}%</option>
            ))}
          </select>
        </label>

        <label className="flex-1 text-sm font-medium text-slate-600">
          Term
          <select
            className={inputCls}
            value={car.years}
            onChange={(e) => onChange({ years: Number(e.target.value) })}
          >
            {TERMS.map((y) => (
              <option key={y} value={y}>
                {y} {y > 1 ? "years" : "year"}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
        <input
          type="checkbox"
          checked={car.insurance}
          disabled={!insuranceOk}
          aria-describedby={!insuranceOk ? `insurance-note-${car.id}` : undefined}
          onChange={(e) => onChange({ insurance: e.target.checked })}
        />
        Obligatory insurance
      </label>
      {!insuranceOk && (
        <p id={`insurance-note-${car.id}`} className="-mt-2 text-xs text-amber-600">
          Not available at 60% down payment
        </p>
      )}

      <hr className="border-slate-200" />

      {result ? (
        <dl className="grid grid-cols-2 gap-y-2 text-sm">
          <dt className="text-slate-500">Rate</dt>
          <dd className="text-right font-medium">{formatPercent(result.rate)}</dd>
          <dt className="text-slate-500">Monthly</dt>
          <dd className="text-right text-lg font-bold text-slate-900">{formatEGP(result.monthly)}</dd>
          <dt className="text-slate-500">Down payment</dt>
          <dd className="text-right">{formatEGP(result.downPaymentValue)}</dd>
          <dt className="text-slate-500">Cashback (Default 5%)</dt>
          <dd className="text-right text-emerald-600">+{formatEGP(result.cashbacks.default)}</dd>
          <dt className="text-slate-500">Cashback AGC (8%)</dt>
          <dd className="text-right text-emerald-600">+{formatEGP(result.cashbacks.agc)}</dd>
          <dt className="text-slate-500">Cashback Xtreme (7%)</dt>
          <dd className="text-right text-emerald-600">+{formatEGP(result.cashbacks.xtreme)}</dd>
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
