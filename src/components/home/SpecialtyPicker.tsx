"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { specialtyPath } from "@/lib/site";

type Rung = { range: string; code: string; label?: string };
type Mark = { at: number; when: string; what: string };
type Card = { title: string; codes: string[]; note: string };
type Figure = { title: string; caption: string } & (
  | { shape: "ladder"; rungs: Rung[] }
  | { shape: "timeline"; marks: Mark[] }
  | { shape: "cards"; cards: Card[] }
);
export type SpecialtyItem = {
  slug: string;
  name: string;
  inSentence: string;
  figure: Figure;
  tool: string;
};
function SpecialtyFigure({ figure, name }: { figure: Figure; name: string }) {
  return (
    <figure
      className="relative overflow-hidden rounded-[20px] border border-line bg-paper p-6 shadow-soft md:p-8"
      data-figure={figure.shape}
      aria-label={`${name}: ${figure.title}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
        style={{
          background: "radial-gradient(circle, var(--teal), transparent 70%)",
        }}
      />
      <p className="label-section">{name}</p>
      <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
        {figure.title}
      </p>
      <div className="mt-6">
        {figure.shape === "ladder" && <Ladder rungs={figure.rungs} />}
        {figure.shape === "timeline" && <Timeline marks={figure.marks} />}
        {figure.shape === "cards" && <CodeCards cards={figure.cards} />}
      </div>
      <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
        {figure.caption}
      </figcaption>
    </figure>
  );
}
function Ladder({ rungs }: { rungs: Rung[] }) {
  return (
    <ol className="grid gap-2">
      {rungs.map((rung, index) => (
        <li className="grid grid-cols-[minmax(0,1fr)_7.5rem] items-center gap-3" key={rung.range}>
          <span className="relative h-11 overflow-hidden rounded-control bg-surface">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 rounded-control"
              style={{
                width: `${40 + ((index + 1) * 60) / rungs.length}%`,
                background: `color-mix(in srgb, var(--teal) ${18 + (index * 50) / Math.max(1, rungs.length - 1)}%, var(--surface))`,
              }}
            />
            <span className="relative flex h-full items-center px-3.5 text-[0.9375rem] font-semibold text-ink">
              {rung.range}
            </span>
          </span>
          <span className="text-right">
            <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
              {rung.code}
            </span>
            {rung.label && <span className="block text-[0.75rem] text-muted">{rung.label}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}
function Timeline({ marks }: { marks: Mark[] }) {
  return (
    <>
      <ol className="relative grid gap-4 border-l-2 border-teal/60 pl-5 sm:sr-only">
        {marks.map((mark) => (
          <li className="relative" key={mark.when}>
            <span
              aria-hidden="true"
              className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
            />
            <span className="block font-display text-[1rem] font-bold text-ink">{mark.when}</span>
            <span className="block text-[0.875rem] text-muted">{mark.what}</span>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="relative hidden h-40 sm:block">
        <div
          className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full"
          style={{
            background: "linear-gradient(90deg, var(--teal), var(--ring-end))",
          }}
        />
        {marks.map((mark, index) => {
          const r =
            mark.at <= 0.05
              ? "left-0"
              : mark.at >= 0.95
                ? "right-0 text-right"
                : "-translate-x-1/2 text-center";
          return (
            <div
              className="absolute inset-y-0"
              style={{
                left: `${mark.at * 100}%`,
              }}
              key={mark.when}
            >
              <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
              <span
                className={`absolute w-32 ${r} ${index % 2 === 0 ? "bottom-[calc(50%+1rem)]" : "top-[calc(50%+1rem)]"}`}
              >
                <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                  {mark.when}
                </span>
                <span className="block text-[0.8125rem] leading-snug text-muted">{mark.what}</span>
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}
function CodeCards({ cards }: { cards: Card[] }) {
  return (
    <ul className={`grid gap-3 ${cards.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
      {cards.map((card, index) => (
        <li
          className="rounded-panel border border-line bg-surface p-4"
          style={{
            transform: `rotate(${(index - (cards.length - 1) / 2) * 1.2}deg)`,
          }}
          key={card.title}
        >
          <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
            {card.title}
          </span>
          <span className="mt-2.5 flex flex-wrap gap-1.5">
            {card.codes.map((code) => (
              <span
                className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white"
                key={code}
              >
                {code}
              </span>
            ))}
          </span>
          <span className="mt-2.5 block text-[0.8125rem] leading-snug text-muted">{card.note}</span>
        </li>
      ))}
    </ul>
  );
}
export function SpecialtyPicker({ items, start }: { items: SpecialtyItem[]; start: string }) {
  const [active, setActive] = useState(start);
  const specialty = items.find((item) => item.slug === active) ?? items[0];
  if (specialty) {
    return (
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div className="contents lg:block">
          <ul
            className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] max-lg:order-1 md:-mx-8 md:px-8 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0"
            aria-label="Specialties"
          >
            {items.map((item) => (
              <li key={item.slug}>
                <Link
                  href={specialtyPath(item.slug)}
                  aria-current={item.slug === specialty.slug ? "true" : undefined}
                  onClick={(event) => {
                    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && event.button === 0) {
                      event.preventDefault();
                      setActive(item.slug);
                      event.currentTarget.scrollIntoView({
                        block: "nearest",
                        inline: "center",
                        behavior: "smooth",
                      });
                    }
                  }}
                  className="tool-choice inline-flex min-h-10 shrink-0 snap-start items-center whitespace-nowrap rounded-full border-[1.5px] border-line bg-paper px-4 text-[0.9375rem] font-semibold text-ink hover:border-brand aria-[current=true]:border-ink aria-[current=true]:bg-ink aria-[current=true]:text-white"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <div aria-live="polite" className="max-lg:order-3 lg:mt-8">
            <p className="label-section">On the {specialty.inSentence} page</p>
            <p className="mt-2 font-display text-[1.25rem] font-bold text-ink">{specialty.tool}</p>
            <Link
              href={specialtyPath(specialty.slug)}
              className="btn mt-5 inline-flex min-h-12 items-center gap-2.5 rounded-control border-[1.5px] border-line bg-paper pl-5 pr-4 font-semibold text-ink hover:border-brand hover:text-brand hover:shadow-soft"
            >
              See {specialty.inSentence} billing
              <ArrowRightIcon
                className="btn-arrow shrink-0"
                size={18}
                weight="bold"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
        <div className="tool-answer max-lg:order-2" key={specialty.slug}>
          <SpecialtyFigure figure={specialty.figure} name={specialty.name} />
        </div>
      </div>
    );
  } else {
    return null;
  }
}
