"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { formatLongDate } from "@/lib/dates";
import { homeHealthWindows, transitionalCareWindows } from "@/lib/billing-rules";

const today = () => {
  const e = new Date();
  return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
};
const subscribe = () => () => {};
function DateWindowTool({
  tool,
  title,
  tag,
  intro,
  dateLabel,
  deadlines,
  footnote,
}: {
  tool: string;
  title: string;
  tag: string;
  intro: string;
  dateLabel: string;
  deadlines: (day: string) => { label: string; date: string | null; note?: string }[] | null;
  footnote: string;
}) {
  const id = useId();
  const currentDay = useSyncExternalStore(subscribe, today, () => "");
  const [picked, setPicked] = useState<string | null>(null);
  const date = picked ?? currentDay;
  const rows = deadlines(date);
  return (
    <ToolCard tool={tool} title={title} tag={tag} intro={intro}>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-control bg-surface px-3.5 py-3">
        <label htmlFor={`${id}-date`} className="text-[0.9375rem] font-semibold text-ink">
          {dateLabel}
        </label>
        <input
          id={`${id}-date`}
          type="date"
          value={date}
          onChange={(event) => setPicked(event.target.value)}
          className="h-10 rounded-control border-[1.5px] border-line bg-paper px-2.5 text-[0.9375rem] text-ink focus:border-brand focus:outline-none"
        />
      </div>
      <ToolAnswer answerKey={date}>
        {rows ? (
          <ol className="relative grid gap-3 border-l-2 border-teal/60 pl-5">
            {rows.map((item) => (
              <li className="relative" key={item.label}>
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.6rem] top-1.5 size-3 rounded-full border-2 border-paper bg-teal-strong"
                />
                <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-teal-strong">
                  {item.label}
                </p>
                <p
                  className="font-display text-[1.0625rem] font-bold text-ink"
                  data-deadline={item.label}
                >
                  {formatLongDate(item.date)}
                </p>
                {item.note && <p className="text-[0.875rem] text-muted">{item.note}</p>}
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-[0.9375rem] text-muted">Pick a date.</p>
        )}
        <p className="mt-4 text-[0.8125rem] leading-normal text-muted">{footnote}</p>
      </ToolAnswer>
    </ToolCard>
  );
}
export function HomeHealthWindows() {
  return (
    <DateWindowTool
      tool="home-health-windows"
      title="The dates around a start of care"
      tag="Medicare"
      intro="Put in the start of care."
      dateLabel="Start of care"
      deadlines={(e) => {
        const t = homeHealthWindows(e);
        if (t) {
          return [
            {
              label: "Face-to-face encounter from",
              date: t.faceToFaceFrom,
              note: "90 days before the start of care.",
            },
            {
              label: "Notice of admission within five days, by",
              date: t.noticeOfAdmissionBy,
              note: "A late notice cuts the period’s payment for each day it is late.",
            },
            {
              label: "The first 30-day period ends",
              date: t.firstPeriodEnds,
            },
            {
              label: "Face-to-face encounter by",
              date: t.faceToFaceTo,
              note: "30 days after the start of care.",
            },
          ];
        } else {
          return null;
        }
      }}
      footnote="The face-to-face encounter is with the certifying physician or allowed practitioner, who also signs the plan of care before the final claim."
    />
  );
}
export function TransitionalCare() {
  return (
    <DateWindowTool
      tool="transitional-care"
      title="Transitional care deadlines"
      tag="99495 · 99496"
      intro="Put in the discharge date."
      dateLabel="Discharged on"
      deadlines={(e) => {
        const t = transitionalCareWindows(e);
        if (t) {
          return [
            {
              label: "Contact the patient by",
              date: t.contactBy,
              note: "Within two business days of discharge (public holidays not counted out here).",
            },
            {
              label: "Face-to-face visit, for 99496, by",
              date: t.visitBy99496,
              note: "99496 also needs high-complexity decision making.",
            },
            {
              label: "Face-to-face visit, for 99495, by",
              date: t.visitBy99495,
            },
            {
              label: "The 30 days end",
              date: t.periodEnds,
            },
          ];
        } else {
          return null;
        }
      }}
      footnote="Transitional care management covers the 30 days after a patient leaves a hospital or facility."
    />
  );
}
