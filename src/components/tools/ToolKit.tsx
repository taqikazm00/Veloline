"use client";

import type { ReactNode } from "react";

type Option = { value: string; label: string };

export function ToolTag({ children }: { children: ReactNode }) {
  return (
    <span className="mt-0.5 shrink-0 max-[359px]:shrink rounded-full border border-line bg-surface px-2 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.07em] text-muted">
      {children}
    </span>
  );
}
export function ToolAnswer({
  children,
  answerKey,
}: {
  children: ReactNode;
  answerKey?: string | number | null;
}) {
  return (
    <div aria-live="polite" className="mt-5 border-t border-line pt-5">
      <div className="tool-answer" data-answer="" key={answerKey}>
        {children}
      </div>
    </div>
  );
}
export function BigResult({
  children,
  tone = "ink",
}: {
  children: ReactNode;
  tone?: "ink" | "alert" | "teal";
}) {
  return (
    <p
      className={`font-display text-[2rem] font-bold leading-none tabular-nums ${tone === "alert" ? "text-[var(--alert)]" : tone === "teal" ? "text-teal-strong" : "text-ink"}`}
      data-big=""
    >
      {children}
    </p>
  );
}
export function ChoiceGroup({
  label,
  options,
  value,
  onChange,
  className = "",
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap gap-1.5 ${className}`}>
      {options.map((option) => (
        <button
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="tool-choice min-h-10 rounded-full border-[1.5px] border-transparent bg-surface px-3 text-[0.875rem] font-semibold text-ink hover:border-brand aria-pressed:bg-ink aria-pressed:text-white"
          key={option.value}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
export function NumberField({
  id,
  label,
  value,
  onChange,
  unit,
  min = 0,
  max,
  step = 1,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="min-w-0 text-[0.9375rem] font-semibold text-ink">
        {label}
      </label>
      <span className="inline-flex h-11 shrink-0 items-center gap-1 rounded-control border-[1.5px] border-line bg-paper px-3 focus-within:border-brand">
        {unit === "$" && <span className="text-[0.875rem] font-semibold text-muted">$</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-[6rem] max-[359px]:w-[4.5rem] max-[339px]:w-14 bg-transparent text-right font-display text-[1rem] font-bold tabular-nums text-ink outline-none"
        />
        {unit && unit !== "$" && (
          <span className="text-[0.875rem] font-semibold text-muted">{unit}</span>
        )}
      </span>
    </div>
  );
}
export function FactRows({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="mt-4 grid gap-2.5 text-[0.9375rem] leading-normal">
      {rows.map(([e, a]) => (
        <div className="grid grid-cols-[7.5rem_1fr] gap-3" key={e}>
          <dt className="font-semibold text-muted">{e}</dt>
          <dd>{a}</dd>
        </div>
      ))}
    </dl>
  );
}
export function ToolCard({
  title,
  tag,
  intro,
  tool,
  children,
}: {
  title: string;
  tag?: string;
  intro?: string;
  tool: string;
  children: ReactNode;
}) {
  return (
    <div
      className="rounded-panel border border-line bg-paper p-6 shadow-soft md:p-7"
      data-tool={tool}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-[1.0625rem] font-bold leading-snug text-ink">{title}</p>
        {tag && <ToolTag>{tag}</ToolTag>}
      </div>
      {intro && <p className="mt-1 text-[0.9375rem] text-muted">{intro}</p>}
      {children}
    </div>
  );
}
