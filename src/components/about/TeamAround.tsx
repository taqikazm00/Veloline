"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { TEAM_ROLES } from "@/lib/practice";
import { SERVICES, servicePath } from "@/lib/site";

function ringPosition(e: number, a: number) {
  const i = (e / a) * 2 * Math.PI - Math.PI / 2;
  return {
    x: 50 + Math.cos(i) * 41,
    y: 50 + Math.sin(i) * 41,
  };
}
export function TeamAround() {
  const [active, setActive] = useState(TEAM_ROLES[0].id);
  const role = TEAM_ROLES.find((item) => item.id === active) ?? TEAM_ROLES[0];
  const service = role.service ? SERVICES.find((item) => item.slug === role.service) : undefined;
  const renderRole = (i: string, n: string, r: string) => (
    <button
      type="button"
      aria-pressed={active === i}
      onClick={() => setActive(i)}
      className={`rounded-full border-[1.5px] font-semibold transition-[border-color,background-color,color] duration-150 hover:border-brand aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white ${r}`}
      key={i}
    >
      {n}
    </button>
  );
  return (
    <div
      className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12"
      data-tool="team-around"
    >
      <div
        className="relative mx-auto hidden aspect-square w-full max-w-[32rem] md:block"
        role="group"
        aria-label="Who works on your account"
      >
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full">
          <circle
            cx="50"
            cy="50"
            r={41}
            fill="none"
            stroke="var(--line)"
            strokeWidth="0.4"
            strokeDasharray="1.2 1.2"
          />
          {TEAM_ROLES.map((item, index) => {
            const r = ringPosition(index, TEAM_ROLES.length);
            return (
              <line
                x1="50"
                y1="50"
                x2={r.x}
                y2={r.y}
                stroke={item.id === active ? "var(--brand)" : "var(--line)"}
                strokeWidth={item.id === active ? 0.8 : 0.4}
                key={item.id}
              />
            );
          })}
        </svg>
        <div className="absolute left-1/2 top-1/2 grid size-[30%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink p-3 text-center font-display text-[1rem] font-bold leading-tight text-white shadow-soft">
          Your practice
        </div>
        {TEAM_ROLES.map((item, index) => {
          const n = ringPosition(index, TEAM_ROLES.length);
          return (
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${n.x}%`,
                top: `${n.y}%`,
              }}
              key={item.id}
            >
              {renderRole(
                item.id,
                item.role,
                "max-w-[9.5rem] border-line bg-paper px-3 py-2 text-center text-[0.8125rem] leading-tight text-ink shadow-soft",
              )}
            </div>
          );
        })}
      </div>
      <div
        role="group"
        aria-label="Who works on your account"
        className="flex flex-wrap gap-1.5 md:hidden"
      >
        {TEAM_ROLES.map((item) =>
          renderRole(
            item.id,
            item.role,
            "min-h-10 border-transparent bg-surface px-3 text-[0.875rem] text-ink",
          ),
        )}
      </div>
      <div
        aria-live="polite"
        className="rounded-panel border border-line bg-paper p-6 shadow-soft md:p-8"
      >
        <div className="tool-answer" data-answer="" key={role.id}>
          <p className="label-section">On your account</p>
          <p className="mt-2 font-display text-[1.5rem] font-bold text-ink">{role.role}</p>
          <p className="mt-3 text-muted">{role.does}</p>
          {service && (
            <Link
              href={servicePath(service.slug)}
              className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand hover:text-link-hover"
            >
              {service.name}: how it works
              <ArrowRightIcon aria-hidden="true" size={16} weight="bold" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
