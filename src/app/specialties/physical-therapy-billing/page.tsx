import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  HourglassHighIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react/dist/ssr";
import { EightMinuteCounter } from "@/components/specialties/EightMinuteCounter";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { ReadingLink } from "@/components/ui/ReadingLink";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Physical Therapy Billing Services | Veloline MD",
  description:
    "Veloline MD bills for PT practices: timed units under Medicare’s 8-minute rule, the GP, KX and CQ modifiers, plans of care, progress reports and denials.",
  path: "/specialties/physical-therapy-billing/",
});

const questions = [
  {
    q: "What is Medicare’s 8-minute rule?",
    a: "It is how Medicare turns time into units for timed therapy codes. Add up the minutes of all timed services in the session, then bill one unit for 8 to 22 minutes, two for 23 to 37, three for 38 to 52, and so on in 15-minute steps. A service under 8 minutes can still count toward the total.",
  },
  {
    q: "What is the KX modifier in physical therapy?",
    a: "It tells Medicare that therapy above its yearly threshold is still medically necessary, and that the record shows it. Physical therapy and speech therapy share one threshold, occupational therapy has its own, and CMS sets the amount each year.",
  },
  {
    q: "Do PT services need the GP modifier?",
    a: "Yes for Medicare, and many other payers ask for it too: GP marks a service given under a physical therapy plan of care. Occupational therapy uses GO and speech-language pathology GN.",
  },
  {
    q: "How often does Medicare need a progress report?",
    a: "At least once every 10 treatment days, written by the therapist. It is separate from recertifying the plan of care, which is needed at least every 90 days.",
  },
];

export default function PhysicalTherapyBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/physical-therapy-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Physical therapy" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">Physical therapy billing services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Physical therapy billing is turning each session’s evaluations and timed
                  treatments into billable units, under the plan of care and the modifiers payers
                  require, so the claim matches the minutes documented.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                  <ButtonLink href="#what-we-handle" variant="secondary">
                    What Veloline MD handles
                  </ButtonLink>
                </div>
              </div>
              <figure
                className="relative overflow-hidden rounded-[20px] border border-line bg-paper p-6 shadow-soft md:p-8"
                data-figure="ladder"
                aria-label="Physical therapy: Minutes become units"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Physical therapy</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  Minutes become units
                </p>
                <div className="mt-6">
                  <ol className="grid gap-2">
                    <li className="grid grid-cols-[minmax(0,1fr)_7.5rem] items-center gap-3">
                      <span className="relative h-11 overflow-hidden rounded-control bg-surface">
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 rounded-control"
                          style={{
                            width: "55%",
                            background: "color-mix(in srgb, var(--teal) 18%, var(--surface))",
                          }}
                        />
                        <span className="relative flex h-full items-center px-3.5 text-[0.9375rem] font-semibold text-ink">
                          8–22 min
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          1 unit
                        </span>
                      </span>
                    </li>
                    <li className="grid grid-cols-[minmax(0,1fr)_7.5rem] items-center gap-3">
                      <span className="relative h-11 overflow-hidden rounded-control bg-surface">
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 rounded-control"
                          style={{
                            width: "70%",
                            background:
                              "color-mix(in srgb, var(--teal) 34.66666666666667%, var(--surface))",
                          }}
                        />
                        <span className="relative flex h-full items-center px-3.5 text-[0.9375rem] font-semibold text-ink">
                          23–37 min
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          2 units
                        </span>
                      </span>
                    </li>
                    <li className="grid grid-cols-[minmax(0,1fr)_7.5rem] items-center gap-3">
                      <span className="relative h-11 overflow-hidden rounded-control bg-surface">
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 rounded-control"
                          style={{
                            width: "85%",
                            background:
                              "color-mix(in srgb, var(--teal) 51.333333333333336%, var(--surface))",
                          }}
                        />
                        <span className="relative flex h-full items-center px-3.5 text-[0.9375rem] font-semibold text-ink">
                          38–52 min
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          3 units
                        </span>
                      </span>
                    </li>
                    <li className="grid grid-cols-[minmax(0,1fr)_7.5rem] items-center gap-3">
                      <span className="relative h-11 overflow-hidden rounded-control bg-surface">
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 rounded-control"
                          style={{
                            width: "100%",
                            background: "color-mix(in srgb, var(--teal) 68%, var(--surface))",
                          }}
                        />
                        <span className="relative flex h-full items-center px-3.5 text-[0.9375rem] font-semibold text-ink">
                          53–67 min
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          4 units
                        </span>
                      </span>
                    </li>
                  </ol>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Medicare adds up the timed minutes and bills in 15-minute steps.
                </figcaption>
              </figure>
            </div>
          </section>
        </div>
        <section id="try-it" className="band-teal">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
              <div className="lg:sticky lg:top-28">
                <p className="label-section">Try it</p>
                <h2 className="text-h2 mt-3">Count a session’s units</h2>
                <p className="text-lead measure mt-4 text-muted">
                  Enter the timed minutes from one session. The counter follows Medicare’s 8-minute
                  rule.
                </p>
              </div>
              <EightMinuteCounter />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is PT billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "Minutes become units",
                body: "Most PT treatment codes are timed, such as therapeutic exercise (97110), neuromuscular re-education (97112), manual therapy (97140) and therapeutic activities (97530). Medicare adds up the timed minutes and bills in 15-minute steps: 8 to 22 minutes is one unit, 23 to 37 is two.",
              },
              {
                title: "The plan of care has deadlines",
                body: "Medicare wants the plan of care signed by the physician or NPP within 30 days of the first treatment, recertified at least every 90 days, and a progress report at least every 10 treatment days.",
              },
              {
                title: "Modifiers on every line",
                body: "PT services carry the GP modifier, the KX modifier once a patient’s therapy passes Medicare’s yearly threshold, and the CQ modifier when a physical therapist assistant gave the service, which Medicare pays at a reduced rate.",
              },
              {
                title: "Codes that don’t go together",
                body: "Pairs such as manual therapy and therapeutic activities trip NCCI edits unless they were done in separate intervals and billed with modifier 59 or an X modifier.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for physical therapy practices
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              <li>
                <Link
                  href="/services/medical-coding/"
                  className="group flex h-full gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                >
                  <CodeIcon
                    size={26}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <span>
                    <span className="block font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                      Medical coding
                    </span>
                    <span className="mt-1.5 block text-muted">
                      Each session’s timed minutes counted into units under the 8-minute rule, with
                      the GP, KX and CQ modifiers where they apply.
                    </span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/eligibility-verification/"
                  className="group flex h-full gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                >
                  <IdentificationCardIcon
                    size={26}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <span>
                    <span className="block font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                      Eligibility verification
                    </span>
                    <span className="mt-1.5 block text-muted">
                      Therapy benefits checked before the first visit: visits allowed, copays, and
                      what the plan needs before treatment starts.
                    </span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/claims-submission/"
                  className="group flex h-full gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                >
                  <PaperPlaneTiltIcon
                    size={26}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <span>
                    <span className="block font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                      Claims submission
                    </span>
                    <span className="mt-1.5 block text-muted">
                      Claims checked for a signed plan of care and for code pairs that need a
                      modifier before they are sent.
                    </span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/denial-management/"
                  className="group flex h-full gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                >
                  <ArrowsCounterClockwiseIcon
                    size={26}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <span>
                    <span className="block font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                      Denial management
                    </span>
                    <span className="mt-1.5 block text-muted">
                      Denials for units, modifiers or medical necessity traced to their cause, then
                      corrected or appealed with the treatment notes.
                    </span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ar-follow-up/"
                  className="group flex h-full gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                >
                  <HourglassHighIcon
                    size={26}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <span>
                    <span className="block font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                      A/R follow-up
                    </span>
                    <span className="mt-1.5 block text-muted">
                      Open claims worked by payer and age until they are paid or closed.
                    </span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="text-h2">Further reading</h2>
          <ul className="mt-8 grid gap-3">
            <ReadingLink href="/physical-therapy-billing-coding-mistakes/">
              Physical Therapy Billing Mistakes: How to Spot and Fix Them
            </ReadingLink>
            <ReadingLink href="/medicare-8-minute-rule/">
              Medicare 8-Minute Rule: How to Bill Timed Therapy Units
            </ReadingLink>
          </ul>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Physical therapy billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your physical therapy billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Physical therapy billing services",
            serviceType: "Physical therapy billing",
            description:
              "Physical therapy billing is turning each session’s evaluations and timed treatments into billable units, under the plan of care and the modifiers payers require, so the claim matches the minutes documented.",
            url: "https://www.velolinemd.com/specialties/physical-therapy-billing/",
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
