import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
  SealCheckIcon,
} from "@phosphor-icons/react/dist/ssr";
import { PsychotherapyTime } from "@/components/specialties/PsychotherapyTime";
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
  title: "Behavioral Health Billing Services | Veloline MD",
  description:
    "Veloline MD bills for therapists and psychiatric practices: 90791 and 90792, psychotherapy time codes and add-ons, telehealth claims and denials.",
  path: "/specialties/behavioral-health-billing/",
});

const questions = [
  {
    q: "What is the difference between CPT 90791 and 90792?",
    a: "Both are psychiatric diagnostic evaluations. 90791 is the evaluation without medical services, used by psychologists, counselors and social workers as well as prescribers. 90792 adds medical services, such as a medication review or a physical exam, and is billed only by physicians and other practitioners who can provide them.",
  },
  {
    q: "How is psychotherapy time billed?",
    a: "By the time spent in psychotherapy with the patient or a family member: 90832 for 16 to 37 minutes, 90834 for 38 to 52 minutes and 90837 for 53 minutes or more. A session under 16 minutes isn’t billed as psychotherapy.",
  },
  {
    q: "Can therapy sessions by video be billed?",
    a: "Yes, with most payers, using the same psychotherapy codes with the place-of-service code the payer wants (02, or 10 when the patient is at home) and its telehealth modifier. Medicare covers mental health visits by telehealth in the patient’s home, and each Medicaid program and commercial plan sets its own rules.",
  },
  {
    q: "Is behavioral health billing the same as mental health billing?",
    a: "Mostly. Behavioral health is the wider term, taking in substance use treatment as well as mental health, and both are billed with the same psychiatric codes. Medicaid programs often add their own HCPCS codes, the H codes, for substance use and community services.",
  },
];

export default function BehavioralHealthBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/behavioral-health-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Behavioral health" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">
                  Behavioral health billing services for mental health practices
                </h1>
                <p className="text-lead measure mt-6 text-muted">
                  Behavioral health billing is coding and claiming the evaluations, psychotherapy
                  and medication management a mental health practice provides, where the time spent
                  and who gave the care decide the code.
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
                aria-label="Behavioral health: The minutes decide the code"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Behavioral health</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  The minutes decide the code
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
                          Under 16 min
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          —
                        </span>
                        <span className="block text-[0.75rem] text-muted">
                          not billed as psychotherapy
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
                          16–37 min
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          90832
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
                          90834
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
                          53+ min
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          90837
                        </span>
                      </span>
                    </li>
                  </ol>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Psychotherapy time, as the note documents it.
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
                <h2 className="text-h2 mt-3">Find the psychotherapy code</h2>
                <p className="text-lead measure mt-4 text-muted">
                  Psychotherapy is billed by the minute, and an E/M service in the same visit
                  changes the code.
                </p>
              </div>
              <PsychotherapyTime />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is mental health billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "Psychotherapy is billed by the minute",
                body: "90832, 90834 and 90837 cover 16 to 37, 38 to 52, and 53 or more minutes of psychotherapy, so the time documented in the note decides the code.",
              },
              {
                title: "Evaluations and medication visits",
                body: "A diagnostic evaluation is 90791, or 90792 when a prescriber adds medical services. Psychotherapy in the same visit as an E/M service is billed with the add-ons 90833, 90836 or 90838, not the standalone codes.",
              },
              {
                title: "Benefits run by someone else",
                body: "Many health plans hand their mental health benefits to a separate behavioral health company, so the claim isn’t processed by the payer on the card, and some plans require authorization or limit the number of sessions.",
              },
              {
                title: "Telehealth rules by payer",
                body: "Sessions by video or phone need the right place-of-service code (02, or 10 for a patient at home) and the modifier each payer asks for, and the rules differ between Medicare, Medicaid and commercial plans.",
              },
              {
                title: "Each clinician enrolled with each plan",
                body: "Payers credential psychiatrists, psychologists, social workers and counselors differently, and Medicare has enrolled marriage and family therapists and mental health counselors only since January 2024.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for behavioral health practices
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              <li>
                <Link
                  href="/services/credentialing-and-enrollment/"
                  className="group flex h-full gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                >
                  <SealCheckIcon
                    size={26}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <span>
                    <span className="block font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                      {"Credentialing & enrollment"}
                    </span>
                    <span className="mt-1.5 block text-muted">
                      Each clinician enrolled with the plans they bill, behavioral health companies
                      included, and kept current.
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
                      Benefits checked before the first session: which company manages them, the
                      copay, any session limit, and whether the plan requires an authorization.
                    </span>
                  </span>
                </Link>
              </li>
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
                      Psychotherapy coded from the documented time, with the add-on codes when
                      therapy is part of a medication visit, and interactive complexity (90785)
                      where the note supports it.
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
                      Claims sent to the company that processes them, with the place of service and
                      telehealth modifiers each payer asks for.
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
                      Denials for time, authorization or the wrong payer traced to their cause, then
                      corrected or appealed.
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
            <ReadingLink href="/90837-vs-90834/">
              90837 vs 90834: Billing Therapy Time Without Audits
            </ReadingLink>
            <ReadingLink href="/cpt-90791-vs-cpt-90792/">
              CPT 90791 vs 90792: Differences, Billing Rules and Mistakes
            </ReadingLink>
            <ReadingLink href="/behavioral-health-billing-stop-losing-30-to-denials/">
              Behavioral Health Billing Denials: Causes and Fixes
            </ReadingLink>
          </ul>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Behavioral health billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your behavioral health billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Behavioral health billing services for mental health practices",
            serviceType: "Behavioral health billing",
            description:
              "Behavioral health billing is coding and claiming the evaluations, psychotherapy and medication management a mental health practice provides, where the time spent and who gave the care decide the code.",
            url: "https://www.velolinemd.com/specialties/behavioral-health-billing/",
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
