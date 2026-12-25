"use client";

import { useId, useState } from "react";
import { MEDICARE_VISIT_CODES, preventiveCode } from "@/lib/billing-rules";
import { ChoiceGroup, NumberField, ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CodeChips } from "@/components/tools/CodeChips";

const PATIENT_TYPES = [
  {
    value: "welcome",
    label: "Welcome to Medicare",
    note: "The one-time preventive visit in the first 12 months of Part B.",
  },
  {
    value: "first-awv",
    label: "First wellness visit",
    note: "The first annual wellness visit: a health risk assessment and a personal prevention plan, not a physical.",
  },
  {
    value: "later-awv",
    label: "Later wellness visits",
    note: "Each annual wellness visit after the first.",
  },
];
export function PreventiveVisit() {
  const id = useId();
  const [payer, setPayer] = useState("other");
  const [age, setAge] = useState("34");
  const [patient, setPatient] = useState("established");
  const [visit, setVisit] = useState("first-awv");
  const code =
    payer === "medicare"
      ? MEDICARE_VISIT_CODES[visit]
      : preventiveCode(Number.parseFloat(age), patient === "established");
  const note =
    payer === "medicare"
      ? PATIENT_TYPES.find((item) => item.value === visit)!.note
      : "Preventive visits are coded by the patient’s age and whether they are new or established. A problem treated in the same visit is billed separately, with modifier 25.";
  return (
    <ToolCard
      tool="preventive-visit"
      title="Which preventive visit code?"
      tag="By age"
      intro="Medicare uses its own codes; other plans code by age."
    >
      <ChoiceGroup
        label="The patient’s plan"
        className="mt-4"
        value={payer}
        onChange={setPayer}
        options={[
          {
            value: "other",
            label: "Commercial or Medicaid",
          },
          {
            value: "medicare",
            label: "Medicare",
          },
        ]}
      />
      <div className="mt-4 grid gap-3">
        {payer === "other" ? (
          <>
            <NumberField
              id={`${id}-age`}
              label="Patient’s age"
              unit="years"
              value={age}
              onChange={setAge}
              max={120}
            />
            <ChoiceGroup
              label="New or established"
              value={patient}
              onChange={setPatient}
              options={[
                {
                  value: "new",
                  label: "New patient",
                },
                {
                  value: "established",
                  label: "Established",
                },
              ]}
            />
          </>
        ) : (
          <ChoiceGroup
            label="Which Medicare visit"
            value={visit}
            onChange={setVisit}
            options={PATIENT_TYPES.map(({ value, label }) => ({
              value,
              label,
            }))}
          />
        )}
      </div>
      <ToolAnswer answerKey={code ?? "none"}>
        {code ? (
          <CodeChips
            codes={[
              {
                code,
              },
            ]}
          />
        ) : (
          <p className="font-display text-[1.0625rem] font-bold text-ink">
            Enter the patient’s age.
          </p>
        )}
        <p className="mt-3 text-[0.9375rem] leading-normal text-muted">{note}</p>
      </ToolAnswer>
    </ToolCard>
  );
}
