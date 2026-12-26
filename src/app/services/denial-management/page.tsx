import Link from "next/link";
import {
  FileMagnifyingGlassIcon,
  HourglassHighIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ClaimPath } from "@/components/services/ClaimPath";
import { DenialDecoder } from "@/components/services/DenialDecoder";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ChipLink } from "@/components/ui/ChipLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { ReadingLink } from "@/components/ui/ReadingLink";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Denial Management Services | Veloline MD",
  description:
    "Denial management services: Veloline MD traces each denied claim to its cause, corrects or appeals it, and fixes the cause so the same denial stops coming back.",
  path: "/services/denial-management/",
});

const rejected = {
  title: "Rejected",
  body: "The claim failed the clearinghouse or payer checks before it was processed, usually for missing or invalid data. It is corrected and sent again. There is nothing to appeal yet.",
};

const denied = {
  title: "Denied",
  body: "The payer processed the claim and refused to pay all or part of it. It needs a correction, a reconsideration or a formal appeal, within that payer’s deadline.",
};

const questions = [
  {
    q: "Does Veloline MD offer denial management for medical practices?",
    a: "Yes. Veloline MD is a medical billing company with a dedicated billing team, and denial management is one of its services for medical practices. We read the remittance and the denial codes to find the real cause, correct and resubmit the claim or appeal it, and follow it with the payer until it is paid or closed with a reason. Repeat denials are traced back to the step that caused them.",
  },
  {
    q: "What is the difference between a rejected claim and a denied claim?",
    a: "A rejected claim never reached processing: it failed the clearinghouse or payer checks, usually for missing or invalid data, and it is corrected and resubmitted. A denied claim was processed and the payer refused to pay it, so it needs a correction, a reconsideration or an appeal.",
  },
  {
    q: "How long do we have to appeal a denied claim?",
    a: "It depends on the payer. For Medicare Part A and Part B, the first appeal (a redetermination) must be filed within 120 days of receiving the initial determination. Commercial payers set their own limits in their provider contracts and manuals, so each appeal is worked to that payer’s deadline.",
  },
  {
    q: "Will we see why our claims were denied?",
    a: "Yes. Each month you see denials broken down by reason and by payer, the appeals still open, and what was recovered, so the causes can be fixed where they start.",
  },
];

export default function DenialManagementPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/services/denial-management/"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services/" },
                { label: "Denial management" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper py-1.5 pl-1.5 pr-4 text-[0.84375rem] font-semibold leading-tight text-ink transition-[border-color,box-shadow] duration-150 hover:border-brand hover:shadow-soft"
                >
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <circle
                      cx="16"
                      cy="16"
                      r={11}
                      fill="none"
                      stroke="var(--line)"
                      strokeWidth="2"
                    />
                    <circle cx={16} cy={5} r={2.6} fill="var(--teal)" opacity={0.6} />
                    <circle
                      cx={25.526279441628827}
                      cy={10.5}
                      r={2.6}
                      fill="var(--teal)"
                      opacity={0.6}
                    />
                    <circle
                      cx={25.526279441628827}
                      cy={21.5}
                      r={2.6}
                      fill="var(--teal)"
                      opacity={0.6}
                    />
                    <circle cx={16} cy={27} r={4} fill="var(--brand)" opacity={1} />
                    <circle
                      cx={6.473720558371173}
                      cy={21.5}
                      r={2.6}
                      fill="var(--teal)"
                      opacity={0.6}
                    />
                    <circle
                      cx={6.473720558371175}
                      cy={10.5}
                      r={2.6}
                      fill="var(--teal)"
                      opacity={0.6}
                    />
                  </svg>
                  <span>
                    Stage 4 of 6 · Denials
                    <span className="block text-[0.75rem] font-medium text-muted">
                      where this sits in your revenue cycle
                    </span>
                  </span>
                </Link>
                <h1 className="text-h1 mt-5">Denial management services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Denial management is the work of finding out why a payer refused a claim,
                  correcting or appealing it, and fixing the cause so the same denial does not come
                  back.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                  <ButtonLink href="#how-we-work" variant="secondary">
                    How we work a denial
                  </ButtonLink>
                </div>
              </div>
              <DenialDecoder />
            </div>
          </section>
        </div>
        <section className="band-teal">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="reveal max-w-3xl">
              <h2 className="text-h2">Rejected or denied? The difference decides the fix.</h2>
              <p className="text-lead measure mt-4 text-muted">
                Both stop a claim from being paid, but they happen at different points and need
                different work.
              </p>
            </div>
            <ClaimPath rejected={rejected} denied={denied} />
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why claims get denied</h2>
          <p className="text-lead measure mt-4 text-muted">
            Each cause has its own reason codes. Pick one to read it in the decoder.
          </p>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            <li className="reveal border-t-2 border-teal/60 pt-5">
              <h3 className="text-h3">Coding errors</h3>
              <p className="mt-2 text-muted">
                Codes the documentation does not support, missing modifiers, or procedures that do
                not match the diagnosis.
              </p>
              <ul
                className="mt-3.5 flex flex-wrap gap-1.5"
                aria-label="Reason codes: Coding errors"
              >
                <li>
                  <a
                    href="#code-CO-4"
                    className="inline-flex min-h-8 items-center rounded-full border border-line bg-paper px-2.5 font-display text-[0.8125rem] font-bold tabular-nums text-ink hover:border-brand hover:text-link-hover"
                  >
                    CO-4
                  </a>
                </li>
                <li>
                  <a
                    href="#code-CO-11"
                    className="inline-flex min-h-8 items-center rounded-full border border-line bg-paper px-2.5 font-display text-[0.8125rem] font-bold tabular-nums text-ink hover:border-brand hover:text-link-hover"
                  >
                    CO-11
                  </a>
                </li>
              </ul>
            </li>
            <li className="reveal border-t-2 border-teal/60 pt-5">
              <h3 className="text-h3">Patient and coverage details</h3>
              <p className="mt-2 text-muted">
                A wrong member ID, coverage that lapsed, or details that do not match the payer’s
                records.
              </p>
              <ul
                className="mt-3.5 flex flex-wrap gap-1.5"
                aria-label="Reason codes: Patient and coverage details"
              >
                <li>
                  <a
                    href="#code-CO-16"
                    className="inline-flex min-h-8 items-center rounded-full border border-line bg-paper px-2.5 font-display text-[0.8125rem] font-bold tabular-nums text-ink hover:border-brand hover:text-link-hover"
                  >
                    CO-16
                  </a>
                </li>
                <li>
                  <a
                    href="#code-CO-27"
                    className="inline-flex min-h-8 items-center rounded-full border border-line bg-paper px-2.5 font-display text-[0.8125rem] font-bold tabular-nums text-ink hover:border-brand hover:text-link-hover"
                  >
                    CO-27
                  </a>
                </li>
                <li>
                  <a
                    href="#code-CO-22"
                    className="inline-flex min-h-8 items-center rounded-full border border-line bg-paper px-2.5 font-display text-[0.8125rem] font-bold tabular-nums text-ink hover:border-brand hover:text-link-hover"
                  >
                    CO-22
                  </a>
                </li>
              </ul>
            </li>
            <li className="reveal border-t-2 border-teal/60 pt-5">
              <h3 className="text-h3">Bundling and unbundling</h3>
              <p className="mt-2 text-muted">
                Services billed separately that the payer pays as one, or one service split into
                several.
              </p>
              <ul
                className="mt-3.5 flex flex-wrap gap-1.5"
                aria-label="Reason codes: Bundling and unbundling"
              >
                <li>
                  <a
                    href="#code-CO-97"
                    className="inline-flex min-h-8 items-center rounded-full border border-line bg-paper px-2.5 font-display text-[0.8125rem] font-bold tabular-nums text-ink hover:border-brand hover:text-link-hover"
                  >
                    CO-97
                  </a>
                </li>
              </ul>
            </li>
            <li className="reveal border-t-2 border-teal/60 pt-5">
              <h3 className="text-h3">Missing authorization</h3>
              <p className="mt-2 text-muted">
                Services that needed a prior authorization or referral the claim cannot show.
              </p>
              <ul
                className="mt-3.5 flex flex-wrap gap-1.5"
                aria-label="Reason codes: Missing authorization"
              >
                <li>
                  <a
                    href="#code-CO-197"
                    className="inline-flex min-h-8 items-center rounded-full border border-line bg-paper px-2.5 font-display text-[0.8125rem] font-bold tabular-nums text-ink hover:border-brand hover:text-link-hover"
                  >
                    CO-197
                  </a>
                </li>
              </ul>
            </li>
            <li className="reveal border-t-2 border-teal/60 pt-5">
              <h3 className="text-h3">Late filing</h3>
              <p className="mt-2 text-muted">
                Claims that reached the payer after its timely-filing limit.
              </p>
              <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label="Reason codes: Late filing">
                <li>
                  <a
                    href="#code-CO-29"
                    className="inline-flex min-h-8 items-center rounded-full border border-line bg-paper px-2.5 font-display text-[0.8125rem] font-bold tabular-nums text-ink hover:border-brand hover:text-link-hover"
                  >
                    CO-29
                  </a>
                </li>
              </ul>
            </li>
            <li className="reveal border-t-2 border-teal/60 pt-5">
              <h3 className="text-h3">Medical necessity</h3>
              <p className="mt-2 text-muted">
                Services the payer decided the record does not show were needed.
              </p>
              <ul
                className="mt-3.5 flex flex-wrap gap-1.5"
                aria-label="Reason codes: Medical necessity"
              >
                <li>
                  <a
                    href="#code-CO-50"
                    className="inline-flex min-h-8 items-center rounded-full border border-line bg-paper px-2.5 font-display text-[0.8125rem] font-bold tabular-nums text-ink hover:border-brand hover:text-link-hover"
                  >
                    CO-50
                  </a>
                </li>
              </ul>
            </li>
          </ul>
        </section>
        <section id="how-we-work" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
              <div>
                <h2 className="reveal text-h2">The denial management process, step by step</h2>
                <div className="mt-10">
                  <ProcessSteps
                    steps={[
                      {
                        title: "Find the real cause",
                        body: "We read the remittance and the denial codes, not just the headline reason, and confirm what actually went wrong.",
                      },
                      {
                        title: "Route it to the right specialist",
                        body: "Each denial is grouped by cause and handed to the person who fixes that kind of problem: coding, eligibility or payer follow-up.",
                      },
                      {
                        title: "Correct, resubmit or appeal",
                        body: "What can be fixed is corrected and resubmitted. What the payer got wrong is appealed, with the documentation the appeal needs.",
                      },
                      {
                        title: "Follow up until it is resolved",
                        body: "Open denials are tracked and chased with the payer until the claim is paid or closed with a reason.",
                      },
                      {
                        title: "Fix the cause upstream",
                        body: "Repeat denials are traced back to eligibility, coding or documentation, and the step that caused them is changed.",
                      },
                    ]}
                  />
                </div>
              </div>
              <aside className="lg:pt-2">
                <div className="reveal lg:sticky lg:top-28">
                  <div
                    className="rounded-panel border border-line bg-paper p-6 shadow-soft md:p-7"
                    data-report=""
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-h3">What you see each month</h3>
                      <span className="mt-1 shrink-0 rounded-full border border-line bg-surface px-2 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.07em] text-muted">
                        Example month
                      </span>
                    </div>
                    <ul className="mt-5 grid gap-6">
                      <li>
                        <p className="text-[0.9375rem] font-semibold text-ink">
                          Denials by reason and by payer
                        </p>
                        <div className="mt-3 grid gap-2" aria-hidden="true">
                          <div className="grid grid-cols-[6.5rem_1fr_1.5rem] items-center gap-2.5 text-[0.875rem]">
                            <span className="text-muted">Coverage</span>
                            <span className="h-2.5 overflow-hidden rounded-full bg-surface">
                              <span
                                className="block h-full rounded-full"
                                style={{
                                  width: "100%",
                                  background:
                                    "linear-gradient(90deg, var(--teal), var(--ring-end))",
                                }}
                              />
                            </span>
                            <span className="text-right tabular-nums text-text">14</span>
                          </div>
                          <div className="grid grid-cols-[6.5rem_1fr_1.5rem] items-center gap-2.5 text-[0.875rem]">
                            <span className="text-muted">Coding</span>
                            <span className="h-2.5 overflow-hidden rounded-full bg-surface">
                              <span
                                className="block h-full rounded-full"
                                style={{
                                  width: "64.28571428571429%",
                                  background:
                                    "linear-gradient(90deg, var(--teal), var(--ring-end))",
                                }}
                              />
                            </span>
                            <span className="text-right tabular-nums text-text">9</span>
                          </div>
                          <div className="grid grid-cols-[6.5rem_1fr_1.5rem] items-center gap-2.5 text-[0.875rem]">
                            <span className="text-muted">Authorization</span>
                            <span className="h-2.5 overflow-hidden rounded-full bg-surface">
                              <span
                                className="block h-full rounded-full"
                                style={{
                                  width: "35.714285714285715%",
                                  background:
                                    "linear-gradient(90deg, var(--teal), var(--ring-end))",
                                }}
                              />
                            </span>
                            <span className="text-right tabular-nums text-text">5</span>
                          </div>
                          <div className="grid grid-cols-[6.5rem_1fr_1.5rem] items-center gap-2.5 text-[0.875rem]">
                            <span className="text-muted">Bundling</span>
                            <span className="h-2.5 overflow-hidden rounded-full bg-surface">
                              <span
                                className="block h-full rounded-full"
                                style={{
                                  width: "21.428571428571427%",
                                  background:
                                    "linear-gradient(90deg, var(--teal), var(--ring-end))",
                                }}
                              />
                            </span>
                            <span className="text-right tabular-nums text-text">3</span>
                          </div>
                          <div className="grid grid-cols-[6.5rem_1fr_1.5rem] items-center gap-2.5 text-[0.875rem]">
                            <span className="text-muted">Late filing</span>
                            <span className="h-2.5 overflow-hidden rounded-full bg-surface">
                              <span
                                className="block h-full rounded-full"
                                style={{
                                  width: "7.142857142857142%",
                                  background:
                                    "linear-gradient(90deg, var(--teal), var(--ring-end))",
                                }}
                              />
                            </span>
                            <span className="text-right tabular-nums text-text">1</span>
                          </div>
                        </div>
                      </li>
                      <li>
                        <p className="text-[0.9375rem] font-semibold text-ink">
                          Appeals in progress and their deadlines
                        </p>
                        <div className="mt-2 grid gap-2 text-[0.875rem]" aria-hidden="true">
                          <div className="flex justify-between gap-3 border-b border-dashed border-line pb-2">
                            <span>
                              <b className="font-display tabular-nums text-ink">CO-50</b> · Payer{" "}
                              <span className="inline-block h-[0.8em] w-10 rounded-[3px] bg-line align-middle" />
                            </span>
                            <span className="tabular-nums text-muted">due in 41 days</span>
                          </div>
                          <div className="flex justify-between gap-3 border-b border-dashed border-line pb-2">
                            <span>
                              <b className="font-display tabular-nums text-ink">CO-197</b> · Payer{" "}
                              <span className="inline-block h-[0.8em] w-10 rounded-[3px] bg-line align-middle" />
                            </span>
                            <span className="tabular-nums text-muted">due in 12 days</span>
                          </div>
                        </div>
                      </li>
                      <li>
                        <p className="text-[0.9375rem] font-semibold text-ink">
                          What was recovered, and what was written off and why
                        </p>
                        <div className="mt-2 grid grid-cols-2 gap-2.5" aria-hidden="true">
                          <span className="rounded-control bg-surface px-3.5 py-3">
                            <b className="block font-display text-ink">Recovered</b>
                            <span className="text-[0.8125rem] text-muted">by claim</span>
                          </span>
                          <span className="rounded-control bg-surface px-3.5 py-3">
                            <b className="block font-display text-ink">Written off</b>
                            <span className="text-[0.8125rem] text-muted">with the reason</span>
                          </span>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
        <section
          aria-labelledby="calculator-teaser"
          className="mx-auto max-w-[72rem] px-5 pb-20 md:px-8 md:pb-28"
        >
          <div
            className="grid items-center gap-6 rounded-[20px] p-7 md:p-10 lg:grid-cols-[1.4fr_1fr]"
            style={{
              background:
                "linear-gradient(120deg, color-mix(in srgb, var(--brand) 9%, var(--paper)), color-mix(in srgb, var(--teal) 14%, var(--paper)))",
            }}
          >
            <div>
              <p className="label-section">Free tool</p>
              <h2 id="calculator-teaser" className="text-h2 mt-2.5">
                What are denials costing your practice?
              </h2>
              <p className="measure mt-3 text-muted">
                A few numbers you already know. See the rework cost and what never comes back, with
                every assumption shown.
              </p>
              <ButtonLink href="/denial-cost-calculator/" variant="primary" className="mt-6">
                Open the calculator
              </ButtonLink>
            </div>
            <dl className="flex flex-wrap gap-2.5" aria-label="The calculator starts from">
              <div className="rounded-control bg-paper px-3.5 py-3">
                <dt className="text-[0.8125rem] text-muted">Claims a month</dt>
                <dd className="font-display text-[1.125rem] font-bold tabular-nums text-ink">
                  1,000
                </dd>
              </div>
              <div className="rounded-control bg-paper px-3.5 py-3">
                <dt className="text-[0.8125rem] text-muted">Denial rate</dt>
                <dd className="font-display text-[1.125rem] font-bold tabular-nums text-ink">
                  7.5%
                </dd>
              </div>
              <div className="rounded-control bg-paper px-3.5 py-3">
                <dt className="text-[0.8125rem] text-muted">Average paid</dt>
                <dd className="font-display text-[1.125rem] font-bold tabular-nums text-ink">
                  $120
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="border-t border-line">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 grid gap-12 py-20 md:py-24 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="text-h2">Related billing services</h2>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                <li>
                  <Link
                    href="/services/claims-submission/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <PaperPlaneTiltIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        Claims submission
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        Charges entered, scrubbed and submitted clean, then tracked to a decision.
                      </span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/ar-follow-up/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <HourglassHighIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        A/R follow-up
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        Unpaid claims worked by age and value until they are paid or closed.
                      </span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/eligibility-verification/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <IdentificationCardIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        Eligibility verification
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        Coverage and benefits checked before the visit, so claims do not fail on
                        eligibility.
                      </span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/auditing-and-compliance/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <FileMagnifyingGlassIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        {"Auditing & compliance"}
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        Regular reviews of coding and billing against payer and CMS rules.
                      </span>
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
            <div className="grid content-start gap-10">
              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">
                  Related specialties
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  <ChipLink href="/specialties/behavioral-health-billing/">
                    Behavioral health
                  </ChipLink>
                  <ChipLink href="/specialties/physical-therapy-billing/">
                    Physical therapy
                  </ChipLink>
                  <ChipLink href="/specialties/dme-billing/">DME</ChipLink>
                  <ChipLink href="/specialties/laboratory-billing/">Laboratory</ChipLink>
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Further reading</h2>
                <ul className="mt-4 grid gap-3">
                  <ReadingLink href="/prior-authorization-rules-2026-2027/">
                    Prior Authorization Rules 2026–27: What Practices Must Know
                  </ReadingLink>
                  <ReadingLink href="/top-reasons-medical-claims-denied-how-to-stop-it/">
                    Why Medical Claims Get Denied, and How to Stop Each One
                  </ReadingLink>
                  <ReadingLink href="/5-essential-denial-management-tips-for-healthcare-providers/">
                    Denial Management Tips Your Practice Can Start This Week
                  </ReadingLink>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Denial management questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out what denials are costing your practice." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Denial management services",
            serviceType: "Denial management",
            description:
              "Denial management is the work of finding out why a payer refused a claim, correcting or appealing it, and fixing the cause so the same denial does not come back.",
            url: "https://www.velolinemd.com/services/denial-management/",
            areaServed: { "@type": "Country", name: "United States" },
            provider: {
              "@type": "Organization",
              name: "Veloline MD",
              url: "https://www.velolinemd.com",
            },
          }}
        />
      </article>
    </>
  );
}
