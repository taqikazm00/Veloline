import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  HourglassHighIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react/dist/ssr";
import { DentalClaim } from "@/components/specialties/DentalClaim";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Dental Billing Services | Veloline MD",
  description:
    "Veloline MD bills for dental practices: CDT coding, eligibility and frequency checks, X-rays and narratives with claims, denials and dental A/R follow-up.",
  path: "/specialties/dental-billing/",
});

const questions = [
  {
    q: "What are CDT codes?",
    a: "CDT (Current Dental Terminology) is the code set the American Dental Association publishes for dental procedures, each a D followed by four digits, such as D1110 for an adult cleaning. Dental plans require CDT codes on claims, and the set is updated every January 1.",
  },
  {
    q: "Can a dental practice bill a patient’s medical insurance?",
    a: "Yes, for procedures a medical plan covers, such as some oral surgery, treatment after an accident or an oral appliance for sleep apnea. They are billed on a medical claim with CPT or HCPCS procedure codes and ICD-10 diagnosis codes, not CDT codes.",
  },
  {
    q: "What is a dental downgrade?",
    a: "It is when a plan pays a procedure at the rate for a less costly alternative, often called an alternate benefit: paying a tooth-colored filling on a back tooth at the rate for an amalgam filling, for example. The patient owes the difference, so it is worth knowing before treatment.",
  },
];

export default function DentalBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/dental-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Dental" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">Dental billing services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Dental billing is coding each procedure with the ADA’s CDT codes and claiming it
                  under the patient’s dental plan with the X-rays and narratives the plan asks for,
                  or on a medical claim when a medical plan covers it.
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
                data-figure="cards"
                aria-label="Dental: Two claims, one patient"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Dental</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  Two claims, one patient
                </p>
                <div className="mt-6">
                  <ul className="grid gap-3 sm:grid-cols-2">
                    <li
                      className="rounded-panel border border-line bg-surface p-4"
                      style={{ transform: "rotate(-0.6deg)" }}
                    >
                      <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
                        Dental claim
                      </span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          D0120
                        </span>
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          D1110
                        </span>
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          D4341
                        </span>
                      </span>
                      <span className="mt-2.5 block text-[0.8125rem] leading-snug text-muted">
                        CDT codes, updated each January
                      </span>
                    </li>
                    <li
                      className="rounded-panel border border-line bg-surface p-4"
                      style={{ transform: "rotate(0.6deg)" }}
                    >
                      <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
                        Medical claim
                      </span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          CPT
                        </span>
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          ICD-10
                        </span>
                      </span>
                      <span className="mt-2.5 block text-[0.8125rem] leading-snug text-muted">
                        Oral surgery, accidents, sleep apnea appliances
                      </span>
                    </li>
                  </ul>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Most procedures go to the dental plan; some may go to the medical one.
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
                <h2 className="text-h2 mt-3">Dental claim or medical claim?</h2>
                <p className="text-lead measure mt-4 text-muted">
                  Most procedures go to the dental plan with CDT codes; some may go to the patient’s
                  medical plan.
                </p>
              </div>
              <DentalClaim />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is dental billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "CDT changes every year",
                body: "Dental procedures are billed with the ADA’s CDT codes, such as D0120 for a periodic oral evaluation or D4341 for scaling and root planing, and the code set is updated each January.",
              },
              {
                title: "Plans limit how often and how much",
                body: "Dental plans pay within frequency limits (two cleanings a benefit year, for example), annual maximums, waiting periods and clauses such as missing-tooth exclusions, and every plan sets its own.",
              },
              {
                title: "Downgrades and attachments",
                body: "Many plans pay a tooth-colored filling on a back tooth at the amalgam rate, and crowns, periodontal treatment and some extractions need X-rays, charting or a narrative before they are paid.",
              },
              {
                title: "Some procedures go to the medical plan",
                body: "Oral surgery, treatment after an accident and some appliances, such as an oral appliance for sleep apnea, may be covered by the patient’s medical plan, billed on a medical claim with CPT or HCPCS and ICD-10 codes.",
              },
              {
                title: "Two plans, one patient",
                body: "A patient with two dental plans needs coordination of benefits, and the order the plans pay in decides what each one pays.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for dental practices
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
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
                      Benefits checked before the appointment: frequencies used, the maximum left,
                      waiting periods and what the patient owes.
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
                      Procedures coded with the current CDT codes, and with CPT or HCPCS and ICD-10
                      codes where a medical plan covers the work.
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
                      Claims sent to the right plan first, with the X-rays, charting and narratives
                      each procedure needs.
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
                      Denials for frequency, missing attachments or downgrades traced to their
                      cause, then corrected or appealed.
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
                      Unpaid dental claims followed up by plan and age until they are paid or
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
              <h2 className="text-h2">Dental billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your dental billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Dental billing services",
            serviceType: "Dental billing",
            description:
              "Dental billing is coding each procedure with the ADA’s CDT codes and claiming it under the patient’s dental plan with the X-rays and narratives the plan asks for, or on a medical claim when a medical plan covers it.",
            url: "https://www.velolinemd.com/specialties/dental-billing/",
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
