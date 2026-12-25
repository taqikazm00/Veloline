"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react";

const QUESTIONS = [
  {
    ask: "Will you sign a business associate agreement?",
    why: "A billing company that handles your patients’ information is a business associate under HIPAA, and HHS requires a written agreement with it.",
    source: {
      label: "HHS",
      href: "https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html",
    },
  },
  {
    ask: "Which practices like mine do you bill for?",
    why: "The AAFP calls a billing service’s track record with practices like yours the best predictor of how it will do for you.",
    source: {
      label: "AAFP",
      href: "https://www.aafp.org/fpm/1999/0300/p15",
    },
  },
  {
    ask: "What will I see each month?",
    why: "Reports are how you know the work is being done: denials, open claims and what was collected, with the reasons behind them.",
  },
  {
    ask: "Who works my denials, and how do you stop them coming back?",
    why: "A denial corrected once, but never traced to its cause, comes back on the next claim.",
  },
  {
    ask: "How is the fee worked out, and what does it include?",
    why: "Billing companies price their work differently, so know what is in and out before you compare them.",
  },
  {
    ask: "If we part ways, what happens to our data and open claims?",
    why: "Your records and unpaid claims need to come back to you in a form your next biller can use.",
  },
];
export function ChoosingChecklist() {
  const [checked, setChecked] = useState(() => QUESTIONS.map(() => false));
  const [copied, setCopied] = useState(false);
  const done = checked.filter(Boolean).length;
  async function copyList() {
    const e = [
      "Questions to ask a billing company",
      ...QUESTIONS.map((item, index) => `${index + 1}. ${item.ask}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(e);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  }
  return (
    <div data-tool="choosing-checklist">
      <ol className="grid gap-3 md:grid-cols-2">
        {QUESTIONS.map((item, index) => (
          <li key={item.ask}>
            <label
              className={`flex h-full cursor-pointer gap-4 rounded-panel border-[1.5px] p-5 transition-[border-color,background-color] duration-200 ${checked[index] ? "border-teal-strong bg-paper" : "border-line bg-paper hover:border-brand"}`}
            >
              <input
                type="checkbox"
                checked={checked[index]}
                onChange={(event) =>
                  setChecked((t) =>
                    t.map((entry, a) => (a === index ? event.target.checked : entry)),
                  )
                }
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className={`grid size-7 shrink-0 place-items-center rounded-full border-2 font-display text-[0.8125rem] font-bold peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand ${checked[index] ? "border-teal-strong bg-teal-strong text-white" : "border-line text-muted"}`}
              >
                {checked[index] ? <CheckIcon size={14} weight="bold" /> : index + 1}
              </span>
              <span>
                <span className="block font-display text-[1.0625rem] font-bold leading-snug text-ink">
                  {item.ask}
                </span>
                <span className="mt-1.5 block text-[0.9375rem] leading-normal text-muted">
                  {item.why}
                  {item.source && (
                    <>
                      {" "}
                      <a
                        href={item.source.href}
                        target="_blank"
                        rel="noopener"
                        className="whitespace-nowrap text-brand underline underline-offset-2 hover:text-link-hover"
                      >
                        {item.source.label}
                      </a>
                    </>
                  )}
                </span>
              </span>
            </label>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={copyList}
          className="btn inline-flex min-h-12 items-center gap-2.5 rounded-control border-[1.5px] border-line bg-paper px-5 font-semibold text-ink hover:border-brand hover:text-brand"
        >
          {copied ? (
            <CheckIcon size={18} weight="bold" aria-hidden="true" />
          ) : (
            <CopyIcon size={18} weight="bold" aria-hidden="true" />
          )}
          {copied ? "Copied" : "Copy the questions"}
        </button>
        <p className="text-[0.9375rem] text-muted" aria-live="polite" data-asked="">
          {done === 0 ? "Tick each one as you ask it." : `${done} of ${QUESTIONS.length} asked.`}{" "}
          Ask us all six in your free consultation.
        </p>
      </div>
    </div>
  );
}
