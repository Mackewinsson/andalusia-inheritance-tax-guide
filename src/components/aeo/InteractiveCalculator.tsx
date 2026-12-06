"use client";

import { useState } from "react";
import { nicheConfig } from "@/config/niche.config";

export const CALCULATOR_PREFILL_EVENT = "aeo:prefill-lead";

export interface CalculatorPrefillDetail {
  city: string;
  details: string;
}

const ANDALUSIA_BRACKETS: [number, number][] = [
  [7993.46, 0.07],
  [23980.38, 0.08],
  [39967.3, 0.09],
  [79934.61, 0.11],
  [159869.22, 0.14],
  [398777.08, 0.18],
  [797554.15, 0.22],
  [Infinity, 0.26],
];

const STATE_BRACKETS: [number, number][] = [
  [7993.46, 0.0765],
  [7987.45, 0.085],
  [7987.45, 0.0935],
  [7987.45, 0.102],
  [7987.45, 0.1105],
  [7987.45, 0.119],
  [7987.45, 0.1275],
  [7987.45, 0.136],
  [7987.45, 0.1445],
  [7987.45, 0.153],
  [39877.15, 0.1615],
  [39877.15, 0.187],
  [79754.3, 0.2125],
  [159508.6, 0.255],
  [398771.5, 0.2975],
  [Infinity, 0.34],
];

function computeGrossQuota(taxableBase: number, useAndalusiaScale: boolean): number {
  if (taxableBase <= 0) return 0;
  const brackets = useAndalusiaScale ? ANDALUSIA_BRACKETS : STATE_BRACKETS;
  let remaining = taxableBase;
  let prevLimit = 0;
  let tax = 0;

  for (const [limit, rate] of brackets) {
    if (remaining <= 0) break;
    const width = limit === Infinity ? remaining : limit - prevLimit;
    const slice = Math.min(remaining, width);
    tax += slice * rate;
    remaining -= slice;
    prevLimit = limit;
  }

  return tax;
}

export function InteractiveCalculator() {
  const { calculator, areaServed } = nicheConfig;
  const [units, setUnits] = useState<number>(calculator.defaultUnits);
  const [selectedId, setSelectedId] = useState<string>(calculator.options[0].id);
  const [city, setCity] = useState<string>(areaServed[0] ?? "Marbella");

  const activeOption =
    calculator.options.find((opt) => opt.id === selectedId) ?? calculator.options[0];

  const taxableBase = Math.max(0, units - activeOption.exemptThreshold);
  const grossQuota = computeGrossQuota(taxableBase, activeOption.useAndalusiaScale);
  const minTotal = Math.round(
    grossQuota * activeOption.multiplierMin * (1 - activeOption.bonificationRate)
  );
  const maxTotal = Math.round(
    grossQuota * activeOption.multiplierMax * (1 - activeOption.bonificationRate)
  );
  const effectiveRatePct = units > 0 ? ((maxTotal / units) * 100).toFixed(2) : "0.00";

  const formattedRange =
    minTotal === maxTotal
      ? `€${minTotal.toLocaleString("en-GB")}`
      : `€${minTotal.toLocaleString("en-GB")}–€${maxTotal.toLocaleString("en-GB")}`;

  function handlePrefill() {
    if (typeof window === "undefined") return;
    const detail: CalculatorPrefillDetail = {
      city,
      details: `€${units.toLocaleString("en-GB")} share · ${activeOption.label} (est. ISD ${formattedRange})`,
    };
    window.dispatchEvent(new CustomEvent<CalculatorPrefillDetail>(CALCULATOR_PREFILL_EVENT, { detail }));
  }

  return (
    <section
      id="calculator"
      className="min-w-0 max-w-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-slate-900 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
            Interactive Tax Estimator
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900">{calculator.title}</h2>
        </div>
        <span className="rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold text-[var(--theme-accent)]">
          Instant ISD Estimate
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="min-w-0">
          <label
            htmlFor="calc-units"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2"
          >
            Estate Share:{" "}
            <span className="text-slate-900 text-sm font-bold">
              €{units.toLocaleString("en-GB")}
            </span>
          </label>
          <input
            id="calc-units"
            name="units"
            type="range"
            min={calculator.minUnits}
            max={calculator.maxUnits}
            step={calculator.stepUnits}
            value={units}
            onChange={(e) => setUnits(Number(e.target.value))}
            className="w-full h-11 accent-[var(--theme-accent)] cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>€100k</span>
            <span>€1M (Group I/II cap)</span>
            <span>€3M</span>
          </div>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-option"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2"
          >
            Heir Group &amp; Tax Regime
          </label>
          <select
            id="calc-option"
            name="regime"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full max-w-full min-h-[44px] truncate rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {calculator.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">{activeOption.notes}</p>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-city"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2"
          >
            Property Location
          </label>
          <select
            id="calc-city"
            name="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full max-w-full min-h-[44px] truncate rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm text-slate-900 focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Applies Andalusia regional scale &amp; allowances for non-resident heirs.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50/70 p-5">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Estimated Andalusia ISD Tax in {city} (€{units.toLocaleString("en-GB")} share)
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-accent)] mt-1">
            {minTotal === maxTotal
              ? `€${minTotal.toLocaleString("en-GB")}`
              : `€${minTotal.toLocaleString("en-GB")} – €${maxTotal.toLocaleString("en-GB")}`}{" "}
            <span className="text-sm font-semibold text-slate-700">
              ({effectiveRatePct}% effective rate)
            </span>
          </p>
          <p className="text-xs text-slate-600 mt-1">
            Excludes municipal Plusvalía, notary, land registry, and Modelo 650 legal filing fees.
          </p>
        </div>
        <a
          href="#consultation"
          onClick={handlePrefill}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] shadow-xs hover:bg-[var(--theme-accent-hover)] transition-colors shrink-0"
        >
          Review {city} case with a lawyer
        </a>
      </div>
    </section>
  );
}
