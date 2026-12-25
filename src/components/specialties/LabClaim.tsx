"use client";

import { useState } from "react";
import { type LabAnswers, labClaimNeeds } from "@/lib/billing-rules";
import { ToolAnswer, ToolCard } from "@/components/tools/ToolKit";

const QUESTIONS: {
  key: keyof LabAnswers;
  label: string;
  when?: (answers: LabAnswers) => boolean;
}[] = [
  {
    key: "medicare",
    label: "The patient is on Medicare",
  },
  {
    key: "waived",
    label: "It is a CLIA-waived test",
    when: (e) => e.medicare,
  },
  {
    key: "diagnosisCovered",
    label: "The diagnosis is on the payer’s covered list",
  },
  {
    key: "abnSigned",
    label: "The patient signed an ABN before the test",
    when: (e) => e.medicare && !e.diagnosisCovered,
  },
];
export function LabClaim() {
  const [answers, setAnswers] = useState<LabAnswers>({
    medicare: true,
    waived: false,
    diagnosisCovered: false,
    abnSigned: true,
  });
  const needs = labClaimNeeds(answers);
  return (
    <ToolCard
      tool="lab-claim"
      title="What does this lab claim need?"
      tag="Medicare and others"
      intro="Tick what is true for the test."
    >
      <ul className="mt-4 grid gap-1">
        {QUESTIONS.filter((item) => !item.when || item.when(answers)).map((item) => (
          <li key={item.key}>
            <label className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-control px-2 text-[0.9375rem] text-ink hover:bg-surface">
              <input
                type="checkbox"
                checked={answers[item.key]}
                onChange={(event) =>
                  setAnswers((t) => ({
                    ...t,
                    [item.key]: event.target.checked,
                  }))
                }
                className="size-[1.125rem] shrink-0 accent-[var(--teal-strong)]"
              />
              {item.label}
            </label>
          </li>
        ))}
      </ul>
      <ToolAnswer answerKey={JSON.stringify(answers)}>
        <p className="font-display text-[1.0625rem] font-bold text-ink">The claim carries</p>
        <ol className="mt-2.5 grid gap-2">
          {needs.map((need, index) => (
            <li className="flex gap-2.5 text-[0.9375rem] leading-normal" key={need}>
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-[0.75rem] font-bold text-white">
                {index + 1}
              </span>
              <span className={need.startsWith("No ABN") ? "text-[var(--alert)]" : "text-ink"}>
                {need}
              </span>
            </li>
          ))}
        </ol>
      </ToolAnswer>
    </ToolCard>
  );
}
