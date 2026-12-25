"use client";

import { useState } from "react";

type Outcome = { title: string; body: string };
const ROUTES = [
  {
    route: "clean",
    label: "A clean claim",
    colour: "var(--teal-strong)",
  },
  {
    route: "rejected",
    label: "A rejected claim",
    colour: "var(--brand)",
  },
  {
    route: "denied",
    label: "A denied claim",
    colour: "var(--alert)",
  },
];
export function ClaimPath({ rejected, denied }: { rejected: Outcome; denied: Outcome }) {
  const [route, setRoute] = useState("denied");
  const colour = ROUTES.find((item) => item.route === route)!.colour;
  return (
    <div data-claim-path={route}>
      <div role="group" aria-label="Follow a claim" className="mt-8 flex flex-wrap gap-2">
        {ROUTES.map((item) => (
          <button
            type="button"
            aria-pressed={item.route === route}
            onClick={() => setRoute(item.route)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-line bg-paper px-4 text-[0.9375rem] font-semibold text-ink hover:border-brand aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            key={item.route}
          >
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full"
              style={{
                background: item.colour,
              }}
            />
            {item.label}
          </button>
        ))}
      </div>
      <ol className="mt-8 grid md:grid-cols-4">
        {[
          {
            title: "Claim sent",
            body: "Coded, checked and submitted, usually through a clearinghouse.",
            on: ["clean", "rejected", "denied"],
          },
          {
            title: "Front-end checks",
            body: "The clearinghouse and the payer check the data before processing it.",
            on: ["clean", "rejected", "denied"],
            ends: "rejected",
            outcome: rejected,
          },
          {
            title: "Processed",
            body: "The payer adjudicates the claim against the plan and its rules.",
            on: ["clean", "denied"],
            ends: "denied",
            outcome: denied,
          },
          {
            title: "Paid",
            body: "Payment and the remittance reach the practice and are posted.",
            on: ["clean"],
            ends: "clean",
            outcome: {
              title: "Paid first time",
              body: "The aim for every claim. Most of the work to get here happens before the claim is sent.",
            },
          },
        ].map((item) => {
          const a = item.on.includes(route);
          return (
            <li
              data-on={a || undefined}
              className="claim-stop relative border-l-[3px] py-4 pl-6 pr-2 md:border-l-0 md:border-t-[3px] md:pl-0 md:pr-5 md:pt-6"
              style={{
                borderColor: a ? colour : "var(--line)",
              }}
              key={item.title}
            >
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-5 size-4 rounded-full border-[3px] md:-top-[9.5px] md:left-0"
                style={{
                  borderColor: a ? colour : "var(--line)",
                  background: a ? colour : "var(--paper)",
                }}
              />
              <div className={a ? "" : "opacity-45"}>
                <h3 className="font-display text-[1.0625rem] font-bold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-normal text-muted">{item.body}</p>
              </div>
              {item.outcome && (
                <p
                  className="mt-3 rounded-control border px-3.5 py-3 text-[0.9375rem] leading-normal"
                  style={
                    item.ends === route
                      ? {
                          borderColor: colour,
                          background: `color-mix(in srgb, ${colour} 8%, var(--paper))`,
                        }
                      : {
                          borderColor: "var(--line)",
                        }
                  }
                >
                  <b className="text-ink">{item.outcome.title}.</b> {item.outcome.body}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
