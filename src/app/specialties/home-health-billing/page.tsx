import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  HourglassHighIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react/dist/ssr";
import { HomeHealthWindows } from "@/components/specialties/CareWindows";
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
  title: "Home Health Billing Services | Veloline MD",
  description:
    "Veloline MD bills for home health agencies under PDGM: notices of admission, HIPPS codes from OASIS, face-to-face and plan-of-care checks, and final claims.",
  path: "/specialties/home-health-billing/",
});

const questions = [
  {
    q: "What is PDGM?",
    a: "The Patient-Driven Groupings Model is how Medicare has paid home health since January 2020. Each 30-day period of care is placed in a payment group by its admission source and timing, the primary diagnosis, the patient’s functional level from OASIS and their comorbidities, and the group sets the payment.",
  },
  {
    q: "What is a home health notice of admission?",
    a: "The notice an agency sends Medicare at the start of care to establish the admission. It is due within five calendar days of the start of care, and for each day it is late Medicare reduces the payment for that period.",
  },
  {
    q: "What is a face-to-face encounter in home health?",
    a: "The visit, in person or by telehealth, in which a physician or allowed practitioner saw the patient for the main reason they need home health. It must happen from 90 days before to 30 days after the start of care, and the certifying practitioner documents it.",
  },
  {
    q: "What is a LUPA?",
    a: "A low-utilization payment adjustment. When a 30-day period has fewer visits than its payment group’s threshold, which is between two and six visits, Medicare pays per visit instead of the period’s full payment.",
  },
];

export default function HomeHealthBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/home-health-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Home health" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">Home health billing services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Home health billing is claiming the visits a home health agency makes in each
                  30-day period of care, under Medicare’s Patient-Driven Groupings Model, with the
                  assessment, orders and notices that payment depends on.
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
                aria-label="Home health: The dates around a start of care"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Home health</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  The dates around a start of care
                </p>
                <div className="mt-6">
                  <ol className="relative grid gap-4 border-l-2 border-teal/60 pl-5 sm:sr-only">
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        90 days before
                      </span>
                      <span className="block text-[0.875rem] text-muted">
                        face-to-face window opens
                      </span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Start of care
                      </span>
                      <span className="block text-[0.875rem] text-muted">day 0</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Day 5
                      </span>
                      <span className="block text-[0.875rem] text-muted">notice of admission</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Day 30
                      </span>
                      <span className="block text-[0.875rem] text-muted">
                        face-to-face window closes
                      </span>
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
                          90 days before
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          face-to-face window opens
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "62%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 -translate-x-1/2 text-center top-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          Start of care
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          day 0
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "75%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 -translate-x-1/2 text-center bottom-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          Day 5
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          notice of admission
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "100%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 right-0 text-right top-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          Day 30
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          face-to-face window closes
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Each 30-day period is paid by its PDGM group.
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
                <h2 className="text-h2 mt-3">Work out the dates around a start of care</h2>
                <p className="text-lead measure mt-4 text-muted">
                  The face-to-face window, the notice of admission and the first 30-day period, from
                  one date.
                </p>
              </div>
              <HomeHealthWindows />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is home health billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "Payment is grouped, not itemized",
                body: "Under PDGM, each 30-day period is paid by group: the admission source and timing, the primary diagnosis, the functional scores from the OASIS assessment and the comorbidities set its HIPPS code. A primary diagnosis PDGM doesn’t accept sends the claim back.",
              },
              {
                title: "The notice of admission is due in five days",
                body: "An agency must send Medicare a notice of admission within five calendar days of the start of care, and a late notice cuts the period’s payment for each day it is late.",
              },
              {
                title: "Orders before the final claim",
                body: "The certifying physician or allowed practitioner must document a face-to-face encounter, from 90 days before to 30 days after the start of care, and sign the plan of care before the final claim is sent.",
              },
              {
                title: "Too few visits change the payment",
                body: "A period with fewer visits than its group’s threshold is paid per visit, as a low-utilization payment adjustment, so the visits made need to match what was planned and documented.",
              },
              {
                title: "An institutional claim",
                body: "Home health is billed on the institutional claim (the 837I or UB-04), with a revenue code for each discipline’s visits, not on the professional claim physicians use.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for home health agencies
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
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
                      Notices of admission sent within five days, and the final claim for each
                      30-day period with its HIPPS code, revenue codes and visit lines matching the
                      record.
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
                      Primary and secondary diagnoses coded to what the record supports and PDGM
                      accepts, so each period groups correctly.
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
                      Medicare, Medicare Advantage and Medicaid coverage checked at referral,
                      including whether another agency already has an open period of care.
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
                      Returned and denied claims traced to their cause, such as a late notice, a
                      missing face-to-face note or a diagnosis PDGM won’t take, then corrected or
                      appealed.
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
                      Open periods and Medicare Advantage claims followed up until they are paid.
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
            <ReadingLink href="/what-is-point-of-care-cna-in-nursing-homes/">
              Point of Care CNA: POC Login, Charting and Common Mistakes
            </ReadingLink>
          </ul>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Home health billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your home health billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Home health billing services",
            serviceType: "Home health billing",
            description:
              "Home health billing is claiming the visits a home health agency makes in each 30-day period of care, under Medicare’s Patient-Driven Groupings Model, with the assessment, orders and notices that payment depends on.",
            url: "https://www.velolinemd.com/specialties/home-health-billing/",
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
