import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
  ReceiptIcon,
} from "@phosphor-icons/react/dist/ssr";
import { SpinalRegions } from "@/components/specialties/SpinalRegions";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Chiropractic Billing Services | Veloline MD",
  description:
    "Veloline MD bills for chiropractors: CMT codes by spinal region, the AT, GA and GZ modifiers, Medicare subluxation documentation and chiropractic denials.",
  path: "/specialties/chiropractic-billing/",
});

const questions = [
  {
    q: "What is the AT modifier in chiropractic billing?",
    a: "AT tells Medicare that a spinal manipulation was active, corrective treatment of a subluxation. Without it Medicare treats the manipulation as maintenance care, which it doesn’t cover, and denies the claim.",
  },
  {
    q: "What does Medicare cover for chiropractic care?",
    a: "Only manual manipulation of the spine to correct a subluxation, billed with 98940, 98941 or 98942. Exams, X-rays, therapies, supplies and extraspinal manipulation aren’t covered when a chiropractor provides them.",
  },
  {
    q: "When are the GA and GZ modifiers used?",
    a: "When a service is expected to be denied as not reasonable and necessary, such as maintenance care. GA means the patient signed an Advance Beneficiary Notice, so they can be billed if Medicare denies it; GZ means there is no ABN, and the patient generally can’t be billed.",
  },
];

export default function ChiropracticBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/chiropractic-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Chiropractic" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">Chiropractic billing services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Chiropractic billing is coding each adjustment by the number of spinal regions
                  treated, with the diagnoses and modifiers that show it was active treatment, and
                  claiming it under each plan’s chiropractic rules.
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
                aria-label="Chiropractic: The regions decide the code"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Chiropractic</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  The regions decide the code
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
                          1–2 regions
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          98940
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
                          3–4 regions
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          98941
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
                          5 regions
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          98942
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
                          Outside the spine
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          98943
                        </span>
                      </span>
                    </li>
                  </ol>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Medicare pays for active treatment of a subluxation, marked AT.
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
                <h2 className="text-h2 mt-3">Find the manipulation code</h2>
                <p className="text-lead measure mt-4 text-muted">
                  Adjustments are coded by the number of spinal regions treated, and the note has to
                  name each one.
                </p>
              </div>
              <SpinalRegions />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is chiropractic billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "Adjustments are coded by region",
                body: "Chiropractic manipulative treatment is billed as 98940 (one or two spinal regions), 98941 (three or four) or 98942 (five), with 98943 for regions outside the spine, and the note has to name each region treated.",
              },
              {
                title: "Medicare pays for one service",
                body: "Medicare covers only manual manipulation of the spine to correct a subluxation. Exams, X-rays, therapies and extraspinal adjustments aren’t covered when a chiropractor provides them, so the patient pays for those.",
              },
              {
                title: "Active treatment or maintenance",
                body: "Medicare pays for active, corrective treatment, marked with the AT modifier. Maintenance care isn’t covered, and the practice can bill the patient for it only with a signed Advance Beneficiary Notice on file (modifier GA).",
              },
              {
                title: "The record has to show the subluxation",
                body: "The subluxation is shown by X-ray or by exam: two of pain, asymmetry, range-of-motion change and tissue change, one of them asymmetry or range of motion. The claim also gives the date the course of treatment began.",
              },
              {
                title: "Other services on the same day",
                body: "An exam or a therapy billed with an adjustment needs modifier 25 or 59 and a note that shows it was separate, or the payer bundles it into the manipulation.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for chiropractic practices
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
                      Each visit coded from the note: the manipulation level by regions treated, the
                      subluxation diagnosis for each region, and the AT, GA or GZ modifier Medicare
                      needs.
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
                      Chiropractic benefits checked before treatment: visits allowed, what is
                      covered, and what the patient owes.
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
                      Claims checked for the details each payer asks for, such as the date treatment
                      began, before they are sent.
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
                      Maintenance, bundling and documentation denials traced to their cause, then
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
                      Payments and patient balances posted visit by visit, so what the plan paid and
                      what the patient owes are both clear.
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
              <h2 className="text-h2">Chiropractic billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your chiropractic billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Chiropractic billing services",
            serviceType: "Chiropractic billing",
            description:
              "Chiropractic billing is coding each adjustment by the number of spinal regions treated, with the diagnoses and modifiers that show it was active treatment, and claiming it under each plan’s chiropractic rules.",
            url: "https://www.velolinemd.com/specialties/chiropractic-billing/",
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
