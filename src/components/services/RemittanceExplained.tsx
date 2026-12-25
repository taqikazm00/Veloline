"use client";

import { useState } from "react";
import { ToolAnswer, ToolTag } from "@/components/tools/ToolKit";

const SERVICE_LINES = [
  {
    service: "99214 · Office visit",
    paid: "$102.72",
    adjustments: [
      {
        code: "CO-45",
        amount: "$51.60",
      },
      {
        code: "PR-2",
        amount: "$25.68",
      },
    ],
  },
  {
    service: "99213 · Office visit",
    paid: "$62.10",
    adjustments: [
      {
        code: "CO-45",
        amount: "$37.90",
      },
      {
        code: "PR-3",
        amount: "$30.00",
      },
    ],
  },
  {
    service: "80053 · Metabolic panel",
    paid: "$0.00",
    adjustments: [
      {
        code: "CO-45",
        amount: "$30.50",
      },
      {
        code: "PR-1",
        amount: "$14.50",
      },
    ],
  },
  {
    service: "97110 × 2 · Therapeutic exercise",
    paid: "$0.00",
    adjustments: [
      {
        code: "CO-16",
        amount: "$90.00",
      },
    ],
    denied: true,
  },
];
const ADJUSTMENTS: Record<string, { means: string; posted: string }> = {
  "CO-45": {
    means:
      "The charge was more than the payer allows. CO means a contractual obligation: the patient can’t be billed for it.",
    posted:
      "As a contractual adjustment, after checking the allowed amount against your contract or fee schedule.",
  },
  "PR-1": {
    means:
      "The patient’s deductible. PR means patient responsibility. A line paid at $0.00 for this reason isn’t a denial.",
    posted: "To the patient’s balance, as the amount they owe.",
  },
  "PR-2": {
    means: "The patient’s coinsurance: their share of the allowed amount.",
    posted: "To the patient’s balance, as the amount they owe.",
  },
  "PR-3": {
    means: "The patient’s copay.",
    posted: "To the patient’s balance, unless it was collected at the visit.",
  },
  "CO-16": {
    means:
      "Denied: the claim is missing information or has a billing error. A line paid at zero for this reason is a denial.",
    posted: "Not simply posted: it goes to denial management to be corrected and resubmitted.",
  },
};
export function RemittanceExplained() {
  const [selected, setSelected] = useState("0:CO-45");
  const code = selected.slice(selected.indexOf(":") + 1);
  const adjustment = ADJUSTMENTS[code];
  return (
    <div
      className="rounded-panel border border-line bg-paper p-6 shadow-soft md:p-7"
      data-tool="remittance"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-[1.0625rem] font-bold leading-snug text-ink">
            Remittance advice
          </p>
          <p className="text-[0.8125rem] text-muted">
            Payer{" "}
            <span className="inline-block h-[0.8em] w-14 rounded-[3px] bg-line align-middle" /> ·
            four claim lines
          </p>
        </div>
        <ToolTag>Example</ToolTag>
      </div>
      <ul className="mt-3 divide-y divide-dashed divide-line border-t border-dashed border-line">
        {SERVICE_LINES.map((item, index) => (
          <li
            className={`-mx-2 rounded-control px-2 py-3 ${item.denied ? "bg-[var(--alert)]/[0.06]" : ""}`}
            key={item.service}
          >
            <div className="flex justify-between gap-3 text-[0.9375rem]">
              <span className="font-semibold text-ink">{item.service}</span>
              <span
                className={`font-display font-bold tabular-nums ${item.denied ? "text-[var(--alert)]" : "text-ink"}`}
              >
                {item.paid}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {item.adjustments.map((entry) => (
                <button
                  type="button"
                  aria-pressed={selected === `${index}:${entry.code}`}
                  onClick={() => setSelected(`${index}:${entry.code}`)}
                  className={`tool-choice inline-flex min-h-8 items-center gap-1.5 rounded-[6px] px-2 text-[0.8125rem] font-bold ${entry.code === "CO-16" ? "bg-[var(--alert)] text-white" : "bg-surface text-ink"} outline-offset-2 hover:ring-2 hover:ring-brand/40 aria-pressed:ring-2 aria-pressed:ring-ink`}
                  key={entry.code}
                >
                  <span className="font-display">{entry.code}</span>
                  <span className="font-normal tabular-nums opacity-80">{entry.amount}</span>
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <ToolAnswer answerKey={selected}>
        <p
          className={`font-display text-[1.5rem] font-bold leading-none ${code === "CO-16" ? "text-[var(--alert)]" : "text-ink"}`}
        >
          {code}
        </p>
        <p className="mt-2 text-[0.9375rem] leading-normal text-ink">{adjustment.means}</p>
        <p className="mt-2 text-[0.9375rem] leading-normal text-muted">
          <b className="text-teal-strong">Posted: </b>
          {adjustment.posted}
        </p>
      </ToolAnswer>
    </div>
  );
}
