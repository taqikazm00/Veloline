"use client";

import { useState } from "react";
import { SPEECH_AREAS, speechCodes } from "@/lib/billing-rules";
import { ChoiceGroup, ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CodeChips } from "@/components/tools/CodeChips";

export function SpeechCodes() {
  const [year, setYear] = useState("2027");
  const [area, setArea] = useState("language");
  const result = speechCodes(year === "2026" ? "2026-12-31" : "2027-01-01", area)!;
  return (
    <ToolCard
      tool="speech-codes"
      title="Individual treatment: which code?"
      tag="Changes in 2027"
      intro="92507 is replaced by ten timed codes by clinical area."
    >
      <div className="mt-4 grid gap-3">
        <ChoiceGroup
          label="Date of service"
          value={year}
          onChange={setYear}
          options={[
            {
              value: "2026",
              label: "Through Dec 31, 2026",
            },
            {
              value: "2027",
              label: "From Jan 1, 2027",
            },
          ]}
        />
        {year === "2027" && (
          <ChoiceGroup
            label="Clinical area"
            value={area}
            onChange={setArea}
            options={Object.keys(SPEECH_AREAS).map((item) => ({
              value: item,
              label: SPEECH_AREAS[item][0],
            }))}
          />
        )}
      </div>
      <ToolAnswer answerKey={result.codes.join()}>
        <CodeChips
          codes={result.codes.map((code, index) => ({
            code,
            note: result.timed
              ? index === 0
                ? "first 30 min"
                : "each further 15"
              : "once per session",
          }))}
        />
        <p className="mt-3 text-[0.9375rem] leading-normal text-muted">
          {result.timed
            ? "The new codes are timed, so the minutes documented for each clinical area decide what is billed. Each payer decides when it adopts them."
            : "92507 is billed once per session, through December 31, 2026."}
        </p>
      </ToolAnswer>
    </ToolCard>
  );
}
