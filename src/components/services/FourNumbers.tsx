"use client";

import { useId, useState } from "react";
import { cleanClaimRate, daysInAr, denialRate, netCollectionRate } from "@/lib/dates";
import {
  BigResult,
  ChoiceGroup,
  NumberField,
  ToolAnswer,
  ToolCard,
} from "@/components/tools/ToolKit";

const percent = (e: number) => `${e.toFixed(1).replace(/\.0$/, "")}%`;
type Metric = {
  label: string;
  define: string;
  fields: { key: string; label: string; unit?: string; start: string }[];
  work: (figures: number[]) => number | null;
  show: (value: number) => string;
};
const METRICS: Record<string, Metric> = {
  days: {
    label: "Days in A/R",
    define:
      "How long it takes, on average, to collect what you bill: your total A/R divided by your average daily charges.",
    fields: [
      {
        key: "ar",
        label: "Total A/R today",
        unit: "$",
        start: "150000",
      },
      {
        key: "charges",
        label: "Charges, last 90 days",
        unit: "$",
        start: "450000",
      },
    ],
    work: ([e, t]) => daysInAr(e, t),
    show: (e) => `${Math.round(e)} days`,
  },
  net: {
    label: "Net collection rate",
    define:
      "What you collected out of what you could have collected, after contractual adjustments.",
    fields: [
      {
        key: "paid",
        label: "Payments collected",
        unit: "$",
        start: "90000",
      },
      {
        key: "charges",
        label: "Charges",
        unit: "$",
        start: "200000",
      },
      {
        key: "contractual",
        label: "Contractual adjustments",
        unit: "$",
        start: "100000",
      },
    ],
    work: ([e, t, a]) => netCollectionRate(e, t, a),
    show: percent,
  },
  denial: {
    label: "Denial rate",
    define: "The share of claims denied.",
    fields: [
      {
        key: "denied",
        label: "Claims denied",
        start: "75",
      },
      {
        key: "submitted",
        label: "Claims submitted",
        start: "1000",
      },
    ],
    work: ([e, t]) => denialRate(e, t),
    show: percent,
  },
  clean: {
    label: "Clean claim rate",
    define: "The share of claims accepted on the first submission.",
    fields: [
      {
        key: "accepted",
        label: "Accepted first time",
        start: "950",
      },
      {
        key: "submitted",
        label: "Claims submitted",
        start: "1000",
      },
    ],
    work: ([e, t]) => cleanClaimRate(e, t),
    show: percent,
  },
};
export function FourNumbers() {
  const id = useId();
  const [active, setActive] = useState("days");
  const [values, setValues] = useState<Record<string, string>>({});
  const metric = METRICS[active];
  const valueOf = (e: string, t: string) => values[`${active}.${e}`] ?? t;
  const result = metric.work(
    metric.fields.map((field) => Number.parseFloat(valueOf(field.key, field.start))),
  );
  return (
    <ToolCard
      tool="four-numbers"
      title="The four numbers to watch"
      tag="Your figures"
      intro="Pick one, then put in your own figures."
    >
      <ChoiceGroup
        label="Which number"
        className="mt-4"
        value={active}
        onChange={setActive}
        options={Object.keys(METRICS).map((item) => ({
          value: item,
          label: METRICS[item].label,
        }))}
      />
      <p className="mt-4 text-[0.9375rem] leading-normal text-muted">{metric.define}</p>
      <div className="mt-4 grid gap-2.5">
        {metric.fields.map((field) => (
          <NumberField
            id={`${id}-${active}-${field.key}`}
            label={field.label}
            unit={field.unit}
            value={valueOf(field.key, field.start)}
            onChange={(next) =>
              setValues((t) => ({
                ...t,
                [`${active}.${field.key}`]: next,
              }))
            }
            key={`${active}.${field.key}`}
          />
        ))}
      </div>
      <ToolAnswer answerKey={active}>
        <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
          {metric.label}
        </p>
        <div className="mt-2">
          <BigResult>{result === null ? "—" : metric.show(result)}</BigResult>
        </div>
        <p className="mt-2 text-[0.8125rem] text-muted">
          The starting figures are an example: put in your own.
        </p>
      </ToolAnswer>
    </ToolCard>
  );
}
