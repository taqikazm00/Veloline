"use client";

import { useId, useState } from "react";
import { credentialingExpiry, formatLongDate } from "@/lib/dates";
import { ToolAnswer, ToolCard } from "@/components/tools/ToolKit";

const ITEMS = [
  "State licences",
  "DEA registration, if the provider has one",
  "Board certification",
  "Malpractice insurance",
  "NPI",
  "Work history",
  "The practice’s tax ID and W-9",
  "Access to the provider’s CAQH profile",
];
export function CredentialingChecklist() {
  const id = useId();
  const [checked, setChecked] = useState(() => ITEMS.map(() => false));
  const [attested, setAttested] = useState("");
  const ready = checked.filter(Boolean).length;
  const missing = ITEMS.filter((_, index) => !checked[index]);
  const expires = attested ? credentialingExpiry(attested) : null;
  return (
    <ToolCard
      tool="credentialing-checklist"
      title="Ready to apply?"
      tag={`${ready} of ${ITEMS.length}`}
      intro="Tick what you have to hand for the provider."
    >
      <ul className="mt-4 grid gap-1 sm:grid-cols-2">
        {ITEMS.map((item, index) => (
          <li key={item}>
            <label className="flex min-h-10 cursor-pointer items-start gap-2.5 rounded-control px-2 py-1.5 text-[0.9375rem] leading-snug hover:bg-surface">
              <input
                type="checkbox"
                checked={checked[index]}
                onChange={(event) =>
                  setChecked((t) =>
                    t.map((entry, s) => (s === index ? event.target.checked : entry)),
                  )
                }
                className="mt-0.5 size-[1.125rem] shrink-0 accent-[var(--teal-strong)]"
              />
              <span
                className={checked[index] ? "text-muted line-through decoration-line" : "text-ink"}
              >
                {item}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface" aria-hidden="true">
        <div
          className="h-full rounded-full bg-teal-strong transition-[width] duration-300"
          style={{
            width: `${(ready / ITEMS.length) * 100}%`,
          }}
        />
      </div>
      <ToolAnswer answerKey={`${ready}-${expires ?? ""}`}>
        <p className="font-display text-[1.0625rem] font-bold text-ink">
          {missing.length === 0
            ? "Everything an application starts with."
            : `Still to gather: ${missing.length}`}
        </p>
        {missing.length > 0 && missing.length < ITEMS.length && (
          <p className="mt-1.5 text-[0.9375rem] leading-normal text-muted">{missing.join(" · ")}</p>
        )}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-control bg-surface px-3.5 py-3">
          <label htmlFor={`${id}-caqh`} className="text-[0.9375rem] font-semibold text-ink">
            Last CAQH re-attestation
          </label>
          <input
            id={`${id}-caqh`}
            type="date"
            value={attested}
            onChange={(event) => setAttested(event.target.value)}
            className="h-10 rounded-control border-[1.5px] border-line bg-paper px-2.5 text-[0.9375rem] text-ink focus:border-brand focus:outline-none"
          />
          <p className="w-full text-[0.875rem] leading-normal text-muted" data-caqh="">
            {expires ? (
              <>
                Next one due by <b className="text-ink">{formatLongDate(expires)}</b>. CAQH asks for
                it every 120 days.
              </>
            ) : (
              "CAQH asks providers to re-attest every 120 days, and a lapsed profile can hold up credentialing."
            )}
          </p>
        </div>
      </ToolAnswer>
    </ToolCard>
  );
}
