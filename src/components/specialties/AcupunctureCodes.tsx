"use client";

import { useState } from "react";
import { acupunctureCodes } from "@/lib/billing-rules";
import { ChoiceGroup, ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CodeChips } from "@/components/tools/CodeChips";

const SETS = [1, 2, 3, 4];
export function AcupunctureCodes() {
  const [sets, setSets] = useState("2");
  const [electrical, setElectrical] = useState("no");
  const codes = acupunctureCodes(Number(sets), electrical === "yes");
  return (
    <ToolCard
      tool="acupuncture-codes"
      title="Which acupuncture codes?"
      tag="15-minute increments"
      intro="One-on-one contact in one day’s session."
    >
      <div className="mt-4 grid gap-3">
        <div>
          <p className="text-[0.9375rem] font-semibold text-ink">15-minute increments</p>
          <ChoiceGroup
            label="15-minute increments"
            className="mt-1.5"
            value={sets}
            onChange={setSets}
            options={SETS.map((item) => ({
              value: String(item),
              label: `${item * 15} min`,
            }))}
          />
        </div>
        <div>
          <p className="text-[0.9375rem] font-semibold text-ink">Electrical stimulation</p>
          <ChoiceGroup
            label="Electrical stimulation"
            className="mt-1.5"
            value={electrical}
            onChange={setElectrical}
            options={[
              {
                value: "no",
                label: "Without",
              },
              {
                value: "yes",
                label: "With",
              },
            ]}
          />
        </div>
      </div>
      <ToolAnswer answerKey={codes.map((code) => `${code.code}${code.units}`).join()}>
        <CodeChips codes={codes} />
        <p className="mt-3 text-[0.9375rem] leading-normal text-muted">
          One initial code a day ({electrical === "yes" ? "97813" : "97810"}), and an add-on for
          each further 15 minutes that included re-inserting needles.
        </p>
      </ToolAnswer>
    </ToolCard>
  );
}
