import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
  ReceiptIcon,
} from "@phosphor-icons/react/dist/ssr";
import { PreventiveVisit } from "@/components/specialties/PreventiveVisit";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Family Practice Billing Services | Veloline MD",
  description:
    "Veloline MD bills for family medicine: preventive and problem visits, modifier 25, vaccines and their administration, Medicare wellness visits and denials.",
  path: "/specialties/family-medicine-billing/",
});

const questions = [
  {
    q: "Can a preventive visit and a sick visit be billed on the same day?",
    a: "Yes, when the provider treats a significant problem during a preventive visit. The preventive visit is billed with its age-based code and the problem with an office visit code and modifier 25, and the note must show the work for each. The patient may owe cost sharing for the problem visit.",
  },
  {
    q: "What is the difference between 90460 and 90471?",
    a: "Both bill vaccine administration. 90460 is for patients through age 18 when the physician or other qualified professional counsels the patient or family about the vaccine; it is billed per vaccine, with 90461 for each further component. 90471–90474 are for other patients, or when there is no such counseling.",
  },
  {
    q: "Is the Medicare annual wellness visit a physical?",
    a: "No. The annual wellness visit (G0438 the first time, G0439 after that) is a health risk assessment and a personal prevention plan, not a head-to-toe exam. Medicare doesn’t cover routine physicals; its one-time Welcome to Medicare visit (G0402), in the first 12 months of Part B, is a preventive visit too.",
  },
];

export default function FamilyMedicineBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/family-medicine-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Family medicine" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">Family practice billing services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Family practice billing is coding and claiming the care a family medicine practice
                  gives patients of every age, from well-child checks and vaccines to chronic care
                  and Medicare wellness visits.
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
                aria-label="Family medicine: One preventive visit, three code sets"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Family medicine</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  One preventive visit, three code sets
                </p>
                <div className="mt-6">
                  <ul className="grid gap-3 sm:grid-cols-3">
                    <li
                      className="rounded-panel border border-line bg-surface p-4"
                      style={{ transform: "rotate(-1.2deg)" }}
                    >
                      <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
                        Commercial and Medicaid
                      </span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          99381–99397
                        </span>
                      </span>
                      <span className="mt-2.5 block text-[0.8125rem] leading-snug text-muted">
                        By age, new or established
                      </span>
                    </li>
                    <li
                      className="rounded-panel border border-line bg-surface p-4"
                      style={{ transform: "rotate(0deg)" }}
                    >
                      <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
                        Medicare
                      </span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          G0402
                        </span>
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          G0438
                        </span>
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          G0439
                        </span>
                      </span>
                      <span className="mt-2.5 block text-[0.8125rem] leading-snug text-muted">
                        Welcome visit, then wellness visits
                      </span>
                    </li>
                    <li
                      className="rounded-panel border border-line bg-surface p-4"
                      style={{ transform: "rotate(1.2deg)" }}
                    >
                      <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
                        Vaccines
                      </span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          90460
                        </span>
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          90471
                        </span>
                      </span>
                      <span className="mt-2.5 block text-[0.8125rem] leading-snug text-muted">
                        A product code and an administration code
                      </span>
                    </li>
                  </ul>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Each payer on the schedule has its own preventive rules.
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
                <h2 className="text-h2 mt-3">Find the preventive visit code</h2>
                <p className="text-lead measure mt-4 text-muted">
                  Preventive visits are coded by the patient’s age and whether they are new or
                  established; Medicare uses its own codes.
                </p>
              </div>
              <PreventiveVisit />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is family practice billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "Preventive visits are coded by age",
                body: "Preventive visits are coded by the patient’s age and whether they are new or established (99381–99397). Medicare uses its own codes instead: the Welcome to Medicare visit (G0402) and annual wellness visits (G0438, G0439).",
              },
              {
                title: "A problem inside a preventive visit",
                body: "When a problem is treated during a preventive visit, it is billed as a separate visit with modifier 25, and the patient may owe cost sharing for that part. The note has to show the work for each.",
              },
              {
                title: "Each vaccine is billed twice",
                body: "A vaccine has a product code and an administration code. Administration with counseling for patients through age 18 uses 90460 and 90461; others use 90471–90474. Vaccines from the Vaccines for Children program aren’t billed as if the practice bought them.",
              },
              {
                title: "Many payers on one schedule",
                body: "A family practice bills commercial plans, Medicaid, Medicare and Medicare Advantage on the same day, each with its own preventive schedule and coverage rules.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for family medicine practices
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
                      Coverage and preventive benefits checked before the visit, so the practice
                      knows whether a preventive visit or vaccine is covered.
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
                      Preventive and problem visits coded apart, with modifier 25 where the note
                      supports both, and each vaccine with its administration codes.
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
                      Claims checked for age, frequency and bundling edits before they are sent.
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
                      Denied preventive, vaccine and modifier 25 claims traced to their cause, then
                      corrected or appealed.
                    </span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/payment-posting/"
                  className="group flex h-full gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                >
                  <ReceiptIcon
                    size={26}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <span>
                    <span className="block font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                      Payment posting
                    </span>
                    <span className="mt-1.5 block text-muted">
                      Payments posted line by line, so a vaccine paid without its administration, or
                      the other way round, is caught.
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
              <h2 className="text-h2">Family practice billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your family medicine billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Family practice billing services",
            serviceType: "Family medicine billing",
            description:
              "Family practice billing is coding and claiming the care a family medicine practice gives patients of every age, from well-child checks and vaccines to chronic care and Medicare wellness visits.",
            url: "https://www.velolinemd.com/specialties/family-medicine-billing/",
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
