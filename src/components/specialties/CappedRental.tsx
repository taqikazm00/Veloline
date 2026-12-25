"use client";

import { useState } from "react";
import { rentalModifiers } from "@/lib/billing-rules";
import { ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CodeChips } from "@/components/tools/CodeChips";

const MONTHS = Array.from(
  {
    length: 13,
  },
  (_, index) => index + 1,
);
export function CappedRental() {
  const [month, setMonth] = useState(1);
  const modifiers = rentalModifiers(month);
  return (
    <ToolCard
      tool="capped-rental"
      title="A capped rental, month by month"
      tag="Medicare"
      intro="Pick the rental month the claim is for."
    >
      <div
        role="group"
        aria-label="Rental month"
        className="mt-4 grid grid-cols-7 gap-1 sm:grid-cols-[repeat(14,minmax(0,1fr))]"
      >
        {MONTHS.map((item) => (
          <button
            type="button"
            aria-pressed={item === month}
            aria-label={`Month ${item}`}
            onClick={() => setMonth(item)}
            className={`tool-choice min-h-10 rounded-[8px] text-[0.875rem] font-bold tabular-nums hover:ring-2 hover:ring-brand/40 aria-pressed:ring-2 aria-pressed:ring-ink ${item === 1 ? "bg-brand text-white" : item <= 3 ? "bg-teal/80 text-ink" : "bg-surface text-ink"}`}
            key={item}
          >
            {item}
          </button>
        ))}
        <span className="grid min-h-10 place-items-center rounded-[8px] border-[1.5px] border-dashed border-teal-strong text-[0.6875rem] font-bold uppercase text-teal-strong">
          Owned
        </span>
      </div>
      <p
        className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] text-muted"
        aria-hidden="true"
      >
        <span>
          <b className="text-brand">■</b> KH
        </span>
        <span>
          <b className="text-teal/80">■</b> KI
        </span>
        <span>■ KJ</span>
      </p>
      <ToolAnswer answerKey={String(month)}>
        <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
          Month {month}
        </p>
        <div className="mt-2">
          {modifiers && (
            <CodeChips
              codes={modifiers.map((modifier) => ({
                code: modifier,
              }))}
            />
          )}
        </div>
        <p className="mt-3 text-[0.9375rem] leading-normal text-muted">
          {month === 13
            ? "The last rental month. After 13 continuous months the patient owns the item."
            : "RR marks a rental; KH is the first month, KI the second and third, and KJ months four to thirteen."}
        </p>
      </ToolAnswer>
    </ToolCard>
  );
}
