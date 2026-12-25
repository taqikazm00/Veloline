import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  ChartLineUpIcon,
  CheckCircleIcon,
  FileMagnifyingGlassIcon,
  HourglassHighIcon,
  ReceiptIcon,
} from "@phosphor-icons/react/dist/ssr";
import { FourNumbers } from "@/components/services/FourNumbers";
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
  title: "Revenue Cycle Analytics & Reporting | Veloline MD",
  description:
    "Revenue cycle analytics and reporting: your collections, denials and A/R broken down by payer, provider and service, with what changed, why, and what to do.",
  path: "/services/reporting-and-analytics/",
});

const questions = [
  {
    q: "What is revenue cycle analytics?",
    a: "It is measuring how charges become payments in your practice, and where that slows down or leaks: which payers deny or underpay, which claims age, and how much of what you are owed you collect.",
  },
  {
    q: "Which numbers should a practice watch?",
    a: "A few cover most of it. Days in A/R: how long it takes, on average, to collect what you bill. Net collection rate: what you collected out of what you could have collected, after contractual adjustments. Denial rate: the share of claims denied. Clean claim rate: the share of claims accepted on the first submission.",
  },
  {
    q: "Can the reports be built around our practice?",
    a: "Yes. Reports are customised to what you need to see, by payer, provider, location or service.",
  },
];

export default function ReportingAndAnalyticsPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/services/reporting-and-analytics/"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services/" },
                { label: "Reporting & analytics" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Supporting service</p>
                <h1 className="text-h1 mt-3">Revenue cycle analytics and reporting</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Revenue cycle analytics is measuring how money moves through your practice, from
                  charges to payments, to show where it is delayed or lost and why.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                  <ButtonLink href="#how-we-work" variant="secondary">
                    How we report
                  </ButtonLink>
                </div>
              </div>
              <FourNumbers />
            </div>
          </section>
        </div>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">What can’t you see without good reporting?</h2>
          <PointGrid
            items={[
              {
                title: "Numbers without reasons",
                body: "A report that says collections fell, but not which payer, provider or service caused it.",
              },
              {
                title: "Denials that repeat",
                body: "The same denial reasons month after month, because nobody is looking at them together.",
              },
              {
                title: "A/R that ages quietly",
                body: "Claims getting older in the background until they are past the payer’s deadline.",
              },
              {
                title: "Underpayments that look normal",
                body: "A payer paying less than the contract, which only shows when payments are compared with what was expected.",
              },
            ]}
          />
        </section>
        <section id="how-we-work" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
              <div>
                <h2 className="reveal text-h2">How Veloline MD reports on your revenue cycle</h2>
                <div className="mt-10">
                  <ProcessSteps
                    steps={[
                      {
                        title: "Pull the data together",
                        body: "Charges, payments, adjustments, denials and open claims come from your practice management system and the payers’ remittances.",
                      },
                      {
                        title: "Reconcile it",
                        body: "The numbers are checked against each other and against your deposits before anyone draws a conclusion from them.",
                      },
                      {
                        title: "Break it down",
                        body: "By payer, provider, location, service and month, so a change can be traced to where it started.",
                      },
                      {
                        title: "Explain what changed",
                        body: "Each report says what moved and why, in plain words, not just in charts.",
                      },
                      {
                        title: "Agree what to do",
                        body: "Findings come with recommendations, and we agree the actions with you.",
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
                      Charges, payments and adjustments for the month
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Denials by reason and payer, and A/R by age
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Trends over the months, with what changed and why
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
                    href="/services/auditing-and-compliance/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <FileMagnifyingGlassIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        {"Auditing & compliance"}
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        Regular reviews of coding and billing against payer and CMS rules.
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
                  <ChipLink href="/specialties/laboratory-billing/">Laboratory</ChipLink>
                  <ChipLink href="/specialties/behavioral-health-billing/">
                    Behavioral health
                  </ChipLink>
                  <ChipLink href="/specialties/surgery-billing/">Surgery</ChipLink>
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Further reading</h2>
                <ul className="mt-4 grid gap-3">
                  <ReadingLink href="/how-to-choose-a-revenue-cycle-management-company/">
                    How to Choose a Revenue Cycle Management Company: 12 Questions to Ask
                  </ReadingLink>
                  <ReadingLink href="/2027-medicare-physician-fee-schedule/">
                    2027 Medicare Fee Schedule: The Pay Fix and What Changes
                  </ReadingLink>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Reporting questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out what your numbers aren’t telling you." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Revenue cycle analytics and reporting",
            serviceType: "Reporting & analytics",
            description:
              "Revenue cycle analytics is measuring how money moves through your practice, from charges to payments, to show where it is delayed or lost and why.",
            url: "https://www.velolinemd.com/services/reporting-and-analytics/",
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
