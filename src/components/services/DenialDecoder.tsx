"use client";

import { useEffect, useState } from "react";

const GROUPS: Record<string, string> = {
  coding: "Coding errors",
  coverage: "Patient and coverage details",
  bundling: "Bundling and unbundling",
  authorization: "Missing authorization",
  "late-filing": "Late filing",
  "medical-necessity": "Medical necessity",
};
const CODES = [
  {
    code: "CO-16",
    cause: "coverage",
    meaning: "The claim is missing information or has a billing error.",
    worked: "Corrected and resubmitted",
    note: "A remark code on the same line says what is missing, such as a referring provider or a valid member ID.",
  },
  {
    code: "CO-27",
    cause: "coverage",
    meaning: "The service was given after the patient’s coverage ended.",
    worked: "Coverage checked, then billed to the right payer or to the patient",
    note: "Checking eligibility before each visit is what stops this one.",
  },
  {
    code: "CO-22",
    cause: "coverage",
    meaning: "Another payer may be primary, under coordination of benefits.",
    worked: "Billed to the primary payer first, then to this one",
    note: "The patient’s other coverage has to be on file, in the right order.",
  },
  {
    code: "CO-4",
    cause: "coding",
    meaning: "The procedure code doesn’t match its modifier, or a required modifier is missing.",
    worked: "Modifier corrected and the claim resubmitted",
    note: "Common on therapy lines (GP, KX, CQ) and on code pairs that need modifier 59 or an X modifier.",
  },
  {
    code: "CO-11",
    cause: "coding",
    meaning: "The diagnosis doesn’t support the procedure billed.",
    worked: "Coding checked against the notes, then corrected or appealed with them",
    note: "Usually a diagnosis code that is missing, too vague, or in the wrong order.",
  },
  {
    code: "CO-97",
    cause: "bundling",
    meaning: "Payment for this service is included in another service already paid.",
    worked:
      "Checked against the NCCI edits; a modifier only when the services really were separate",
    note: "If the services were not distinct, the denial is right and the line is closed.",
  },
  {
    code: "CO-197",
    cause: "authorization",
    meaning: "A required prior authorization, precertification or notification is missing.",
    worked: "Retro-authorization where the payer allows it, otherwise an appeal",
    note: "The fix that lasts is checking authorization rules before the service.",
  },
  {
    code: "CO-29",
    cause: "late-filing",
    meaning: "The payer’s time limit for filing the claim has passed.",
    worked: "Appealed only with proof the claim was filed on time",
    note: "Clearinghouse acceptance reports are that proof, so they are kept for every claim.",
  },
  {
    code: "CO-50",
    cause: "medical-necessity",
    meaning: "The payer doesn’t consider the service medically necessary.",
    worked: "Appealed with the documentation that shows medical necessity",
    note: "An appeal is only as strong as the notes behind it.",
  },
];
export function DenialDecoder() {
  const [active, setActive] = useState(CODES[0].code);
  const entry = CODES.find((item) => item.code === active) ?? CODES[0];
  useEffect(() => {
    const openFromHash = () => {
      const code = /^#code-(.+)$/.exec(decodeURIComponent(window.location.hash))?.[1];
      if (code && CODES.some((item) => item.code === code)) {
        setActive(code);
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);
  return (
    <div
      className="rounded-panel border border-line bg-paper p-6 shadow-soft md:p-7"
      data-decoder=""
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-[1.0625rem] font-bold text-ink">Denial decoder</p>
        <span className="rounded-full border border-line bg-surface px-2 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.07em] text-muted">
          Public codes
        </span>
      </div>
      <p className="mt-1 text-[0.9375rem] text-muted">Pick the reason code from your remittance.</p>
      <div role="group" aria-label="Denial reason codes" className="mt-4 flex flex-wrap gap-1.5">
        {CODES.map((item) => {
          return (
            <button
              id={`code-${item.code}`}
              type="button"
              aria-pressed={item.code === entry.code}
              onClick={() => setActive(item.code)}
              className="decoder-code min-h-10 rounded-full border-[1.5px] border-transparent bg-surface px-3 font-display text-[0.875rem] font-bold tabular-nums text-ink hover:border-brand aria-pressed:bg-ink aria-pressed:text-white"
              key={item.code}
            >
              {item.code}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="mt-5 border-t border-line pt-5">
        <div className="decoder-result" key={entry.code}>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display text-[2.25rem] font-bold leading-none tabular-nums text-[var(--alert)]">
              {entry.code}
            </span>
            <span className="text-[0.8125rem] font-semibold text-muted">
              Denied: processed, then refused
            </span>
          </p>
          <p
            className="mt-3 font-display text-[1.125rem] font-semibold leading-snug text-ink"
            data-meaning=""
          >
            {entry.meaning}
          </p>
          <dl className="mt-4 grid gap-2.5 text-[0.9375rem] leading-normal">
            <div className="grid grid-cols-[7.5rem_1fr] gap-3">
              <dt className="font-semibold text-muted">Cause</dt>
              <dd>{GROUPS[entry.cause]}</dd>
            </div>
            <div className="grid grid-cols-[7.5rem_1fr] gap-3">
              <dt className="font-semibold text-muted">How it’s worked</dt>
              <dd className="font-semibold text-teal-strong">{entry.worked}</dd>
            </div>
            <div className="grid grid-cols-[7.5rem_1fr] gap-3">
              <dt className="font-semibold text-muted">Worth knowing</dt>
              <dd>{entry.note}</dd>
            </div>
          </dl>
        </div>
      </div>
      <p className="mt-4 text-[0.8125rem] leading-normal text-muted">
        <b className="text-ink">CO</b> means the amount is the practice’s to resolve under its
        contract, not the patient’s to pay. The same reason codes also come with PR (patient
        responsibility) or OA (other adjustment).
      </p>
    </div>
  );
}
