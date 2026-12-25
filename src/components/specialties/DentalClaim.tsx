"use client";

import { useState } from "react";
import { ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CodeChips } from "@/components/tools/CodeChips";

const SCENARIOS = [
  {
    name: "Periodic oral evaluation",
    claim: "dental",
    code: "D0120",
    note: "A CDT code on the dental claim. Plans limit how often they pay for it.",
  },
  {
    name: "Adult cleaning",
    claim: "dental",
    code: "D1110",
    note: "Within the plan’s frequency limits: two cleanings a benefit year, for example.",
  },
  {
    name: "Scaling and root planing",
    claim: "dental",
    code: "D4341",
    note: "Periodontal treatment usually needs X-rays, charting or a narrative attached before it is paid.",
  },
  {
    name: "Tooth-colored filling, back tooth",
    claim: "dental",
    note: "Many plans pay it at the amalgam rate (a downgrade), and the patient owes the difference, so it is worth knowing before treatment.",
  },
  {
    name: "Oral surgery",
    claim: "medical",
    note: "It may be covered by the patient’s medical plan, billed on a medical claim with CPT or HCPCS and ICD-10 codes.",
  },
  {
    name: "Treatment after an accident",
    claim: "medical",
    note: "It may go to the medical plan, on a medical claim with CPT or HCPCS and ICD-10 codes.",
  },
  {
    name: "Oral appliance for sleep apnea",
    claim: "medical",
    note: "It may be covered by the medical plan, billed on a medical claim, not with CDT codes.",
  },
];
export function DentalClaim() {
  const [active, setActive] = useState(0);
  const scenario = SCENARIOS[active];
  return (
    <ToolCard
      tool="dental-claim"
      title="Dental claim or medical claim?"
      tag="CDT · CPT"
      intro="Pick a procedure."
    >
      <div role="group" aria-label="Procedure" className="mt-4 flex flex-wrap gap-1.5">
        {SCENARIOS.map((item, index) => (
          <button
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className="tool-choice min-h-10 rounded-full border-[1.5px] border-transparent bg-surface px-3 text-[0.875rem] font-semibold text-ink hover:border-brand aria-pressed:bg-ink aria-pressed:text-white"
            key={item.name}
          >
            {item.name}
          </button>
        ))}
      </div>
      <ToolAnswer answerKey={String(active)}>
        <p
          className={`text-[0.8125rem] font-semibold uppercase tracking-[0.08em] ${scenario.claim === "dental" ? "text-teal-strong" : "text-brand"}`}
        >
          {scenario.claim === "dental" ? "The dental claim" : "Possibly the medical claim"}
        </p>
        {scenario.code && (
          <div className="mt-2">
            <CodeChips
              codes={[
                {
                  code: scenario.code,
                },
              ]}
            />
          </div>
        )}
        <p className="mt-3 text-[0.9375rem] leading-normal text-muted">{scenario.note}</p>
      </ToolAnswer>
    </ToolCard>
  );
}
