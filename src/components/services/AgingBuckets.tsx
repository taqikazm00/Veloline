"use client";

import { useState } from "react";
import { ToolAnswer, ToolTag } from "@/components/tools/ToolKit";

const BUCKETS = [
  {
    bucket: "0–30",
    example: 46,
    look: "Is the claim on file?",
    body: "The payer never received the claim, or received it under the wrong patient or provider, and nobody knows until someone asks.",
  },
  {
    bucket: "31–60",
    example: 24,
    look: "Is the payer waiting on something?",
    body: "The payer asked for medical records, an itemized bill or details of the patient’s other coverage, and the request went unanswered.",
  },
  {
    bucket: "61–90",
    example: 14,
    look: "Was it denied, or paid short?",
    body: "A denial that came back on a remittance and sat there, or a claim paid for less than the contract says, which looks settled unless someone checks.",
  },
  {
    bucket: "Over 90",
    example: 16,
    look: "How close is the deadline?",
    body: "The older a claim gets, the closer it is to the payer’s filing and appeal limits, so the oldest and largest are worked first, and a claim that can’t be collected is written off only with a reason.",
  },
];
export function AgingBuckets() {
  const [active, setActive] = useState(3);
  const largest = Math.max(...BUCKETS.map((item) => item.example));
  const bucket = BUCKETS[active];
  return (
    <div
      className="rounded-panel border border-line bg-paper p-6 shadow-soft md:p-7"
      data-tool="aging-buckets"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-[1.0625rem] font-bold leading-snug text-ink">
          Your A/R, by age
        </p>
        <ToolTag>Example</ToolTag>
      </div>
      <p className="mt-1 text-[0.9375rem] text-muted">
        Open claims by days since they were sent. Tap a bucket.
      </p>
      <div
        role="group"
        aria-label="Aging buckets, in days"
        className="mt-5 grid h-44 grid-cols-4 items-end gap-2.5"
      >
        {BUCKETS.map((item, index) => (
          <button
            type="button"
            aria-pressed={index === active}
            aria-label={`${item.bucket} days`}
            onClick={() => setActive(index)}
            className="tool-choice group flex h-full flex-col justify-end gap-1.5 rounded-control"
            key={item.bucket}
          >
            <span
              className="text-center font-display text-[0.875rem] font-bold tabular-nums text-ink"
              aria-hidden="true"
            >
              {item.example}
            </span>
            <span
              aria-hidden="true"
              className={`w-full rounded-t-[8px] ${index === active ? "bg-ink" : index === 3 ? "bg-[var(--alert)]/70" : "bg-teal/80"} group-hover:opacity-90`}
              style={{
                height: `${(item.example / largest) * 100}%`,
              }}
            />
            <span
              className={`text-center text-[0.8125rem] font-semibold ${index === active ? "text-ink" : "text-muted"}`}
            >
              {item.bucket}
            </span>
          </button>
        ))}
      </div>
      <ToolAnswer answerKey={bucket.bucket}>
        <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
          {bucket.bucket} days
        </p>
        <p className="mt-1.5 font-display text-[1.0625rem] font-bold text-ink">{bucket.look}</p>
        <p className="mt-1.5 text-[0.9375rem] leading-normal text-muted">{bucket.body}</p>
      </ToolAnswer>
    </div>
  );
}
