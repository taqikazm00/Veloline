import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
  SealCheckIcon,
} from "@phosphor-icons/react/dist/ssr";
import { AcupunctureCodes } from "@/components/specialties/AcupunctureCodes";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Acupuncture Billing Services | Veloline MD",
  description:
    "Veloline MD bills for acupuncture practices: 97810–97814 in 15-minute increments, Medicare’s chronic low back pain rules, visit limits and denials.",
  path: "/specialties/acupuncture-billing/",
});

const questions = [
  {
    q: "What CPT codes are used for acupuncture?",
    a: "Four: 97810 for the first 15 minutes of one-on-one contact without electrical stimulation, and 97811 for each further 15 minutes with re-insertion of needles; 97813 and 97814 are the same with electrical stimulation. Only one of the initial codes, 97810 or 97813, is billed a day.",
  },
  {
    q: "Does Medicare cover acupuncture?",
    a: "Only for chronic low back pain, since January 2020: pain lasting 12 weeks or longer with no identifiable systemic cause, not related to surgery or pregnancy. Medicare covers up to 12 visits in 90 days, 8 more for patients who are improving, and no more than 20 a year.",
  },
  {
    q: "Can a licensed acupuncturist bill Medicare directly?",
    a: "No. Acupuncturists aren’t Medicare providers. A physician, physician assistant, nurse practitioner or clinical nurse specialist bills covered acupuncture, and an acupuncturist who meets Medicare’s education and licensing requirements may give it under their supervision.",
  },
];

export default function AcupunctureBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/acupuncture-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Acupuncture" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">Acupuncture billing services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Acupuncture billing is coding each treatment by its minutes of one-on-one needling
                  and whether electrical stimulation was used, then claiming it under the patient’s
                  plan’s acupuncture coverage.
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
                aria-label="Acupuncture: Medicare’s acupuncture year"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Acupuncture</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  Medicare’s acupuncture year
                </p>
                <div className="mt-6">
                  <ol className="relative grid gap-4 border-l-2 border-teal/60 pl-5 sm:sr-only">
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Visits 1–12
                      </span>
                      <span className="block text-[0.875rem] text-muted">within 90 days</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        8 more
                      </span>
                      <span className="block text-[0.875rem] text-muted">
                        if the patient is improving
                      </span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">20</span>
                      <span className="block text-[0.875rem] text-muted">the most in a year</span>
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
                          Visits 1–12
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          within 90 days
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "55.00000000000001%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 -translate-x-1/2 text-center top-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          8 more
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          if the patient is improving
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "100%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 right-0 text-right bottom-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          20
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          the most in a year
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Chronic low back pain only, billed by an eligible practitioner.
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
                <h2 className="text-h2 mt-3">Count a session’s acupuncture codes</h2>
                <p className="text-lead measure mt-4 text-muted">
                  Four codes, counted in 15-minute increments of one-on-one contact, with or without
                  electrical stimulation.
                </p>
              </div>
              <AcupunctureCodes />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is acupuncture billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "Four codes, counted in 15 minutes",
                body: "Acupuncture is billed in 15-minute increments of personal, one-on-one contact: 97810 and 97811 without electrical stimulation, 97813 and 97814 with it. One initial code is billed a day, with an add-on for each further increment that included re-inserting needles.",
              },
              {
                title: "Medicare covers one condition",
                body: "Medicare covers acupuncture only for chronic low back pain: up to 12 visits in 90 days, 8 more if the patient is improving, and no more than 20 a year.",
              },
              {
                title: "Acupuncturists can’t bill Medicare alone",
                body: "A licensed acupuncturist can’t enroll with Medicare. Covered acupuncture is billed by a physician or other eligible practitioner, and an acupuncturist’s treatment is covered only under their supervision.",
              },
              {
                title: "Every plan covers it differently",
                body: "Commercial plans may cover acupuncture for some conditions, cap the visits or leave it out, and auto and workers’ compensation claims follow their own rules.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for acupuncture practices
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
                      Acupuncture benefits checked before the first visit: whether it is covered for
                      the patient’s condition, how many visits are left and what the patient owes.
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
                      Each treatment coded from the documented minutes and stimulation, one initial
                      code a day with the add-ons the time supports.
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
                      Claims sent with the diagnosis the plan’s acupuncture coverage requires, and
                      Medicare claims under the supervising practitioner.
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
                      Denials for coverage, visit limits or units traced to their cause, then
                      corrected or appealed.
                    </span>
                  </span>
                </Link>
              </li>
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
                      Practitioners enrolled with the plans that cover acupuncture, and kept
                      current.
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
              <h2 className="text-h2">Acupuncture billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your acupuncture billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Acupuncture billing services",
            serviceType: "Acupuncture billing",
            description:
              "Acupuncture billing is coding each treatment by its minutes of one-on-one needling and whether electrical stimulation was used, then claiming it under the patient’s plan’s acupuncture coverage.",
            url: "https://www.velolinemd.com/specialties/acupuncture-billing/",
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
