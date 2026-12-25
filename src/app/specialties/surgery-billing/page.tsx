import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  HourglassHighIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react/dist/ssr";
import { GlobalPeriod } from "@/components/specialties/GlobalPeriod";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "General Surgery Billing Services | Veloline MD",
  description:
    "Veloline MD bills for surgeons: global periods, modifiers 24, 25, 57, 58, 78 and 79, multiple procedures, NCCI edits, operative-note coding and denials.",
  path: "/specialties/surgery-billing/",
});

const questions = [
  {
    q: "What is a global surgical period?",
    a: "The time around an operation whose routine care is paid as part of the surgery: 0 or 10 days for minor procedures and 90 days for major ones. For a major operation it includes the visit the day before or the day of surgery and the routine follow-up visits.",
  },
  {
    q: "What is the difference between modifier 25 and modifier 57?",
    a: "Both mark a visit on the same day as a procedure as paid on its own. Modifier 57 is for the visit at which the decision for a major (90-day) operation was made, the day before or the day of surgery. Modifier 25 is for a significant, separate problem treated on the same day as a minor procedure.",
  },
  {
    q: "When are modifiers 78 and 79 used?",
    a: "During a procedure’s global period. 78 is for an unplanned return to the operating room for a related procedure, such as treating a complication; 79 is for a procedure unrelated to the first surgery. A 78 procedure doesn’t start a new global period; a 79 procedure does.",
  },
];

export default function SurgeryBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/surgery-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Surgery" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">General surgery billing services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  General surgery billing is coding each operation from the operative note and
                  billing the care around it within the procedure’s global period, with the
                  modifiers that show which visits and procedures are paid on their own.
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
                data-figure="timeline"
                aria-label="Surgery: The global period bundles care"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Surgery</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  The global period bundles care
                </p>
                <div className="mt-6">
                  <ol className="relative grid gap-4 border-l-2 border-teal/60 pl-5 sm:sr-only">
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Day before
                      </span>
                      <span className="block text-[0.875rem] text-muted">decision visit, 57</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Surgery
                      </span>
                      <span className="block text-[0.875rem] text-muted">day 0</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        10 days
                      </span>
                      <span className="block text-[0.875rem] text-muted">minor procedures</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        90 days
                      </span>
                      <span className="block text-[0.875rem] text-muted">major operations</span>
                    </li>
                  </ol>
                  <div aria-hidden="true" className="relative hidden h-40 sm:block">
                    <div
                      className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full"
                      style={{ background: "linear-gradient(90deg, var(--teal), var(--ring-end))" }}
                    />
                    <div className="absolute inset-y-0" style={{ left: "0%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 left-0 bottom-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          Day before
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          decision visit, 57
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "8%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 -translate-x-1/2 text-center top-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          Surgery
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          day 0
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "20%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 -translate-x-1/2 text-center bottom-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          10 days
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          minor procedures
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "100%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 right-0 text-right top-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          90 days
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          major operations
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Inside it, a visit or procedure is paid only with the right modifier.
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
                <h2 className="text-h2 mt-3">Check a visit inside the global period</h2>
                <p className="text-lead measure mt-4 text-muted">
                  Inside a global period, a visit or procedure is paid only with the right modifier.
                </p>
              </div>
              <GlobalPeriod />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is surgical billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "The global period bundles care",
                body: "Each surgical code has a global period of 0, 10 or 90 days. For a major operation, Medicare includes the visit the day before or the day of surgery and routine follow-up for 90 days in one payment.",
              },
              {
                title: "Modifiers decide what is paid",
                body: "Inside a global period, a visit or procedure is paid only with the right modifier: 57 for the decision for surgery, 24 for an unrelated visit, 58 for a staged procedure, 78 for an unplanned return to the operating room and 79 for an unrelated procedure.",
              },
              {
                title: "Multiple procedures and edits",
                body: "When several procedures are done in one session, payers pay the second and later ones at a reduced rate, and NCCI edits bundle a procedure that is part of another unless the note supports modifier 59 or an X modifier.",
              },
              {
                title: "The operative note decides the code",
                body: "The approach, the size and depth, and what was repaired or removed all change the CPT code, so codes come from the operative note, not from the procedure that was scheduled.",
              },
              {
                title: "Assistants and co-surgeons",
                body: "An assistant surgeon (modifiers 80, 82 or AS) is paid only for procedures the payer allows assistants on, and co-surgeons (modifier 62) each need their own operative note.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for surgical practices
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
                      Procedures coded from the operative note, with the global-period and
                      multiple-procedure modifiers each line needs.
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
                      Coverage checked before surgery, with any authorization the plan requires
                      flagged early.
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
                      Claims checked for NCCI edits, open global periods and assistant rules before
                      they are sent.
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
                      Bundling, global-period and modifier denials traced to their cause, then
                      corrected or appealed with the operative note.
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
                      High-value surgical claims followed up by payer and age until they are paid or
                      closed.
                    </span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">General surgery billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your surgery billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "General surgery billing services",
            serviceType: "Surgery billing",
            description:
              "General surgery billing is coding each operation from the operative note and billing the care around it within the procedure’s global period, with the modifiers that show which visits and procedures are paid on their own.",
            url: "https://www.velolinemd.com/specialties/surgery-billing/",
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
