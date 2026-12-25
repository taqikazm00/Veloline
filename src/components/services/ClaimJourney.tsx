"use client";

import { useState } from "react";
import { ToolAnswer, ToolCard } from "@/components/tools/ToolKit";

const STOPS = [
  {
    stop: "Charge",
    done: "Charges are matched against your appointment schedule, so a visit without a charge is caught before it goes unbilled.",
    risk: "A visit on the schedule with no charge entered is never billed at all.",
  },
  {
    stop: "Scrub",
    done: "Each claim is checked against payer and coding edits before it leaves: codes, modifiers, place of service, and provider and patient details.",
    risk: "Missing or invalid data, the wrong place of service, or codes that fail the payer’s edits get the claim rejected.",
  },
  {
    stop: "Send",
    done: "Electronically through the clearinghouse wherever the payer accepts it (the 837P for a professional claim, the 837I for an institutional one), and on a CMS-1500 or UB-04 where it doesn’t.",
    risk: "A professional claim sent where an institutional one was needed, or a claim sent to a plan that isn’t the patient’s primary.",
  },
  {
    stop: "Accepted",
    done: "Clearinghouse and payer rejections are corrected and sent again.",
    risk: "Submitted, then forgotten: no acknowledgment checked and no status followed, until the claim ages into A/R.",
  },
  {
    stop: "Decided",
    done: "Every claim is followed until the payer pays or denies it.",
    risk: "A claim that reaches the payer after its timely-filing limit can be denied however correct it is. Medicare’s limit is 12 months from the date of service.",
  },
];
export function ClaimJourney() {
  const [active, setActive] = useState(1);
  const stop = STOPS[active];
  return (
    <ToolCard
      tool="claim-journey"
      title="A claim’s journey"
      tag="Five stops"
      intro="Follow a claim from the visit to the payer’s decision."
    >
      <ol className="mt-5 grid grid-cols-5 gap-1" aria-label="Stops">
        {STOPS.map((item, index) => (
          <li key={item.stop}>
            <button
              type="button"
              aria-pressed={index === active}
              aria-label={`${index + 1}. ${item.stop}`}
              onClick={() => setActive(index)}
              className="tool-choice group flex w-full flex-col items-center gap-1.5 rounded-control px-0.5 py-1.5 hover:bg-surface"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-full rounded-full ${index <= active ? "bg-teal-strong" : "bg-line"}`}
              />
              <span
                className={`text-[0.75rem] font-semibold sm:text-[0.8125rem] ${index === active ? "text-ink" : "text-muted"}`}
              >
                {item.stop}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <ToolAnswer answerKey={stop.stop}>
        <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
          Stop {active + 1} of {STOPS.length} · {stop.stop}
        </p>
        <p className="mt-2 text-[0.9375rem] leading-normal text-ink">{stop.done}</p>
        <p className="mt-3 rounded-control bg-surface px-3.5 py-3 text-[0.9375rem] leading-normal text-muted">
          <b className="text-ink">What holds it up: </b>
          {stop.risk}
        </p>
      </ToolAnswer>
      <div className="mt-4 flex justify-between gap-2">
        <button
          type="button"
          disabled={active === 0}
          onClick={() => setActive((e) => Math.max(0, e - 1))}
          className="min-h-10 rounded-control border-[1.5px] border-line px-3.5 text-[0.875rem] font-semibold text-ink hover:border-brand disabled:opacity-40"
        >
          ← Back
        </button>
        <button
          type="button"
          disabled={active === STOPS.length - 1}
          onClick={() => setActive((e) => Math.min(STOPS.length - 1, e + 1))}
          className="min-h-10 rounded-control bg-cta px-3.5 text-[0.875rem] font-semibold text-white hover:bg-cta-strong disabled:opacity-40"
        >
          Next stop →
        </button>
      </div>
    </ToolCard>
  );
}
