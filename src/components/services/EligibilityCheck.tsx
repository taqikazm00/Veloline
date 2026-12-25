"use client";

import { useState } from "react";
import { ChoiceGroup, ToolAnswer, ToolCard } from "@/components/tools/ToolKit";

const CHECKS: Record<string, { item: string; risk: string; why: string }[]> = {
  eligibility: [
    {
      item: "Coverage active on the date of service",
      risk: "Coverage that changed",
      why: "The patient changed plans, lost coverage or moved to Medicare since their last visit, and the claim goes to a payer that no longer covers them.",
    },
    {
      item: "Member ID and subscriber details",
      risk: "Details that don’t match",
      why: "A wrong member ID, a misspelled name or the wrong subscriber, and the payer can’t match the claim to a patient.",
    },
    {
      item: "Primary and secondary plans",
      risk: "Plans billed in the wrong order",
      why: "Where a patient has more than one plan, both are checked and the order they pay in is confirmed, so the claim goes to the primary payer first and the balance to the secondary.",
    },
  ],
  benefits: [
    {
      item: "Copay, deductible and coinsurance",
      risk: "Balances nobody mentioned",
      why: "A deductible or coinsurance found after the visit, when the patient is billed for something nobody told them about.",
    },
    {
      item: "Visit limits",
      risk: "Services the plan doesn’t pay for",
      why: "Visit limits already used, a service the plan excludes, or a referral or authorization the plan requires and the claim can’t show.",
    },
    {
      item: "Network status",
      risk: "Out-of-network surprises",
      why: "A provider who isn’t in the patient’s network, found only when the claim comes back.",
    },
    {
      item: "Referral or authorization",
      risk: "Services the plan doesn’t pay for",
      why: "A referral or authorization the plan requires and the claim can’t show is flagged to your team before the visit.",
    },
  ],
};
export function EligibilityCheck() {
  const [check, setCheck] = useState("eligibility");
  const [step, setStep] = useState(0);
  const steps = CHECKS[check];
  const current = steps[Math.min(step, steps.length - 1)];
  return (
    <ToolCard
      tool="eligibility-check"
      title="Before the visit"
      tag="What gets checked"
      intro="A verification answers two questions. Pick a part to see what goes wrong without it."
    >
      <ChoiceGroup
        label="Which question"
        className="mt-4"
        value={check}
        onChange={(next) => {
          setCheck(next);
          setStep(0);
        }}
        options={[
          {
            value: "eligibility",
            label: "Is the patient covered?",
          },
          {
            value: "benefits",
            label: "What does the plan pay?",
          },
        ]}
      />
      <ul className="mt-4 grid gap-1.5">
        {steps.map((entry, index) => (
          <li key={entry.item}>
            <button
              type="button"
              aria-pressed={index === step}
              onClick={() => setStep(index)}
              className="tool-choice flex min-h-11 w-full items-center gap-3 rounded-control border-[1.5px] border-line bg-paper px-3.5 text-left text-[0.9375rem] font-semibold text-ink hover:border-brand aria-pressed:border-teal-strong aria-pressed:bg-surface"
            >
              <span
                aria-hidden="true"
                className="grid size-5 shrink-0 place-items-center rounded-full bg-teal-strong text-[0.75rem] text-white"
              >
                ✓
              </span>
              {entry.item}
            </button>
          </li>
        ))}
      </ul>
      <ToolAnswer answerKey={`${check}-${step}`}>
        <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-[var(--alert)]">
          If it isn’t checked
        </p>
        <p className="mt-1.5 font-display text-[1.0625rem] font-bold text-ink">{current.risk}</p>
        <p className="mt-1.5 text-[0.9375rem] leading-normal text-muted">{current.why}</p>
      </ToolAnswer>
    </ToolCard>
  );
}
