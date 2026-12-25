"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, CaretDownIcon } from "@phosphor-icons/react";

export type SymptomRoute = {
  says: string;
  href: string;
  name: string;
  inSentence: string;
  summary: string;
  stage?: string;
  starts: string[];
  tool?: string;
};
function RouteAnswer({ route }: { route: SymptomRoute }) {
  return (
    <div
      className="tool-answer relative overflow-hidden rounded-[20px] border border-line bg-paper p-6 shadow-soft md:p-8"
      data-route=""
      key={route.says}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full opacity-[0.14]"
        style={{
          background: "radial-gradient(circle, var(--teal), transparent 70%)",
        }}
      />
      <p className="label-section">{route.stage ?? "Behind every stage"}</p>
      <p className="mt-2 font-display text-[1.625rem] font-bold leading-tight text-ink">
        {route.name}
      </p>
      <p className="mt-2 text-[1rem] leading-normal text-muted">{route.summary}</p>
      {route.starts.length > 0 && (
        <>
          <p className="mt-6 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-ink">
            Where it usually starts
          </p>
          <ul className="mt-2.5 grid gap-1.5">
            {route.starts.map((start) => (
              <li className="flex items-start gap-2.5 text-[0.9375rem] text-text" key={start}>
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-strong"
                />
                {start}
              </li>
            ))}
          </ul>
        </>
      )}
      {route.tool && (
        <p className="mt-6 rounded-control bg-surface px-4 py-3 text-[0.9375rem] text-ink">
          <b>Try it on the page:</b> {route.tool}
        </p>
      )}
      <Link
        href={route.href}
        className="btn mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-control bg-cta pl-5 pr-4 font-semibold text-white shadow-soft hover:bg-cta-strong hover:shadow-lift"
      >
        See {route.inSentence}
        <ArrowRightIcon className="btn-arrow shrink-0" size={18} weight="bold" aria-hidden="true" />
      </Link>
    </div>
  );
}
export function SymptomRouter({ routes }: { routes: SymptomRoute[] }) {
  const [active, setActive] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const current = routes[active];
  if (current) {
    return (
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <ul className="grid gap-2" aria-label="What’s slipping">
          {routes.map((route, index) => {
            const p = index === active && !collapsed;
            return (
              <li
                ref={(node) => {
                  items.current[index] = node;
                }}
                className="scroll-mt-24"
                key={route.says}
              >
                <Link
                  href={route.href}
                  aria-current={index === active ? "true" : undefined}
                  aria-expanded={p}
                  onClick={(event) => {
                    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && event.button === 0) {
                      event.preventDefault();
                      const stacked = window.matchMedia("(max-width: 1023.98px)").matches;
                      if (stacked && index === active) {
                        setCollapsed((e) => !e);
                      } else {
                        setActive(index);
                        setCollapsed(false);
                        if (stacked) {
                          requestAnimationFrame(() =>
                            items.current[index]?.scrollIntoView({
                              block: "nearest",
                              behavior: "smooth",
                            }),
                          );
                        }
                      }
                    }
                  }}
                  className="tool-choice group flex min-h-12 items-center justify-between gap-3 rounded-control border-[1.5px] border-line bg-paper px-4 text-left text-[1rem] font-semibold text-ink hover:border-brand aria-[current=true]:border-ink aria-[current=true]:bg-ink aria-[current=true]:text-white"
                >
                  <span>“{route.says}”</span>
                  <ArrowRightIcon
                    aria-hidden="true"
                    size={18}
                    weight="bold"
                    className="shrink-0 opacity-40 group-aria-[current=true]:opacity-100 max-lg:hidden"
                  />
                  <CaretDownIcon
                    aria-hidden="true"
                    size={18}
                    weight="bold"
                    className="shrink-0 opacity-50 transition-transform duration-200 group-aria-expanded:rotate-180 group-aria-expanded:opacity-100 lg:hidden"
                  />
                </Link>
                {p && (
                  <div className="mt-2 lg:hidden" aria-live="polite" data-inline-answer="">
                    <RouteAnswer route={current} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <div aria-live="polite" className="sticky top-28 max-lg:hidden">
          <RouteAnswer route={current} />
        </div>
      </div>
    );
  } else {
    return null;
  }
}
