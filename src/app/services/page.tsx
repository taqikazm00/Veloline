import Link from "next/link";
import Image from "next/image";
import {
  ArrowsCounterClockwiseIcon,
  ChartLineUpIcon,
  CodeIcon,
  FileMagnifyingGlassIcon,
  HourglassHighIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
  ReceiptIcon,
  SealCheckIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Revenue Cycle Management Services | Veloline MD",
  description:
    "Revenue cycle management for US practices: eligibility, coding, claims, denials, A/R follow-up and payment posting, with credentialing, audits and reporting.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/services/"
              items={[{ label: "Home", href: "/" }, { label: "Services" }]}
            />
            <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12 mt-8">
              <div>
                <div className="max-w-3xl">
                  <p className="label-section">Revenue cycle management</p>
                  <h1 className="text-h1 mt-3">Revenue cycle management services</h1>
                  <p className="text-lead measure mt-6 text-muted">
                    Revenue cycle management is the work between a patient’s visit and the payment
                    reaching your practice: checking coverage, coding the visit, submitting the
                    claim, working denials and unpaid claims, and posting what is paid.
                  </p>
                  <p className="measure mt-4 text-muted">
                    Veloline MD, a medical billing company with a dedicated billing team, runs each
                    stage for your practice and reports on all of it.
                  </p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                    <ButtonLink href="#stages" variant="secondary">
                      See each stage
                    </ButtonLink>
                  </div>
                </div>
              </div>
              <Image
                src="/images/medical-billing/medical-billing-revenue-cycle-process.webp"
                alt="The revenue cycle as a production line: a claim form passes eligibility, coding, submission, denial rework and A/R follow-up, and ends as a paid stack of coins."
                width={1600}
                height={1195}
                sizes="(min-width: 1024px) 34rem, 100vw"
                className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60"
                preload
              />
            </div>
          </section>
        </div>
        <section id="stages" className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <figure
                className="cycle-ring relative mx-auto aspect-square w-full max-w-[26rem] sm:max-w-[30rem]"
                aria-label="The revenue cycle Veloline MD handles: eligibility, coding, claims, denials, A/R follow-up and payment posting"
              >
                <svg
                  viewBox="0 0 400 400"
                  className="absolute inset-0 size-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="cycle-ring" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0%" stopColor="var(--teal)" />
                      <stop offset="100%" stopColor="var(--ring-end)" />
                    </linearGradient>
                  </defs>
                  <circle cx={200} cy={200} r={184} fill="var(--surface)" />
                  <circle className="ring-track" cx={200} cy={200} r={150} />
                  <circle className="ring-halo" cx={200} cy={200} r={150} />
                  <circle
                    data-ring-arc=""
                    className="ring-arc"
                    cx={200}
                    cy={200}
                    r={150}
                    stroke="url(#cycle-ring)"
                    transform="rotate(-90 200 200)"
                    style={{ strokeDasharray: "942.48", strokeDashoffset: "0.00" }}
                  />
                  <g
                    data-ring-token=""
                    className="ring-token"
                    style={{ transform: "rotate(360deg)" }}
                  >
                    <g
                      data-ring-token-in=""
                      className="ring-token-in"
                      style={{ transform: "rotate(-360deg)" }}
                    >
                      <rect
                        x={189}
                        y={37}
                        width="22"
                        height="26"
                        rx="4"
                        fill="#fff"
                        stroke="var(--brand)"
                        strokeWidth="3"
                      />
                      <path
                        d="M195 46h10M195 52h7"
                        stroke="var(--brand)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                </svg>
                <div data-ring-centre="" className="ring-centre" data-tone="plain">
                  <span data-ring-kicker="" className="ring-kicker" />
                  <span data-ring-title="" className="ring-title">
                    Your revenue cycle
                  </span>
                  <span data-ring-subtitle="" className="ring-subtitle">
                    handled end to end
                  </span>
                </div>
                <ol className="absolute inset-0">
                  <li
                    data-ring-node=""
                    className="ring-node is-on"
                    style={{ left: "50.000%", top: "12.500%" }}
                  >
                    <Link
                      href="/services/eligibility-verification/"
                      aria-describedby="ring-tip-eligibility-verification"
                      className="ring-link"
                    >
                      <span className="ring-bubble">
                        <IdentificationCardIcon size={22} weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="ring-label">Eligibility</span>
                    </Link>
                    <span
                      id="ring-tip-eligibility-verification"
                      className="ring-tip"
                      aria-hidden="true"
                    >
                      Coverage and benefits checked before the visit, so claims do not fail on
                      eligibility.
                    </span>
                  </li>
                  <li
                    data-ring-node=""
                    data-side="right"
                    className="ring-node is-on"
                    style={{ left: "82.476%", top: "31.250%" }}
                  >
                    <Link
                      href="/services/medical-coding/"
                      aria-describedby="ring-tip-medical-coding"
                      className="ring-link"
                    >
                      <span className="ring-bubble">
                        <CodeIcon size={22} weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="ring-label">Coding</span>
                    </Link>
                    <span id="ring-tip-medical-coding" className="ring-tip" aria-hidden="true">
                      CPT, ICD-10 and HCPCS codes matched to the documentation and the payer’s
                      rules.
                    </span>
                  </li>
                  <li
                    data-ring-node=""
                    data-side="right"
                    className="ring-node is-on"
                    style={{ left: "82.476%", top: "68.750%" }}
                  >
                    <Link
                      href="/services/claims-submission/"
                      aria-describedby="ring-tip-claims-submission"
                      className="ring-link"
                    >
                      <span className="ring-bubble">
                        <PaperPlaneTiltIcon size={22} weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="ring-label">Claims</span>
                    </Link>
                    <span id="ring-tip-claims-submission" className="ring-tip" aria-hidden="true">
                      Charges entered, scrubbed and submitted clean, then tracked to a decision.
                    </span>
                  </li>
                  <li
                    data-ring-node=""
                    className="ring-node is-on"
                    style={{ left: "50.000%", top: "87.500%" }}
                  >
                    <Link
                      href="/services/denial-management/"
                      aria-describedby="ring-tip-denial-management"
                      className="ring-link"
                    >
                      <span className="ring-bubble">
                        <ArrowsCounterClockwiseIcon size={22} weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="ring-label">Denials</span>
                    </Link>
                    <span id="ring-tip-denial-management" className="ring-tip" aria-hidden="true">
                      Every denial traced to its cause, corrected or appealed, and stopped from
                      repeating.
                    </span>
                  </li>
                  <li
                    data-ring-node=""
                    data-side="left"
                    className="ring-node is-on"
                    style={{ left: "17.524%", top: "68.750%" }}
                  >
                    <Link
                      href="/services/ar-follow-up/"
                      aria-describedby="ring-tip-ar-follow-up"
                      className="ring-link"
                    >
                      <span className="ring-bubble">
                        <HourglassHighIcon size={22} weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="ring-label">A/R</span>
                    </Link>
                    <span id="ring-tip-ar-follow-up" className="ring-tip" aria-hidden="true">
                      Unpaid claims worked by age and value until they are paid or closed.
                    </span>
                  </li>
                  <li
                    data-ring-node=""
                    data-side="left"
                    className="ring-node is-on"
                    style={{ left: "17.524%", top: "31.250%" }}
                  >
                    <Link
                      href="/services/payment-posting/"
                      aria-describedby="ring-tip-payment-posting"
                      className="ring-link"
                    >
                      <span className="ring-bubble">
                        <ReceiptIcon size={22} weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="ring-label">Payments</span>
                    </Link>
                    <span id="ring-tip-payment-posting" className="ring-tip" aria-hidden="true">
                      ERAs and EOBs posted accurately, with underpayments flagged.
                    </span>
                  </li>
                </ol>
              </figure>
            </div>
            <div>
              <h2 className="reveal text-h2">How does the revenue cycle work?</h2>
              <p className="text-lead measure mt-4 text-muted">
                Six stages, in the order a claim meets them. A mistake at one stage turns into a
                denial or a delay at a later one.
              </p>
              <ol className="relative ml-3 mt-10 border-l-2 border-line">
                <li className="reveal relative pb-9 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[9px] top-1.5 size-4 rounded-full border-[3px] border-paper bg-teal ring-2 ring-teal/30"
                  />
                  <p className="text-[0.875rem] font-medium text-muted">Eligibility</p>
                  <h3 className="text-h3 mt-0.5">
                    <Link
                      href="/services/eligibility-verification/"
                      className="text-brand underline decoration-brand/30 underline-offset-4 hover:text-link-hover hover:decoration-brand"
                    >
                      Eligibility verification
                    </Link>
                  </h3>
                  <p className="measure mt-2 text-muted">
                    Coverage and benefits checked before the visit, so claims do not fail on
                    eligibility.
                  </p>
                </li>
                <li className="reveal relative pb-9 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[9px] top-1.5 size-4 rounded-full border-[3px] border-paper bg-teal ring-2 ring-teal/30"
                  />
                  <p className="text-[0.875rem] font-medium text-muted">Coding</p>
                  <h3 className="text-h3 mt-0.5">
                    <Link
                      href="/services/medical-coding/"
                      className="text-brand underline decoration-brand/30 underline-offset-4 hover:text-link-hover hover:decoration-brand"
                    >
                      Medical coding
                    </Link>
                  </h3>
                  <p className="measure mt-2 text-muted">
                    CPT, ICD-10 and HCPCS codes matched to the documentation and the payer’s rules.
                  </p>
                </li>
                <li className="reveal relative pb-9 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[9px] top-1.5 size-4 rounded-full border-[3px] border-paper bg-teal ring-2 ring-teal/30"
                  />
                  <p className="text-[0.875rem] font-medium text-muted">Claims</p>
                  <h3 className="text-h3 mt-0.5">
                    <Link
                      href="/services/claims-submission/"
                      className="text-brand underline decoration-brand/30 underline-offset-4 hover:text-link-hover hover:decoration-brand"
                    >
                      Claims submission
                    </Link>
                  </h3>
                  <p className="measure mt-2 text-muted">
                    Charges entered, scrubbed and submitted clean, then tracked to a decision.
                  </p>
                </li>
                <li className="reveal relative pb-9 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[9px] top-1.5 size-4 rounded-full border-[3px] border-paper bg-teal ring-2 ring-teal/30"
                  />
                  <p className="text-[0.875rem] font-medium text-muted">Denials</p>
                  <h3 className="text-h3 mt-0.5">
                    <Link
                      href="/services/denial-management/"
                      className="text-brand underline decoration-brand/30 underline-offset-4 hover:text-link-hover hover:decoration-brand"
                    >
                      Denial management
                    </Link>
                  </h3>
                  <p className="measure mt-2 text-muted">
                    Every denial traced to its cause, corrected or appealed, and stopped from
                    repeating.
                  </p>
                </li>
                <li className="reveal relative pb-9 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[9px] top-1.5 size-4 rounded-full border-[3px] border-paper bg-teal ring-2 ring-teal/30"
                  />
                  <p className="text-[0.875rem] font-medium text-muted">A/R</p>
                  <h3 className="text-h3 mt-0.5">
                    <Link
                      href="/services/ar-follow-up/"
                      className="text-brand underline decoration-brand/30 underline-offset-4 hover:text-link-hover hover:decoration-brand"
                    >
                      A/R follow-up
                    </Link>
                  </h3>
                  <p className="measure mt-2 text-muted">
                    Unpaid claims worked by age and value until they are paid or closed.
                  </p>
                </li>
                <li className="reveal relative pb-9 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[9px] top-1.5 size-4 rounded-full border-[3px] border-paper bg-teal ring-2 ring-teal/30"
                  />
                  <p className="text-[0.875rem] font-medium text-muted">Payments</p>
                  <h3 className="text-h3 mt-0.5">
                    <Link
                      href="/services/payment-posting/"
                      className="text-brand underline decoration-brand/30 underline-offset-4 hover:text-link-hover hover:decoration-brand"
                    >
                      Payment posting
                    </Link>
                  </h3>
                  <p className="measure mt-2 text-muted">
                    ERAs and EOBs posted accurately, with underpayments flagged.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="reveal max-w-3xl">
              <h2 className="text-h2">Alongside every stage</h2>
              <p className="text-lead measure mt-4 text-muted">
                The work that keeps the cycle running: providers enrolled with the payers they bill,
                billing that stands up to an audit, and reporting on all of it.
              </p>
            </div>
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              <li>
                <Link
                  href="/services/credentialing-and-enrollment/"
                  className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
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
                    <span className="mt-1.5 block text-[0.9375rem] leading-snug text-muted">
                      Providers credentialed and enrolled with the payers you need, and kept
                      current.
                    </span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/auditing-and-compliance/"
                  className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                >
                  <FileMagnifyingGlassIcon
                    size={26}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <span>
                    <span className="block font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                      {"Auditing & compliance"}
                    </span>
                    <span className="mt-1.5 block text-[0.9375rem] leading-snug text-muted">
                      Regular reviews of coding and billing against payer and CMS rules.
                    </span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/reporting-and-analytics/"
                  className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                >
                  <ChartLineUpIcon
                    size={26}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <span>
                    <span className="block font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                      {"Reporting & analytics"}
                    </span>
                    <span className="mt-1.5 block text-[0.9375rem] leading-snug text-muted">
                      Clear monthly reporting on collections, denials and A/R.
                    </span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </section>
        <CtaBand title="Find out where your revenue cycle stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Revenue cycle management services",
            serviceType: "Revenue cycle management",
            description:
              "Revenue cycle management for US practices: eligibility, coding, claims, denials, A/R follow-up and payment posting, with credentialing, audits and reporting.",
            url: "https://www.velolinemd.com/services/",
            areaServed: { "@type": "Country", name: "United States" },
            provider: {
              "@type": "Organization",
              name: "Veloline MD",
              url: "https://www.velolinemd.com",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Revenue cycle management services",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Eligibility verification",
                    url: "https://www.velolinemd.com/services/eligibility-verification/",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Medical coding",
                    url: "https://www.velolinemd.com/services/medical-coding/",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Claims submission",
                    url: "https://www.velolinemd.com/services/claims-submission/",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Denial management",
                    url: "https://www.velolinemd.com/services/denial-management/",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "A/R follow-up",
                    url: "https://www.velolinemd.com/services/ar-follow-up/",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Payment posting",
                    url: "https://www.velolinemd.com/services/payment-posting/",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Credentialing & enrollment",
                    url: "https://www.velolinemd.com/services/credentialing-and-enrollment/",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Auditing & compliance",
                    url: "https://www.velolinemd.com/services/auditing-and-compliance/",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Reporting & analytics",
                    url: "https://www.velolinemd.com/services/reporting-and-analytics/",
                  },
                },
              ],
            },
          }}
        />
      </article>
    </>
  );
}
