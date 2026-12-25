"use client";

import { useState } from "react";
import { ToolAnswer, ToolCard } from "@/components/tools/ToolKit";

const QUESTIONS = [
  {
    q: "Are codes and visit levels checked against the notes regularly?",
    area: "Coding that drifts from the notes",
    why: "Over time, codes and visit levels can drift away from what the documentation supports, and nobody notices until a payer asks for records.",
  },
  {
    q: "Are modifiers 25 and 59 used only where payers expect them?",
    area: "Modifiers used out of habit",
    why: "Modifiers such as 25 and 59 added routinely, where payers expect them only in specific situations.",
  },
  {
    q: "Has your billing been checked against this year’s payer and CMS rules?",
    area: "Rules that change",
    why: "Payer policies, CMS rules and code sets change through the year, and a process that was right last year may not be now.",
  },
  {
    q: "Could you report and return an overpayment within 60 days?",
    area: "Overpayments you have to return",
    why: "An identified Medicare or Medicaid overpayment has to be reported and returned within 60 days.",
  },
  {
    q: "When errors are found, does someone change the process and check again?",
    area: "Findings with no follow-through",
    why: "An audit that lists errors but doesn’t change the process that made them finds the same errors next time.",
  },
];
const ANSWERS = [
  {
    value: "yes",
    label: "Yes",
  },
  {
    value: "unsure",
    label: "Not sure",
  },
  {
    value: "no",
    label: "No",
  },
];
export function AuditSelfCheck() {
  const [answers, setAnswers] = useState<(string | null)[]>(() => QUESTIONS.map(() => null));
  const answered = answers.filter(Boolean).length;
  const gaps = QUESTIONS.filter(
    (_, index) => answers[index] === "no" || answers[index] === "unsure",
  );
  return (
    <ToolCard
      tool="audit-self-check"
      title="Is your billing audit-ready?"
      tag={`${answered} of ${QUESTIONS.length}`}
      intro="Five questions about your own practice. Nothing is sent anywhere."
    >
      <ol className="mt-4 grid gap-3">
        {QUESTIONS.map((item, index) => (
          <li
            className="grid gap-2 border-b border-line pb-3 last:border-b-0 last:pb-0"
            key={item.q}
          >
            <p className="text-[0.9375rem] font-semibold leading-snug text-ink">{item.q}</p>
            <div role="group" aria-label={item.q} className="flex gap-1.5">
              {ANSWERS.map((entry) => (
                <button
                  type="button"
                  aria-pressed={answers[index] === entry.value}
                  onClick={() =>
                    setAnswers((e) => e.map((e, t) => (t === index ? entry.value : e)))
                  }
                  className="tool-choice min-h-9 rounded-full border-[1.5px] border-line px-3 text-[0.8125rem] font-semibold text-ink hover:border-brand aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
                  key={entry.value}
                >
                  {entry.label}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <ToolAnswer answerKey={answers.join(",")}>
        {answered === 0 ? (
          <p className="text-[0.9375rem] text-muted">
            Answer as many as you can; the areas to look at first appear here.
          </p>
        ) : gaps.length === 0 ? (
          <p className="font-display text-[1.0625rem] font-bold text-ink">
            Nothing flagged in what you answered.
          </p>
        ) : (
          <>
            <p className="font-display text-[1.0625rem] font-bold text-ink">
              Where an audit would look first
            </p>
            <ul className="mt-2.5 grid gap-2.5">
              {gaps.map((gap) => (
                <li className="text-[0.9375rem] leading-normal" key={gap.area}>
                  <b className="text-ink">{gap.area}.</b>{" "}
                  <span className="text-muted">{gap.why}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </ToolAnswer>
    </ToolCard>
  );
}
