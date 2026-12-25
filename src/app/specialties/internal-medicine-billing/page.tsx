import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  HourglassHighIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react/dist/ssr";
import { TransitionalCare } from "@/components/specialties/CareWindows";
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
  title: "Internal Medicine Billing Services | Veloline MD",
  description:
    "Veloline MD bills for internists: office visits by decision making or time, chronic and transitional care management, wellness visits and denials.",
  path: "/specialties/internal-medicine-billing/",
});

const questions = [
  {
    q: "How is an office visit level chosen?",
    a: "Since 2021, office and outpatient visits (99202–99215) are leveled by either the medical decision making documented or the total time the practitioner spent on the patient’s care that day. History and exam are documented as the visit needs them, but no longer set the level.",
  },
  {
    q: "What does chronic care management require?",
    a: "Chronic care management (99490) pays for at least 20 minutes a month of clinical staff time on the care plan of a patient with two or more chronic conditions expected to last at least 12 months. The patient’s consent has to be recorded first, and only one practitioner can bill it for a patient in a month.",
  },
  {
    q: "What is transitional care management?",
    a: "Transitional care management (99495, 99496) covers the 30 days after a patient leaves a hospital or facility. It needs contact with the patient within two business days of discharge and a face-to-face visit within 14 days for 99495, or within 7 days for 99496, which also needs high-complexity decision making.",
  },
  {
    q: "When is modifier 25 used in internal medicine?",
    a: "On a visit billed on the same day as a procedure or a preventive service, when the visit dealt with a significant, separately identifiable problem. The note has to show that work apart from the procedure or the preventive visit, or the payer pays only one of them.",
  },
];

export default function InternalMedicineBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/internal-medicine-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Internal medicine" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">Internal medicine billing services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Internal medicine billing is coding and claiming the care an internist gives
                  adults living with several conditions at once, from office visits to the care
                  management between them.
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
                aria-label="Internal medicine: Transitional care, from the discharge"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Internal medicine</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  Transitional care, from the discharge
                </p>
                <div className="mt-6">
                  <ol className="relative grid gap-4 border-l-2 border-teal/60 pl-5 sm:sr-only">
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Discharge
                      </span>
                      <span className="block text-[0.875rem] text-muted">day 0</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        2 business days
                      </span>
                      <span className="block text-[0.875rem] text-muted">contact the patient</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        7 days
                      </span>
                      <span className="block text-[0.875rem] text-muted">visit, for 99496</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        14 days
                      </span>
                      <span className="block text-[0.875rem] text-muted">visit, for 99495</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        30 days
                      </span>
                      <span className="block text-[0.875rem] text-muted">the period ends</span>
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
                          Discharge
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          day 0
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "14.000000000000002%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 -translate-x-1/2 text-center top-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          2 business days
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          contact the patient
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "32%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 -translate-x-1/2 text-center bottom-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          7 days
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          visit, for 99496
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "55.00000000000001%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 -translate-x-1/2 text-center top-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          14 days
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          visit, for 99495
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "100%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 right-0 text-right bottom-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          30 days
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          the period ends
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Contact, a visit, and 30 days of care after a patient leaves a facility.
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
                <h2 className="text-h2 mt-3">Work out transitional care deadlines</h2>
                <p className="text-lead measure mt-4 text-muted">
                  Contact within two business days, and a visit within 7 or 14 days, from the
                  discharge date.
                </p>
              </div>
              <TransitionalCare />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is internal medicine billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "Visit levels have to match the note",
                body: "Office visits (99202–99215) are leveled by the medical decision making documented or by the total time spent on the day. A level the note doesn’t support is denied now or taken back after an audit.",
              },
              {
                title: "Care between visits has its own codes",
                body: "Chronic care management (99490 and its add-ons) and transitional care management (99495, 99496) each have rules on consent, time, contact and timing that have to be met before the claim is sent.",
              },
              {
                title: "Two services on one day",
                body: "A problem treated during an annual wellness visit or alongside a procedure is billed as a separate visit, with modifier 25, only when the note shows it as significant and separate.",
              },
              {
                title: "Every condition coded in full",
                body: "Patients often have several chronic conditions, each needing the most specific ICD-10 code the record supports. Medicare Advantage plans use those codes for risk adjustment, which counts a chronic condition only if it is documented and coded each year.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for internal medicine practices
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
                      Visit levels set from the documented decision making or time, chronic
                      conditions coded to full detail, and modifier 25 only where the note supports
                      a separate service.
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
                      Coverage checked before each visit, so the claim goes to the plan that covers
                      the patient on that date, Medicare Advantage plans included.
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
                      Care management claims sent once the month’s time, consent and contact rules
                      are met, and visit claims checked for bundling edits.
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
                      Denials for visit level, modifier 25 or medical necessity traced to their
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
            <ReadingLink href="/what-is-internal-medicine-medical-billing/">
              What Is Internal Medicine Billing? A Guide for Internists
            </ReadingLink>
          </ul>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Internal medicine billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your internal medicine billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Internal medicine billing services",
            serviceType: "Internal medicine billing",
            description:
              "Internal medicine billing is coding and claiming the care an internist gives adults living with several conditions at once, from office visits to the care management between them.",
            url: "https://www.velolinemd.com/specialties/internal-medicine-billing/",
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
