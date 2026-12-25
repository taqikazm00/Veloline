"use client";

import { useState } from "react";
import { spinalCode } from "@/lib/billing-rules";
import { ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CodeChips } from "@/components/tools/CodeChips";

const REGIONS = ["Cervical", "Thoracic", "Lumbar", "Sacral", "Pelvic"];
export function SpinalRegions() {
  const [treated, setTreated] = useState([true, false, true, false, false]);
  const [extraspinal, setExtraspinal] = useState(false);
  const regionCount = treated.filter(Boolean).length;
  const code = spinalCode(regionCount);
  const codes = [
    ...(code
      ? [
          {
            code,
            note: "AT if active treatment",
          },
        ]
      : []),
    ...(extraspinal
      ? [
          {
            code: "98943",
          },
        ]
      : []),
  ];
  return (
    <ToolCard
      tool="spinal-regions"
      title="Which manipulation code?"
      tag={`${regionCount} of 5 regions`}
      intro="Tick each spinal region the note says was treated."
    >
      <ul className="mt-4 grid grid-cols-5 gap-1.5">
        {REGIONS.map((item, index) => (
          <li key={item}>
            <button
              type="button"
              aria-pressed={treated[index]}
              onClick={() => setTreated((e) => e.map((entry, t) => (t === index ? !entry : entry)))}
              className="tool-choice flex min-h-16 w-full flex-col items-center justify-center gap-1 rounded-control border-[1.5px] border-line bg-paper text-[0.75rem] font-semibold text-ink hover:border-brand aria-pressed:border-teal-strong aria-pressed:bg-teal-strong aria-pressed:text-white sm:text-[0.8125rem]"
            >
              <span
                aria-hidden="true"
                className="h-5 w-3 rounded-[4px] border-2 border-current opacity-80"
              />
              {item}
            </button>
          </li>
        ))}
      </ul>
      <label className="mt-3 flex min-h-10 cursor-pointer items-center gap-2.5 text-[0.9375rem] text-ink">
        <input
          type="checkbox"
          checked={extraspinal}
          onChange={(event) => setExtraspinal(event.target.checked)}
          className="size-[1.125rem] accent-[var(--teal-strong)]"
        />
        A region outside the spine too
      </label>
      <ToolAnswer answerKey={codes.map((entry) => entry.code).join()}>
        {codes.length > 0 ? (
          <CodeChips codes={codes} />
        ) : (
          <p className="font-display text-[1.0625rem] font-bold text-ink">No region ticked.</p>
        )}
        <p className="mt-3 text-[0.9375rem] leading-normal text-muted">
          98940 is one or two spinal regions, 98941 three or four, 98942 five. Medicare pays only
          for active, corrective treatment of a subluxation, marked with AT;
          {extraspinal
            ? " extraspinal adjustments aren’t covered when a chiropractor provides them."
            : " maintenance care isn’t covered."}
        </p>
      </ToolAnswer>
    </ToolCard>
  );
}
