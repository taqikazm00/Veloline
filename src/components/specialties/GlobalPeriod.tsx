"use client";

import { useId, useState } from "react";
import { globalPeriodModifier } from "@/lib/billing-rules";
import { ChoiceGroup, NumberField, ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CodeChips } from "@/components/tools/CodeChips";

const REASONS = [
  {
    value: "follow-up",
    label: "Routine follow-up",
    note: "Routine follow-up inside the global period is paid as part of the surgery, not billed again.",
  },
  {
    value: "unrelated-visit",
    label: "An unrelated visit",
    note: "An unrelated visit inside the global period is paid with modifier 24.",
  },
  {
    value: "staged",
    label: "A staged procedure",
    note: "A staged or planned procedure is paid with modifier 58.",
  },
  {
    value: "return-to-or",
    label: "Back to the OR",
    note: "An unplanned return to the operating room for a related procedure takes modifier 78, and doesn’t start a new global period.",
  },
  {
    value: "unrelated-procedure",
    label: "An unrelated procedure",
    note: "A procedure unrelated to the first surgery takes modifier 79, and starts a global period of its own.",
  },
];
export function GlobalPeriod() {
  const id = useId();
  const [period, setPeriod] = useState("90");
  const [day, setDay] = useState("30");
  const [reason, setReason] = useState("unrelated-visit");
  const periodDays = Number(period);
  const dayNumber = Number.parseFloat(day);
  const result = globalPeriodModifier(periodDays, dayNumber, reason)!;
  const position =
    periodDays === 0 ? 100 : Math.min(100, Math.max(0, (dayNumber / periodDays) * 100));
  return (
    <ToolCard
      tool="global-period"
      title="Inside the global period?"
      tag="0 · 10 · 90 days"
      intro="An operation, then a visit or a procedure some days later."
    >
      <div className="mt-4 grid gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[0.9375rem] font-semibold text-ink">
            The operation’s global period
          </span>
          <ChoiceGroup
            label="Global period"
            value={period}
            onChange={setPeriod}
            options={["0", "10", "90"].map((item) => ({
              value: item,
              label: `${item} days`,
            }))}
          />
        </div>
        <NumberField
          id={`${id}-days`}
          label="Days after the surgery"
          unit="days"
          value={day}
          onChange={setDay}
          max={365}
        />
        <div className="relative h-3 rounded-full bg-surface" aria-hidden="true">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-teal/70"
            style={{
              width: "100%",
            }}
          />
          {Number.isFinite(dayNumber) && (
            <span
              className={`absolute -top-1.5 size-6 -translate-x-1/2 rounded-full border-[3px] border-paper ${result.inside ? "bg-ink" : "bg-[var(--alert)]"}`}
              style={{
                left: `${result.inside ? position : 100}%`,
              }}
            />
          )}
        </div>
        <ChoiceGroup
          label="What happened"
          value={reason}
          onChange={setReason}
          options={REASONS.map(({ value, label }) => ({
            value,
            label,
          }))}
        />
      </div>
      <ToolAnswer answerKey={`${periodDays}-${result.inside}-${reason}`}>
        {result.inside ? (
          <>
            {result.modifier ? (
              <CodeChips
                codes={[
                  {
                    code: result.modifier,
                    note: "modifier",
                  },
                ]}
              />
            ) : (
              <p className="font-display text-[1.0625rem] font-bold text-ink">
                Included in the surgery’s payment
              </p>
            )}
            <p className="mt-3 text-[0.9375rem] leading-normal text-muted">
              {REASONS.find((item) => item.value === reason)!.note}
            </p>
          </>
        ) : (
          <>
            <p className="font-display text-[1.0625rem] font-bold text-ink">
              Outside the global period
            </p>
            <p className="mt-1.5 text-[0.9375rem] leading-normal text-muted">
              It is billed as usual, with no global-period modifier.
            </p>
          </>
        )}
        <p className="mt-3 text-[0.8125rem] leading-normal text-muted">
          The visit at which the decision for a major (90-day) operation is made, the day before or
          the day of surgery, takes modifier 57.
        </p>
      </ToolAnswer>
    </ToolCard>
  );
}
