import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  ChartLineUpIcon,
  CheckCircleIcon,
  PaperPlaneTiltIcon,
  ReceiptIcon,
  SealCheckIcon,
} from "@phosphor-icons/react/dist/ssr";
import { EligibilityCheck } from "@/components/services/EligibilityCheck";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ChipLink } from "@/components/ui/ChipLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { ProcessSteps } from "@/components/ui/ProcessSteps";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Insurance Eligibility Verification Services | Veloline MD",
  description:
    "Insurance eligibility verification services: Veloline MD checks each patient’s coverage and benefits before the visit, so claims don’t fail on eligibility.",
  path: "/services/eligibility-verification/",
});

const questions = [
  {
    q: "What is insurance eligibility verification?",
    a: "It is confirming, before a visit, that the patient’s insurance is active on the date of service and what the plan covers for that service: the copay, deductible, coinsurance, visit limits, network status, and any referral or authorization it requires.",
  },
  {
    q: "Why check eligibility before every visit, not just the first?",
    a: "Coverage changes between visits. Patients change jobs and plans, deductibles start again when a plan year renews, and visit limits get used up. A check before each visit finds those changes before the claim is sent.",
  },
  {
    q: "What happens when coverage can’t be confirmed?",
    a: "The visit is flagged to your team before the patient arrives, with what was found: inactive coverage, a different payer, or a plan that needs a referral or authorization. Your team then decides with the patient how to go ahead.",
  },
];

export default function EligibilityVerificationPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/services/eligibility-verification/"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services/" },
                { label: "Eligibility verification" },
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
                    <circle cx={16} cy={5} r={4} fill="var(--brand)" opacity={1} />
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
                      r={2.6}
                      fill="var(--teal)"
                      opacity={0.6}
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
                    Stage 1 of 6 · Eligibility
                    <span className="block text-[0.75rem] font-medium text-muted">
                      where this sits in your revenue cycle
                    </span>
                  </span>
                </Link>
                <h1 className="text-h1 mt-5">Insurance eligibility verification services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Insurance eligibility verification is checking, before a visit, that a patient’s
                  coverage is active and what their plan covers for the service, so the claim does
                  not fail on eligibility.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                  <ButtonLink href="#how-we-work" variant="secondary">
                    How we check coverage
                  </ButtonLink>
                </div>
              </div>
              <EligibilityCheck />
            </div>
          </section>
        </div>
        <section className="band-teal">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="reveal max-w-3xl">
              <h2 className="text-h2">Eligibility or benefits? A visit needs both checked.</h2>
              <p className="text-lead measure mt-4 text-muted">
                Active coverage doesn’t mean the plan pays for this service. A verification answers
                two questions.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="reveal rounded-panel border p-7 md:p-8 border-line bg-paper">
                <h3 className="text-h3">Eligibility</h3>
                <p className="mt-3 text-muted">
                  Is the patient covered on the date of service? The plan is active, the member ID
                  and subscriber details are right, and the plan on file is the one that will be
                  billed.
                </p>
              </div>
              <div className="reveal rounded-panel border p-7 md:p-8 border-brand/25 bg-brand/[0.04]">
                <h3 className="text-h3">Benefits</h3>
                <p className="mt-3 text-muted">
                  What does the plan pay for this service? The copay, the deductible left to meet,
                  coinsurance, visit limits, network status, and any referral or authorization the
                  plan requires.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">What goes wrong when coverage isn’t checked?</h2>
          <PointGrid
            items={[
              {
                title: "Coverage that changed",
                body: "The patient changed plans, lost coverage or moved to Medicare since their last visit, and the claim goes to a payer that no longer covers them.",
              },
              {
                title: "Details that don’t match",
                body: "A wrong member ID, a misspelled name or the wrong subscriber, and the payer can’t match the claim to a patient.",
              },
              {
                title: "Services the plan doesn’t pay for",
                body: "Visit limits already used, a service the plan excludes, or a referral or authorization the plan requires and the claim can’t show.",
              },
              {
                title: "Out-of-network surprises",
                body: "A provider who isn’t in the patient’s network, found only when the claim comes back.",
              },
              {
                title: "Balances nobody mentioned",
                body: "A deductible or coinsurance found after the visit, when the patient is billed for something nobody told them about.",
              },
            ]}
          />
        </section>
        <section id="how-we-work" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
              <div>
                <h2 className="reveal text-h2">
                  How does insurance eligibility verification work?
                </h2>
                <div className="mt-10">
                  <ProcessSteps
                    steps={[
                      {
                        title: "Start from your schedule",
                        body: "We work from the visits on your schedule and the insurance details on file, primary and secondary plans included.",
                      },
                      {
                        title: "Confirm coverage for the date of service",
                        body: "Each patient’s coverage is checked with the payer, through its portal or an electronic eligibility check, for the day of the visit.",
                      },
                      {
                        title: "Check the benefits for the service",
                        body: "We confirm what the plan pays for the visit: copay, deductible, coinsurance, visit limits and network status.",
                      },
                      {
                        title: "Flag what needs action",
                        body: "Anything that would stop the claim, such as inactive coverage, the wrong payer on file, or a referral or authorization the plan requires, is flagged to your team before the visit.",
                      },
                      {
                        title: "Record it where your team works",
                        body: "What we find goes into your practice management system, so the front desk knows what to collect and the claim goes to the right payer.",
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
                      Coverage problems found before visits, by payer
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Eligibility denials, by payer and reason
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Changes of plan and inactive coverage we found
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
        <section className="border-t border-line">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 grid gap-12 py-20 md:py-24 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="text-h2">Related billing services</h2>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                <li>
                  <Link
                    href="/services/claims-submission/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <PaperPlaneTiltIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        Claims submission
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        Charges entered, scrubbed and submitted clean, then tracked to a decision.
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
                    href="/services/payment-posting/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <ReceiptIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        Payment posting
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        ERAs and EOBs posted accurately, with underpayments flagged.
                      </span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/credentialing-and-enrollment/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <SealCheckIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        {"Credentialing & enrollment"}
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        Providers credentialed and enrolled with the payers you need, and kept
                        current.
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
                  <ChipLink href="/specialties/behavioral-health-billing/">
                    Behavioral health
                  </ChipLink>
                  <ChipLink href="/specialties/physical-therapy-billing/">
                    Physical therapy
                  </ChipLink>
                  <ChipLink href="/specialties/chiropractic-billing/">Chiropractic</ChipLink>
                  <ChipLink href="/specialties/family-medicine-billing/">Family medicine</ChipLink>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Eligibility verification questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out how many of your claims fail on eligibility." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Insurance eligibility verification services",
            serviceType: "Eligibility verification",
            description:
              "Insurance eligibility verification is checking, before a visit, that a patient’s coverage is active and what their plan covers for the service, so the claim does not fail on eligibility.",
            url: "https://www.velolinemd.com/services/eligibility-verification/",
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
