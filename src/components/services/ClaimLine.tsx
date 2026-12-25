"use client";

import { useState } from "react";
import { ToolAnswer, ToolTag } from "@/components/tools/ToolKit";

const PARTS = [
  {
    part: "pos",
    label: "Place",
    value: "11",
    title: "Place of service 11: an office",
    body: "Where the service happened. The wrong place of service is one of the errors a payer’s edits catch.",
  },
  {
    part: "cpt",
    label: "Procedure",
    value: "99214",
    title: "CPT 99214: an established patient’s office visit",
    body: "What the provider did. CPT codes are published by the AMA, and a visit level higher or lower than the documentation shows can be denied, or taken back after an audit.",
  },
  {
    part: "modifier",
    label: "Modifier",
    value: "—",
    title: "No modifier on this line",
    body: "A modifier adds what the code alone doesn’t say. One left off, or used where the payer doesn’t accept it, gets a correct service denied or paid wrongly.",
  },
  {
    part: "dx",
    label: "Diagnosis",
    value: "E11.9",
    title: "ICD-10-CM E11.9: type 2 diabetes without complications",
    body: "Why it was done, coded to the detail the documentation supports. If the diagnosis doesn’t justify the procedure, the payer can deny the line.",
  },
  {
    part: "units",
    label: "Units",
    value: "1",
    title: "One unit",
    body: "How many times the service was given. The code sets themselves change too: CPT each January and ICD-10-CM each October.",
  },
];
export function ClaimLine() {
  const [active, setActive] = useState("cpt");
  const part = PARTS.find((item) => item.part === active)!;
  return (
    <div
      className="rounded-panel border border-line bg-paper p-6 shadow-soft md:p-7"
      data-tool="claim-line"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-[1.0625rem] font-bold leading-snug text-ink">
          One claim line, taken apart
        </p>
        <ToolTag>Example</ToolTag>
      </div>
      <p className="mt-1 text-[0.9375rem] text-muted">
        Every line pairs what was done with why. Tap a part.
      </p>
      <div
        role="group"
        aria-label="Parts of the claim line"
        className="mt-5 grid grid-cols-5 overflow-hidden rounded-control border border-line"
      >
        {PARTS.map((item) => (
          <button
            type="button"
            aria-pressed={item.part === active}
            onClick={() => setActive(item.part)}
            className="tool-choice flex min-h-[4.5rem] flex-col items-center justify-center gap-1 border-l border-line bg-paper px-1 first:border-l-0 hover:bg-surface aria-pressed:bg-ink aria-pressed:text-white"
            key={item.part}
          >
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] opacity-70">
              {item.label}
            </span>
            <span className="font-display text-[1rem] font-bold tabular-nums sm:text-[1.125rem]">
              {item.value}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-3 flex items-center gap-2 text-[0.8125rem] text-muted">
        <span aria-hidden="true" className="inline-block size-2 rounded-full bg-teal-strong" />
        The payer checks that the diagnosis supports the procedure.
      </p>
      <ToolAnswer answerKey={active}>
        <p className="font-display text-[1.0625rem] font-bold text-ink">{part.title}</p>
        <p className="mt-1.5 text-[0.9375rem] leading-normal text-muted">{part.body}</p>
      </ToolAnswer>
    </div>
  );
}
