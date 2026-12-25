"use client";

import { useId, useState } from "react";
import { psychotherapyCode } from "@/lib/billing-rules";
import { ChoiceGroup, NumberField, ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CodeChips } from "@/components/tools/CodeChips";

export function PsychotherapyTime() {
  const id = useId();
  const [minutes, setMinutes] = useState("45");
  const [withVisit, setWithVisit] = useState("no");
  const time = Number.parseFloat(minutes);
  const code = psychotherapyCode(time, withVisit === "yes");
  return (
    <ToolCard
      tool="psychotherapy-time"
      title="Which psychotherapy code?"
      tag="By the minute"
      intro="The time documented in the note decides the code."
    >
      <div className="mt-4 grid gap-3">
        <NumberField
          id={`${id}-minutes`}
          label="Minutes of psychotherapy"
          unit="min"
          value={minutes}
          onChange={setMinutes}
          max={240}
        />
        <input
          type="range"
          aria-label="Minutes of psychotherapy"
          min={0}
          max={90}
          value={Number.isFinite(time) ? Math.min(90, time) : 0}
          onChange={(event) => setMinutes(event.target.value)}
          className="w-full accent-[var(--brand)]"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[0.9375rem] font-semibold text-ink">
            An E/M service in the same visit?
          </span>
          <ChoiceGroup
            label="An E/M service in the same visit?"
            value={withVisit}
            onChange={setWithVisit}
            options={[
              {
                value: "no",
                label: "No",
              },
              {
                value: "yes",
                label: "Yes",
              },
            ]}
          />
        </div>
      </div>
      <ToolAnswer answerKey={code ?? "none"}>
        {code ? (
          <>
            <CodeChips
              codes={[
                {
                  code,
                  note: withVisit === "yes" ? "add-on" : undefined,
                },
              ]}
            />
            <p className="mt-3 text-[0.9375rem] leading-normal text-muted">
              {withVisit === "yes"
                ? "With an E/M service in the same visit, psychotherapy is billed with the add-ons 90833, 90836 or 90838, not the standalone codes."
                : "90832 is 16 to 37 minutes, 90834 is 38 to 52, and 90837 is 53 or more."}
            </p>
          </>
        ) : (
          <p className="font-display text-[1.0625rem] font-bold text-ink">
            Under 16 minutes isn’t billed as psychotherapy.
          </p>
        )}
      </ToolAnswer>
    </ToolCard>
  );
}
