"use client";

import { useId, useState } from "react";
import { TIMED_CODES, eightMinuteUnits } from "@/lib/billing-rules";
import { ToolAnswer, ToolCard } from "@/components/tools/ToolKit";

const START_MINUTES = [33, 0, 7, 0];
const UNIT_THRESHOLDS = [8, 23, 38, 53, 68, 83];
export function EightMinuteCounter() {
  const id = useId();
  const [minutes, setMinutes] = useState(START_MINUTES.map(String));
  const { total, units, perCode } = eightMinuteUnits(
    minutes.map((minute) => Number.parseFloat(minute)),
  );
  const setMinute = (e: number, t: number) =>
    setMinutes((a) =>
      a.map((item, index) => (index === e ? String(Math.min(120, Math.max(0, t))) : item)),
    );
  const billed = TIMED_CODES.filter((_, index) => {
    const a = Number.parseFloat(minutes[index] ?? "") || 0;
    return a > 0 && a < 8 && perCode[index] > 0;
  }).map((item) => item.code);
  return (
    <ToolCard
      tool="eight-minute"
      title="8-minute rule counter"
      tag="Medicare"
      intro="Timed minutes from one session, by code."
    >
      <ul className="mt-4 grid gap-2">
        {TIMED_CODES.map((item, index) => (
          <li
            className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2.5 rounded-control bg-surface px-3 py-2"
            key={item.code}
          >
            <label htmlFor={`${id}-${item.code}`} className="min-w-0 leading-tight">
              <span className="block font-display font-bold tabular-nums text-ink">
                {item.code}
              </span>
              <span className="text-[0.8125rem] text-muted [hyphens:auto]">{item.name}</span>
            </label>
            <span className="inline-flex items-center overflow-hidden rounded-control border-[1.5px] border-line bg-paper">
              <button
                type="button"
                aria-label={`One minute less of ${item.code}`}
                onClick={() => setMinute(index, (Number.parseFloat(minutes[index]) || 0) - 1)}
                className="h-10 w-8 text-brand hover:bg-surface"
              >
                −
              </button>
              <input
                id={`${id}-${item.code}`}
                type="number"
                inputMode="numeric"
                min={0}
                max={120}
                value={minutes[index]}
                onChange={(event) =>
                  setMinutes((t) => t.map((entry, a) => (a === index ? event.target.value : entry)))
                }
                className="h-10 w-11 border-x border-line bg-transparent text-center font-display font-bold tabular-nums text-ink outline-none"
              />
              <button
                type="button"
                aria-label={`One minute more of ${item.code}`}
                onClick={() => setMinute(index, (Number.parseFloat(minutes[index]) || 0) + 1)}
                className="h-10 w-8 text-brand hover:bg-surface"
              >
                +
              </button>
            </span>
            <span
              className="w-14 text-right font-display text-[1.125rem] font-extrabold tabular-nums text-teal-strong"
              data-units={item.code}
            >
              {perCode[index]}
              <span className="ml-1 text-[0.6875rem] font-semibold uppercase text-muted">
                {perCode[index] === 1 ? "unit" : "units"}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <div className="relative mt-5 h-11 rounded-control bg-surface" aria-hidden="true">
        <div
          className="absolute inset-y-0 left-0 rounded-l-control transition-[width] duration-300"
          style={{
            width: `${Math.min(100, (total / 90) * 100)}%`,
            background: "linear-gradient(90deg, var(--teal), var(--ring-end))",
          }}
        />
        {UNIT_THRESHOLDS.map((item, index) => (
          <span
            className="absolute inset-y-0 w-px bg-ink/20"
            style={{
              left: `${(item / 90) * 100}%`,
            }}
            key={item}
          >
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[0.6875rem] text-muted">
              {item}
            </span>
            <span className="absolute left-2 top-1.5 text-[0.6875rem] font-bold text-ink/60">
              {index + 1}
            </span>
          </span>
        ))}
      </div>
      <ToolAnswer answerKey={`${total}-${units}`}>
        <p className="flex flex-wrap items-baseline justify-between gap-2">
          <span>
            <b className="font-display text-[1.75rem] tabular-nums text-ink">{total}</b>{" "}
            <span className="text-muted">timed minutes</span>
          </span>
          <span>
            <b className="font-display text-[1.75rem] tabular-nums text-ink" data-total-units="">
              {units}
            </b>{" "}
            <span className="text-muted">units to bill</span>
          </span>
        </p>
        <p className="mt-2 text-[0.9375rem] leading-normal text-muted">
          {total < 8
            ? "Under 8 timed minutes: nothing to bill for timed codes."
            : billed.length > 0
              ? `${billed.join(" and ")} ran under 8 minutes but still gets a unit: it had the most minutes left over once the full units were given out.`
              : "Full 15-minute units go to each code first; any unit left goes to the code with the most minutes left over."}
        </p>
        <p className="mt-3 text-[0.8125rem] leading-normal text-muted">
          Medicare’s rule. Some commercial payers count each code on its own instead, and every line
          also needs the GP modifier.
        </p>
      </ToolAnswer>
    </ToolCard>
  );
}
