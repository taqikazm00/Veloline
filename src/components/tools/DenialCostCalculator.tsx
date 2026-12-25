"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { AUDIT_PATH, CTA_LABEL } from "@/lib/site";

const clamp = (e: number, a = Infinity) => (Number.isFinite(e) ? Math.min(Math.max(e, 0), a) : 0);
type CostFigures = {
  claims: number;
  averagePaid: number;
  denialRate: number;
  reworkCost: number;
  neverRecovered: number;
};
function denialCost(e: CostFigures) {
  const a = (clamp(e.claims) * clamp(e.denialRate, 100)) / 100;
  const t = a * clamp(e.reworkCost) * 12;
  const r = ((a * clamp(e.neverRecovered, 100)) / 100) * clamp(e.averagePaid) * 12;
  return {
    deniedPerMonth: a,
    reworkPerYear: t,
    neverRecoveredPerYear: r,
    totalPerYear: t + r,
  };
}
const BAR_COLOURS = {
  label: "MGMA Stat, July 2026",
  href: "https://www.mgma.com/mgma-stat/days-in-a/r-holds-steady-for-most-practices-but-payer-pressure-persists-in-2026",
};
const DEFAULTS = {
  claims: 1000,
  averagePaid: 120,
  denialRate: 7.5,
  reworkCost: 25.2,
  neverRecovered: 0,
  compareRate: 5,
};
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const count = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});
const toInputs = (e: { href: string; label: string }) => (
  <a
    href={e.href}
    target="_blank"
    rel="noopener"
    className="text-brand underline underline-offset-2 hover:text-link-hover"
  >
    {e.label}
  </a>
);
const FIELDS = [
  {
    key: "claims",
    label: "Claims you send a month",
    unit: "",
    step: 10,
    max: 100000,
    range: [50, 10000],
    note: "Your number. It starts at an example.",
  },
  {
    key: "averagePaid",
    label: "Average paid per claim",
    unit: "$",
    step: 5,
    max: 10000,
    range: [20, 1000],
    note: "Your number. It starts at an example.",
  },
  {
    key: "denialRate",
    label: "Your denial rate",
    unit: "%",
    step: 0.5,
    max: 100,
    range: [0, 30],
    note: (
      <>
        Starts at 7.5%: MGMA benchmarking puts practices’ first-submission denials at 7% to 8% (
        {toInputs(BAR_COLOURS)}).
      </>
    ),
  },
  {
    key: "reworkCost",
    label: "Cost to rework one denial",
    unit: "$",
    step: 0.1,
    max: 1000,
    note: (
      <>
        Starts at $25.20, MGMA’s published average (
        {toInputs({
          label: "MGMA Stat, March 2021",
          href: "https://www.mgma.com/mgma-stats/6-keys-to-addressing-denials-in-your-medical-practice-s-revenue-cycle",
        })}
        ). It is five years old; your staff time may cost more.
      </>
    ),
  },
  {
    key: "neverRecovered",
    label: "Share of denials never recovered",
    unit: "%",
    step: 1,
    max: 100,
    range: [0, 80],
    note: "Yours to give: denials your practice wrote off, out of all its denials. Until you do, the total is the rework alone.",
  },
  {
    key: "compareRate",
    label: "A denial rate to compare with",
    unit: "%",
    step: 0.5,
    max: 100,
    range: [0, 30],
    note: (
      <>
        Starts at 5%: MGMA says practices can push first-submission denials below 5% with targeted
        fixes ({toInputs(BAR_COLOURS)}). Your choice, not a promise.
      </>
    ),
  },
];
export function DenialCostCalculator() {
  const id = useId();
  const [inputs, setInputs] = useState(() =>
    Object.fromEntries(
      Object.entries(DEFAULTS).map(([e, a]) => [
        e,
        e === "neverRecovered" && a === 0 ? "" : e === "reworkCost" ? a.toFixed(2) : String(a),
      ]),
    ),
  );
  const read = (e: string) => Number.parseFloat(inputs[e] ?? "");
  const current = {
    claims: read("claims"),
    averagePaid: read("averagePaid"),
    denialRate: read("denialRate"),
    reworkCost: read("reworkCost"),
    neverRecovered: read("neverRecovered"),
  };
  const result = denialCost(current);
  const compareRate = clamp(read("compareRate"), 100);
  const comparison = denialCost({
    ...current,
    denialRate: compareRate,
  });
  const currentRate = clamp(current.denialRate, 100);
  const largest = Math.max(result.totalPerYear, comparison.totalPerYear, 1);
  const saving = result.totalPerYear - comparison.totalPerYear;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start lg:gap-8">
      <form
        className="rounded-panel border border-line bg-paper p-6 shadow-soft md:p-7"
        onSubmit={(event) => event.preventDefault()}
      >
        {FIELDS.map((item, index) => {
          const n = `${id}-${item.key}`;
          return (
            <div
              className={`py-4 ${index > 0 ? "border-t border-line" : "pt-0"} ${index === FIELDS.length - 1 ? "pb-0" : ""}`}
              key={item.key}
            >
              <div className="flex items-center justify-between gap-3">
                <label htmlFor={n} className="min-w-0 text-[0.96875rem] font-semibold text-ink">
                  {item.label}
                </label>
                <span className="inline-flex h-11 shrink-0 items-center gap-1 rounded-control border-[1.5px] border-line bg-paper px-3 focus-within:border-brand">
                  {item.unit === "$" && (
                    <span className="text-[0.875rem] font-semibold text-muted">$</span>
                  )}
                  <input
                    id={n}
                    name={item.key}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={item.max}
                    step={item.step}
                    value={inputs[item.key]}
                    placeholder={item.key === "neverRecovered" ? "yours" : undefined}
                    onChange={(event) =>
                      setInputs((a) => ({
                        ...a,
                        [item.key]: event.target.value,
                      }))
                    }
                    className="w-[5.5rem] bg-transparent text-right font-display text-[1rem] font-bold tabular-nums text-ink outline-none placeholder:font-sans placeholder:font-normal placeholder:text-muted"
                  />
                  {item.unit === "%" && (
                    <span className="text-[0.875rem] font-semibold text-muted">%</span>
                  )}
                </span>
              </div>
              {item.range && (
                <input
                  type="range"
                  aria-label={item.label}
                  min={item.range[0]}
                  max={item.range[1]}
                  step={item.step}
                  value={Number.isFinite(read(item.key)) ? read(item.key) : item.range[0]}
                  onChange={(event) =>
                    setInputs((a) => ({
                      ...a,
                      [item.key]: event.target.value,
                    }))
                  }
                  className="mt-3 w-full accent-[var(--brand)]"
                />
              )}
              <p className="mt-1.5 text-[0.8125rem] leading-normal text-muted">{item.note}</p>
            </div>
          );
        })}
      </form>
      <section
        aria-labelledby={`${id}-result`}
        className="rounded-[20px] bg-ink p-6 text-white/85 md:p-7 lg:sticky lg:top-24"
      >
        <h2 id={`${id}-result`} className="text-h3 text-white">
          What denials cost you a year
        </h2>
        <p
          className="mt-4 font-display text-[clamp(2.25rem,1.6rem+2vw,3rem)] font-extrabold leading-none tabular-nums text-white"
          aria-live="polite"
          data-total=""
        >
          {dollars.format(result.totalPerYear)}
        </p>
        <p className="mt-2 text-[0.9375rem] text-white/70">
          {dollars.format(result.totalPerYear / 12)} a month, at a {currentRate}% denial rate
        </p>
        <dl className="mt-5 grid gap-2.5 border-t border-white/15 pt-5 text-[0.9375rem]">
          {[
            ["Denied claims a month", count.format(result.deniedPerMonth)],
            ["Rework, a year", dollars.format(result.reworkPerYear)],
            [
              "Never recovered, a year",
              result.neverRecoveredPerYear > 0
                ? dollars.format(result.neverRecoveredPerYear)
                : "add your share",
            ],
          ].map(([e, t]) => (
            <div className="flex justify-between gap-3" key={e}>
              <dt>{e}</dt>
              <dd className="font-semibold tabular-nums text-white">{t}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 border-t border-white/15 pt-5" aria-hidden="true">
          {(
            [
              [`At ${currentRate}%`, result.totalPerYear, "var(--logo-coral)"],
              [`At ${compareRate}%`, comparison.totalPerYear, "var(--teal)"],
            ] as [string, number, string][]
          ).map(([e, t, r]) => (
            <div
              className="mt-2.5 grid grid-cols-[6rem_1fr] items-center gap-2.5 text-[0.84375rem] text-white/70"
              key={e}
            >
              <span>{e}</span>
              <span
                className="h-3.5 min-w-1 rounded-full"
                style={{
                  width: `${(t / largest) * 100}%`,
                  background: r,
                }}
              />
            </div>
          ))}
        </div>
        <p className="mt-4 text-[0.9375rem] text-white" data-compare="">
          {saving > 0 ? (
            <>
              At {compareRate}%, the same sums come to {dollars.format(comparison.totalPerYear)}:{" "}
              <b className="text-teal">{dollars.format(saving)} a year less</b>.
            </>
          ) : saving < 0 ? (
            `Your rate is already below ${compareRate}%.`
          ) : (
            "The two rates give the same total."
          )}
        </p>
        <Link
          href={AUDIT_PATH}
          className="btn btn-cta btn-cta-light mt-6 flex min-h-12 w-full items-center justify-center gap-2.5 rounded-control bg-paper px-4 py-3 text-center font-semibold text-ink hover:shadow-lift"
        >
          {CTA_LABEL}
          <ArrowRightIcon
            className="btn-arrow shrink-0"
            size={18}
            weight="bold"
            aria-hidden="true"
          />
        </Link>
        <p className="mt-3 text-[0.8125rem] leading-normal text-white/60">
          An estimate from your own numbers, not a forecast or a promise. Nothing you type here is
          sent anywhere.
        </p>
      </section>
    </div>
  );
}
