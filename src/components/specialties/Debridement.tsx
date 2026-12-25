"use client";

import { useId, useState } from "react";
import { debridementCodes } from "@/lib/billing-rules";
import { NumberField, ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CodeChips } from "@/components/tools/CodeChips";

const DEPTHS = [
  {
    depth: "surface",
    label: "Wound surface (selective)",
    colour: "#f3d9c9",
  },
  {
    depth: "subcutaneous",
    label: "Subcutaneous tissue",
    colour: "#f0c6a8",
  },
  {
    depth: "muscle",
    label: "Muscle or fascia",
    colour: "#d98f7b",
  },
  {
    depth: "bone",
    label: "Bone",
    colour: "#ece6d6",
  },
];
export function Debridement() {
  const id = useId();
  const [depth, setDepth] = useState("subcutaneous");
  const [area, setArea] = useState("35");
  const codes = debridementCodes(depth, Number.parseFloat(area));
  return (
    <ToolCard
      tool="debridement"
      title="Which debridement codes?"
      tag="Depth · area"
      intro="Pick the deepest tissue removed, then the area."
    >
      <div
        role="group"
        aria-label="Deepest tissue removed"
        className="mt-4 overflow-hidden rounded-control border border-line"
      >
        {DEPTHS.map((item) => (
          <button
            type="button"
            aria-pressed={item.depth === depth}
            onClick={() => setDepth(item.depth)}
            className="tool-choice flex min-h-11 w-full items-center justify-between gap-3 border-t border-line/70 px-3.5 text-left text-[0.9375rem] font-semibold text-ink first:border-t-0 aria-pressed:outline aria-pressed:outline-[3px] aria-pressed:-outline-offset-[3px] aria-pressed:outline-ink"
            style={{
              background: item.colour,
            }}
            key={item.depth}
          >
            {item.label}
            {item.depth === depth && (
              <span className="text-[0.75rem] font-bold uppercase tracking-[0.06em]">deepest</span>
            )}
          </button>
        ))}
      </div>
      <div className="mt-3">
        <NumberField
          id={`${id}-area`}
          label="Total area"
          unit="sq cm"
          value={area}
          onChange={setArea}
          max={2000}
        />
      </div>
      <ToolAnswer answerKey={codes.map((code) => `${code.code}${code.units}`).join()}>
        {codes.length > 0 ? (
          <CodeChips codes={codes} />
        ) : (
          <p className="font-display text-[1.0625rem] font-bold text-ink">Enter the area.</p>
        )}
        <p className="mt-3 text-[0.9375rem] leading-normal text-muted">
          The first code covers the first 20 sq cm, with an add-on for each further 20 sq cm or part
          of it. Wounds debrided to the same depth are added together; wounds at different depths
          are coded separately.
        </p>
      </ToolAnswer>
    </ToolCard>
  );
}
