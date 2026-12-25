"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { MagnifyingGlassIcon, PlusIcon } from "@phosphor-icons/react";
import type { FaqGroup } from "@/content/faq";
import { countQuestions, filterFaq } from "@/lib/filters";
import { Unconfirmed } from "@/components/ui/Unconfirmed";

const FILTERS = [
  {
    id: "all",
    label: "All",
  },
  {
    id: "general",
    label: "Working with us",
  },
  {
    id: "service",
    label: "Services",
  },
  {
    id: "specialty",
    label: "Specialties",
  },
];
export function FaqFinder({ groups }: { groups: FaqGroup[] }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const results = filterFaq(groups, query, filter);
  const shown = countQuestions(results);
  const total = countQuestions(groups);
  return (
    <div data-tool="faq-finder">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label htmlFor={`${id}-q`} className="relative block w-full md:max-w-md">
          <span className="sr-only">Search the questions</span>
          <MagnifyingGlassIcon
            aria-hidden="true"
            size={20}
            weight="bold"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            id={`${id}-q`}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search: contract, HIPAA, modifier 25…"
            className="h-12 w-full rounded-control border-[1.5px] border-line bg-paper pl-11 pr-4 text-ink outline-none placeholder:text-muted focus:border-brand"
          />
        </label>
        <div role="group" aria-label="Topic" className="flex flex-wrap gap-1.5">
          {FILTERS.map((item) => (
            <button
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className="tool-choice min-h-10 rounded-full border-[1.5px] border-transparent bg-surface px-3 text-[0.875rem] font-semibold text-ink hover:border-brand aria-pressed:bg-ink aria-pressed:text-white"
              key={item.id}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-5 text-[0.9375rem] text-muted" aria-live="polite" data-count="">
        {shown === total ? `${total} questions` : `${shown} of ${total} questions`}
        {shown === 0 && ": nothing matches. Try fewer words, or ask us in your free consultation."}
      </p>
      <div className="mt-8 grid gap-12">
        {results.map((result) => (
          <section aria-labelledby={`${id}-${result.id}`} key={result.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2
                id={`${id}-${result.id}`}
                className="font-display text-[1.375rem] font-bold text-ink"
              >
                {result.label}
              </h2>
              {result.href && (
                <Link
                  href={result.href}
                  className="text-[0.9375rem] font-semibold text-brand hover:text-link-hover"
                >
                  {result.kind === "specialty" ? "The specialty page" : "The service page"}
                </Link>
              )}
            </div>
            <div className="mt-4 divide-y divide-line border-y border-line">
              {result.items.map((item) => (
                <details
                  className="group py-1"
                  open={query.trim() !== "" && shown <= 3}
                  key={item.q}
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 font-display text-[1.0625rem] font-semibold text-ink hover:text-link-hover [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <PlusIcon
                      aria-hidden="true"
                      size={20}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-teal-strong transition-transform duration-200 group-open:rotate-45"
                    />
                  </summary>
                  <div className="measure pb-5 pr-10 text-muted">
                    <Unconfirmed confirmed={item.confirmed !== false}>{item.a}</Unconfirmed>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
