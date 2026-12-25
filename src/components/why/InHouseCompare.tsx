"use client";

import { type ReactNode, useId, useState } from "react";
import { compareInHouse } from "@/lib/filters";
import { BigResult, FactRows, NumberField, ToolAnswer, ToolCard } from "@/components/tools/ToolKit";

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const toNumber = (e: string) => (e.trim() === "" ? NaN : Number(e));
export function InHouseCompare() {
  const id = useId();
  const [staff, setStaff] = useState("1");
  const [salary, setSalary] = useState("45000");
  const [benefits, setBenefits] = useState("25");
  const [software, setSoftware] = useState("300");
  const [collections, setCollections] = useState("60000");
  const [rate, setRate] = useState("");
  const ratePct = rate.trim() === "" ? null : toNumber(rate);
  const result = compareInHouse({
    staff: toNumber(staff),
    salary: toNumber(salary),
    benefitsPct: toNumber(benefits),
    softwareMonthly: toNumber(software),
    collectionsMonthly: toNumber(collections),
    ratePct,
  });
  return (
    <ToolCard
      tool="in-house-compare"
      title="In-house or outsourced, in your numbers"
      tag="Example figures"
      intro="Change any figure to your own. Nothing you type leaves this page."
    >
      <div className="mt-5 grid gap-3">
        <NumberField
          id={`${id}-staff`}
          label="People doing your billing"
          value={staff}
          onChange={setStaff}
          step={0.5}
          max={50}
        />
        <NumberField
          id={`${id}-salary`}
          label="Salary, each, a year"
          unit="$"
          value={salary}
          onChange={setSalary}
          step={1000}
        />
        <NumberField
          id={`${id}-benefits`}
          label="Benefits and payroll taxes"
          unit="%"
          value={benefits}
          onChange={setBenefits}
          max={100}
        />
        <NumberField
          id={`${id}-software`}
          label="Billing software and clearinghouse, a month"
          unit="$"
          value={software}
          onChange={setSoftware}
          step={50}
        />
        <NumberField
          id={`${id}-collections`}
          label="What you collect, a month"
          unit="$"
          value={collections}
          onChange={setCollections}
          step={1000}
        />
        <NumberField
          id={`${id}-rate`}
          label="A rate you’ve been quoted (optional)"
          unit="%"
          value={rate}
          onChange={setRate}
          step={0.5}
          max={100}
        />
      </div>
      <ToolAnswer answerKey={`${result.inHouseYear}-${result.breakEvenPct}-${result.difference}`}>
        <p className="text-[0.875rem] font-semibold uppercase tracking-[0.07em] text-muted">
          In-house billing costs you
        </p>
        <BigResult>{dollars.format(result.inHouseYear)}</BigResult>
        <p className="mt-1 text-[0.9375rem] text-muted">
          a year, leaving out cover for leave, and hiring and training when someone moves on.
        </p>
        <FactRows
          rows={[
            [
              "Break-even",
              result.breakEvenPct === null ? (
                "Add what you collect a month to see it."
              ) : (
                <span data-break-even="">
                  Outsourcing costs less than your team at any rate under{" "}
                  <strong className="text-ink">{result.breakEvenPct}%</strong> of collections.
                </span>
              ),
            ],
            ...(result.outsourcedYear !== null && result.difference !== null
              ? ([
                  [
                    "Your quote",
                    <span data-quote="" key="quote">
                      {dollars.format(result.outsourcedYear)} a year:{" "}
                      <strong
                        className={
                          result.difference >= 0 ? "text-teal-strong" : "text-[var(--alert)]"
                        }
                      >
                        {dollars.format(Math.abs(result.difference))}{" "}
                        {result.difference >= 0 ? "less" : "more"}
                      </strong>{" "}
                      than in-house.
                    </span>,
                  ],
                ] as [string, ReactNode][])
              : []),
          ]}
        />
      </ToolAnswer>
    </ToolCard>
  );
}
