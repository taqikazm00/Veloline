import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  ChartLineUpIcon,
  CheckCircleIcon,
  CodeIcon,
  HourglassHighIcon,
  IdentificationCardIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ClaimJourney } from "@/components/services/ClaimJourney";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ChipLink } from "@/components/ui/ChipLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { ReadingLink } from "@/components/ui/ReadingLink";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Medical Claims Submission Services | Veloline MD",
  description:
    "Medical claims submission services: Veloline MD enters charges, scrubs each claim against payer rules, submits it and tracks it until the payer decides.",
  path: "/services/claims-submission/",
});

const questions = [
  {
    q: "What is a clean claim?",
    a: "A claim with everything the payer needs to process it the first time: correct patient and insurance details, valid codes and modifiers, the right place of service and provider information, and nothing that fails the payer’s edits.",
  },
  {
    q: "What is the difference between a CMS-1500 and a UB-04?",
    a: "The CMS-1500 (sent electronically as the 837P) is the professional claim that physicians and other practitioners use. The UB-04 (the 837I) is the institutional claim that facilities such as hospitals and home health agencies use. Which one applies depends on who provided the service, not on the payer.",
  },
  {
    q: "How long do we have to submit a claim?",
    a: "It depends on the payer. Medicare’s limit is 12 months from the date of service. Commercial and Medicaid plans set their own limits in their contracts and rules, and some are much shorter, so each claim is worked to its payer’s deadline.",
  },
  {
    q: "Is charge entry part of claims submission?",
    a: "Yes. Entering the charges is where a claim starts, so it is part of this service: charges are matched to your schedule, entered with the patient’s details, and checked before the claim is built.",
  },
];

export default function ClaimsSubmissionPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/services/claims-submission/"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services/" },
                { label: "Claims submission" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper py-1.5 pl-1.5 pr-4 text-[0.84375rem] font-semibold leading-tight text-ink transition-[border-color,box-shadow] duration-150 hover:border-brand hover:shadow-soft"
                >
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <circle
                      cx="16"
                      cy="16"
                      r={11}
                      fill="none"
                      stroke="var(--line)"
                      strokeWidth="2"
                    />
                    <circle cx={16} cy={5} r={2.6} fill="var(--teal)" opacity={0.6} />
                    <circle
                      cx={25.526279441628827}
                      cy={10.5}
                      r={2.6}
                      fill="var(--teal)"
                      opacity={0.6}
                    />
                    <circle
                      cx={25.526279441628827}
                      cy={21.5}
                      r={4}
                      fill="var(--brand)"
                      opacity={1}
                    />
                    <circle cx={16} cy={27} r={2.6} fill="var(--teal)" opacity={0.6} />
                    <circle
                      cx={6.473720558371173}
                      cy={21.5}
                      r={2.6}
                      fill="var(--teal)"
                      opacity={0.6}
                    />
                    <circle
                      cx={6.473720558371175}
                      cy={10.5}
                      r={2.6}
                      fill="var(--teal)"
                      opacity={0.6}
                    />
                  </svg>
                  <span>
                    Stage 3 of 6 · Claims
                    <span className="block text-[0.75rem] font-medium text-muted">
                      where this sits in your revenue cycle
                    </span>
                  </span>
                </Link>
                <h1 className="text-h1 mt-5">Medical claims submission services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Medical claims submission is turning a visit’s charges into a clean claim, sending
                  it to the payer, and following it until the payer has made a decision.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                  <ButtonLink href="#how-we-work" variant="secondary">
                    How we submit a claim
                  </ButtonLink>
                </div>
              </div>
              <ClaimJourney />
            </div>
          </section>
        </div>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">What holds a claim up?</h2>
          <PointGrid
            items={[
              {
                title: "Charges that never become claims",
                body: "A visit on the schedule with no charge entered, so it is never billed at all.",
              },
              {
                title: "Errors the payer’s edits catch",
                body: "Missing or invalid data, the wrong place of service, or codes that fail the payer’s edits, so the claim is rejected before it is processed.",
              },
              {
                title: "The wrong form or the wrong payer",
                body: "A professional claim sent where an institutional one was needed, or a claim sent to a plan that isn’t the patient’s primary.",
              },
              {
                title: "Claims sent late",
                body: "A claim that reaches the payer after its timely-filing limit can be denied however correct it is.",
              },
              {
                title: "Claims nobody is watching",
                body: "Submitted, then forgotten: no acknowledgment checked and no status followed, until the claim ages into A/R.",
              },
            ]}
          />
        </section>
        <section id="how-we-work" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
              <div>
                <h2 className="reveal text-h2">How the claims submission process works</h2>
                <div className="mt-10">
                  <ProcessSteps
                    steps={[
                      {
                        title: "Capture every charge",
                        body: "We match the charges against your appointment schedule, so a visit without a charge is caught before it goes unbilled.",
                      },
                      {
                        title: "Enter charges and patient details",
                        body: "Charges, demographics and insurance details are entered into your practice management system as the visit was documented.",
                      },
                      {
                        title: "Scrub the claim",
                        body: "Each claim is checked against payer and coding edits before it leaves: codes, modifiers, place of service, and provider and patient details.",
                      },
                      {
                        title: "Submit it the way the payer takes it",
                        body: "Electronically through the clearinghouse wherever the payer accepts it, and on a CMS-1500 or UB-04 where it doesn’t.",
                      },
                      {
                        title: "Fix rejections and track it to a decision",
                        body: "Clearinghouse and payer rejections are corrected and sent again, and every claim is followed until the payer pays or denies it.",
                      },
                    ]}
                  />
                </div>
              </div>
              <aside className="lg:pt-2">
                <div className="reveal rounded-panel border border-line bg-paper p-7 shadow-soft lg:sticky lg:top-28">
                  <ChartLineUpIcon
                    size={28}
                    weight="duotone"
                    aria-hidden="true"
                    className="text-teal-strong"
                  />
                  <h3 className="text-h3 mt-4">What you see each month</h3>
                  <ul className="mt-5 grid gap-3">
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Claims submitted, and where each one stands
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Rejections, why they happened and how they were fixed
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Visits on the schedule still waiting to be billed
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
        <section
          aria-labelledby="calculator-teaser"
          className="mx-auto max-w-[72rem] px-5 pb-20 md:px-8 md:pb-28"
        >
          <div
            className="grid items-center gap-6 rounded-[20px] p-7 md:p-10 lg:grid-cols-[1.4fr_1fr]"
            style={{
              background:
                "linear-gradient(120deg, color-mix(in srgb, var(--brand) 9%, var(--paper)), color-mix(in srgb, var(--teal) 14%, var(--paper)))",
            }}
          >
            <div>
              <p className="label-section">Free tool</p>
              <h2 id="calculator-teaser" className="text-h2 mt-2.5">
                What are denials costing your practice?
              </h2>
              <p className="measure mt-3 text-muted">
                A few numbers you already know. See the rework cost and what never comes back, with
                every assumption shown.
              </p>
              <ButtonLink href="/denial-cost-calculator/" variant="primary" className="mt-6">
                Open the calculator
              </ButtonLink>
            </div>
            <dl className="flex flex-wrap gap-2.5" aria-label="The calculator starts from">
              <div className="rounded-control bg-paper px-3.5 py-3">
                <dt className="text-[0.8125rem] text-muted">Claims a month</dt>
                <dd className="font-display text-[1.125rem] font-bold tabular-nums text-ink">
                  1,000
                </dd>
              </div>
              <div className="rounded-control bg-paper px-3.5 py-3">
                <dt className="text-[0.8125rem] text-muted">Denial rate</dt>
                <dd className="font-display text-[1.125rem] font-bold tabular-nums text-ink">
                  7.5%
                </dd>
              </div>
              <div className="rounded-control bg-paper px-3.5 py-3">
                <dt className="text-[0.8125rem] text-muted">Average paid</dt>
                <dd className="font-display text-[1.125rem] font-bold tabular-nums text-ink">
                  $120
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="border-t border-line">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 grid gap-12 py-20 md:py-24 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="text-h2">Related billing services</h2>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                <li>
                  <Link
                    href="/services/medical-coding/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <CodeIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        Medical coding
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        CPT, ICD-10 and HCPCS codes matched to the documentation and the payer’s
                        rules.
                      </span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/eligibility-verification/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <IdentificationCardIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        Eligibility verification
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        Coverage and benefits checked before the visit, so claims do not fail on
                        eligibility.
                      </span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/denial-management/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <ArrowsCounterClockwiseIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        Denial management
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        Every denial traced to its cause, corrected or appealed, and stopped from
                        repeating.
                      </span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/ar-follow-up/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <HourglassHighIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        A/R follow-up
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        Unpaid claims worked by age and value until they are paid or closed.
                      </span>
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
            <div className="grid content-start gap-10">
              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">
                  Related specialties
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  <ChipLink href="/specialties/family-medicine-billing/">Family medicine</ChipLink>
                  <ChipLink href="/specialties/internal-medicine-billing/">
                    Internal medicine
                  </ChipLink>
                  <ChipLink href="/specialties/home-health-billing/">Home health</ChipLink>
                  <ChipLink href="/specialties/dme-billing/">DME</ChipLink>
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Further reading</h2>
                <ul className="mt-4 grid gap-3">
                  <ReadingLink href="/medical-billing-company-cost/">
                    How Much Do Medical Billing Companies Charge?
                  </ReadingLink>
                  <ReadingLink href="/hcfa-form-cms-1500-guide/">
                    HCFA Form (CMS-1500): Every Box, and Where to Get One
                  </ReadingLink>
                  <ReadingLink href="/ub04-form-medical-billing/">
                    UB-04 Form (CMS-1450): All 81 Form Locators Explained
                  </ReadingLink>
                  <ReadingLink href="/place-of-service-pos-11-in-medical-billing/">
                    POS 11 in Medical Billing: Definition and Billing Rules
                  </ReadingLink>
                  <ReadingLink href="/what-is-charge-entry-in-medical-billing/">
                    What Is Charge Entry in Medical Billing?
                  </ReadingLink>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Claims submission questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out how many of your claims go out clean." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Medical claims submission services",
            serviceType: "Claims submission",
            description:
              "Medical claims submission is turning a visit’s charges into a clean claim, sending it to the payer, and following it until the payer has made a decision.",
            url: "https://www.velolinemd.com/services/claims-submission/",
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
