"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { recommendedReports } from "@/lib/filters";
import { ToolAnswer, ToolCard } from "@/components/tools/ToolKit";
import { CONCERNS } from "@/lib/practice";

export function AuditPrep() {
  const [concerns, setConcerns] = useState(["denials"]);
  const [copied, setCopied] = useState(false);
  const reports = recommendedReports(concerns);
  async function copyList() {
    try {
      await navigator.clipboard.writeText(
        [
          "Reports for the free billing audit (summaries only, no patient names)",
          ...reports.map((report) => `- ${report}`),
        ].join("\n"),
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  }
  return (
    <ToolCard
      tool="audit-prep"
      title="Get ready for your audit"
      tag="Free tool"
      intro="What worries you most? Pick any."
    >
      <div role="group" aria-label="What worries you" className="mt-4 flex flex-wrap gap-1.5">
        {CONCERNS.map((item) => (
          <button
            type="button"
            aria-pressed={concerns.includes(item.id)}
            onClick={() =>
              setConcerns((picked) =>
                picked.includes(item.id)
                  ? picked.filter((entry) => entry !== item.id)
                  : [...picked, item.id],
              )
            }
            className="tool-choice min-h-10 rounded-full border-[1.5px] border-transparent bg-surface px-3 text-[0.875rem] font-semibold text-ink hover:border-brand aria-pressed:bg-ink aria-pressed:text-white"
            key={item.id}
          >
            {item.label}
          </button>
        ))}
      </div>
      <ToolAnswer answerKey={concerns.join(",")}>
        <p className="text-[0.875rem] font-semibold uppercase tracking-[0.07em] text-muted">
          Pull these {reports.length} reports
        </p>
        <ol className="mt-3 grid gap-2 text-[0.9375rem] leading-snug" data-reports="">
          {reports.map((report, index) => (
            <li className="flex gap-3" key={report}>
              <span
                aria-hidden="true"
                className="grid size-6 shrink-0 place-items-center rounded-full bg-surface font-display text-[0.75rem] font-bold text-teal-strong"
              >
                {index + 1}
              </span>
              <span className="text-ink">{report}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 rounded-control bg-surface px-4 py-3 text-[0.875rem] text-muted">
          Summaries only: no patient names, dates of birth or member IDs.
        </p>
        <button
          type="button"
          onClick={copyList}
          className="btn mt-4 inline-flex min-h-11 items-center gap-2 rounded-control border-[1.5px] border-line bg-paper px-4 text-[0.9375rem] font-semibold text-ink hover:border-brand hover:text-brand"
        >
          {copied ? (
            <CheckIcon size={16} weight="bold" aria-hidden="true" />
          ) : (
            <CopyIcon size={16} weight="bold" aria-hidden="true" />
          )}
          {copied ? "Copied" : "Copy the list"}
        </button>
      </ToolAnswer>
    </ToolCard>
  );
}
