"use client";

import { useState } from "react";
import { nicheConfig } from "@/config/niche.config";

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

  return (
    <section
      id="calculator"
      className="my-8 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="text-xl font-bold text-white">{calculator.title}</h2>
        <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
          Instant ISD Estimate
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <label
            htmlFor="calc-units"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2"
          >
            Estate Share: <span className="text-white text-sm">€{units.toLocaleString("en-GB")}</span>
          </label>
          <input
            id="calc-units"
            type="range"
            min={calculator.minUnits}
            max={calculator.maxUnits}
            step={calculator.stepUnits}
            value={units}
            onChange={(e) => setUnits(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>€100k</span>
            <span>€1M (Group I/II cap)</span>
            <span>€3M</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="calc-option"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2"
          >
            Heir Group &amp; Tax Regime
          </label>
          <select
            id="calc-option"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
          >
            {calculator.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-slate-400">{activeOption.notes}</p>
        </div>

        <div>
          <label
            htmlFor="calc-city"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2"
          >
            Property Location
          </label>
          <select
            id="calc-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl bg-slate-800/90 p-4 border border-slate-700">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-400">
            Estimated Andalusia ISD Tax in {city} (€{units.toLocaleString("en-GB")} share)
          </p>
          <p className="text-2xl font-extrabold text-emerald-400 mt-0.5">
            {minTotal === maxTotal
              ? `€${minTotal.toLocaleString("en-GB")}`
              : `€${minTotal.toLocaleString("en-GB")} – €${maxTotal.toLocaleString("en-GB")}`}{" "}
            <span className="text-sm font-semibold text-slate-300">
              ({effectiveRatePct}% effective rate)
            </span>
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Excludes municipal Plusvalía, notary, land registry, and Modelo 650 legal filing fees.
          </p>
        </div>
        <a
          href="#consultation"
          className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors shrink-0"
        >
          Review {city} case with a lawyer
        </a>
      </div>
    </section>
  );
}
