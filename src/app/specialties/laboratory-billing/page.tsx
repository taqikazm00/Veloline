import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  HourglassHighIcon,
  PaperPlaneTiltIcon,
  ReceiptIcon,
} from "@phosphor-icons/react/dist/ssr";
import { LabClaim } from "@/components/specialties/LabClaim";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Laboratory Billing Services | Veloline MD",
  description:
    "Veloline MD bills for clinical, toxicology and molecular labs: test coding, CLIA numbers, ordering-provider and coverage checks, denials and lab A/R.",
  path: "/specialties/laboratory-billing/",
});

const questions = [
  {
    q: "Why does a CLIA number go on a lab claim?",
    a: "CLIA, the Clinical Laboratory Improvement Amendments, requires every lab that tests human specimens for diagnosis or treatment to hold a CLIA certificate. Medicare claims for lab tests must include the lab’s CLIA number, and the type of certificate has to cover the tests billed: a lab with a certificate of waiver can bill only waived tests, with the QW modifier.",
  },
  {
    q: "What is an Advance Beneficiary Notice for lab tests?",
    a: "An ABN is a form a Medicare patient signs before a test that Medicare may not cover for their diagnosis. With a signed ABN, the claim is sent with modifier GA and, if Medicare denies it, the patient can be billed. Without one, the lab generally can’t bill the patient for a test Medicare denied as not medically necessary.",
  },
  {
    q: "What is the difference between presumptive and definitive drug testing?",
    a: "A presumptive test shows whether a drug class may be present, usually by immunoassay, and is billed with 80305, 80306 or 80307 depending on the method. A definitive test identifies the specific drugs, usually by mass spectrometry, and is billed by the number of drug classes tested: G0480–G0483 for Medicare, 80320–80377 for many other payers.",
  },
];

export default function LaboratoryBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/laboratory-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Laboratory" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">Laboratory billing services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Laboratory billing is coding and claiming each test a lab runs with the diagnosis
                  that justifies it, the provider who ordered it and the lab’s CLIA number, so the
                  payer can match the test to its order.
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
                aria-label="Laboratory: What a lab claim carries"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Laboratory</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  What a lab claim carries
                </p>
                <div className="mt-6">
                  <ul className="grid gap-3 sm:grid-cols-3">
                    <li
                      className="rounded-panel border border-line bg-surface p-4"
                      style={{ transform: "rotate(-1.2deg)" }}
                    >
                      <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
                        The order
                      </span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          NPI
                        </span>
                      </span>
                      <span className="mt-2.5 block text-[0.8125rem] leading-snug text-muted">
                        The ordering provider, enrolled in Medicare
                      </span>
                    </li>
                    <li
                      className="rounded-panel border border-line bg-surface p-4"
                      style={{ transform: "rotate(0deg)" }}
                    >
                      <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
                        The lab
                      </span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          CLIA
                        </span>
                      </span>
                      <span className="mt-2.5 block text-[0.8125rem] leading-snug text-muted">
                        A certificate that covers the test; QW if waived
                      </span>
                    </li>
                    <li
                      className="rounded-panel border border-line bg-surface p-4"
                      style={{ transform: "rotate(1.2deg)" }}
                    >
                      <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong">
                        The diagnosis
                      </span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          ICD-10
                        </span>
                        <span className="rounded-[6px] bg-ink px-2 py-1 font-display text-[0.875rem] font-bold tabular-nums text-white">
                          GA
                        </span>
                      </span>
                      <span className="mt-2.5 block text-[0.8125rem] leading-snug text-muted">
                        On the covered list, or an ABN signed
                      </span>
                    </li>
                  </ul>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  For a Medicare patient, each of these is checked before it goes.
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
                <h2 className="text-h2 mt-3">Check what a lab claim needs</h2>
                <p className="text-lead measure mt-4 text-muted">
                  The order, the lab’s certificate and the diagnosis each put something on the
                  claim.
                </p>
              </div>
              <LabClaim />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is laboratory billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "Coverage depends on the diagnosis",
                body: "For many tests, Medicare and other payers list the diagnoses they cover. A test ordered with a diagnosis outside that list is denied, and a Medicare patient can be billed for it only if they signed an Advance Beneficiary Notice before the test.",
              },
              {
                title: "Every claim carries the order",
                body: "A lab claim names the provider who ordered the test, by NPI, and Medicare denies it when that provider isn’t enrolled in Medicare. The order’s details have to match what the claim says.",
              },
              {
                title: "CLIA rules on every test",
                body: "Medicare claims for lab tests carry the lab’s CLIA certificate number, and the certificate has to cover the test billed. Waived tests billed to Medicare need the QW modifier.",
              },
              {
                title: "Two sets of drug testing codes",
                body: "Presumptive drug screens are billed with 80305–80307, and definitive tests by the number of drug classes: G0480–G0483 for Medicare, 80320–80377 for many other payers. Payers also limit how often each is paid.",
              },
              {
                title: "Molecular tests need more than a code",
                body: "Molecular tests have their own CPT codes (81105–81479) and proprietary laboratory analysis codes ending in U, and some Medicare contractors also want the lab’s test registered with an identifier before they pay.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">What Veloline MD handles for laboratories</h2>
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
                      Each test coded from the order and the result: panels billed as panels, the QW
                      modifier on waived tests, and the diagnosis the order gives.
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
                      Charges entered and claims built with the ordering provider’s NPI and the
                      lab’s CLIA number, checked against the payer’s coverage rules for the
                      diagnosis before they are sent.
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
                      Denials for medical necessity, missing order details or frequency limits
                      traced to their cause, then corrected or appealed.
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
                      Many small claims followed up by payer and age, so low balances aren’t left to
                      pass the filing limit.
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
                      Payments posted per test line, with lines paid below the payer’s fee schedule
                      flagged.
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
              <h2 className="text-h2">Laboratory billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your laboratory billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Laboratory billing services",
            serviceType: "Laboratory billing",
            description:
              "Laboratory billing is coding and claiming each test a lab runs with the diagnosis that justifies it, the provider who ordered it and the lab’s CLIA number, so the payer can match the test to its order.",
            url: "https://www.velolinemd.com/specialties/laboratory-billing/",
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
