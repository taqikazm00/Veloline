import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  ChartLineUpIcon,
  CheckCircleIcon,
  PaperPlaneTiltIcon,
  ReceiptIcon,
} from "@phosphor-icons/react/dist/ssr";
import { AgingBuckets } from "@/components/services/AgingBuckets";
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
  title: "AR Follow-Up Services | Veloline MD",
  description:
    "AR follow-up services: Veloline MD works your unpaid insurance claims by age and value, finds out why each is unpaid, and follows it until it is paid or closed.",
  path: "/services/ar-follow-up/",
});

const questions = [
  {
    q: "What is AR follow-up in medical billing?",
    a: "It is working the insurance claims that have been sent but not paid: checking each one’s status with the payer, finding out why it is unpaid, fixing the problem, and following up until the claim is paid or closed.",
  },
  {
    q: "What are A/R aging buckets?",
    a: "Unpaid claims grouped by how long they have been open, usually 0–30, 31–60, 61–90 and over 90 days. The buckets show where money is stuck and which claims are nearest their payer’s deadlines.",
  },
  {
    q: "What is days in A/R?",
    a: "Days in A/R is the average number of days it takes to collect what you bill. It is your total accounts receivable divided by your average daily charges.",
  },
];

export default function ArFollowUpPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/services/ar-follow-up/"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services/" },
                { label: "A/R follow-up" },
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
                      r={2.6}
                      fill="var(--teal)"
                      opacity={0.6}
                    />
                    <circle cx={16} cy={27} r={2.6} fill="var(--teal)" opacity={0.6} />
                    <circle
                      cx={6.473720558371173}
                      cy={21.5}
                      r={4}
                      fill="var(--brand)"
                      opacity={1}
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
                    Stage 5 of 6 · A/R
                    <span className="block text-[0.75rem] font-medium text-muted">
                      where this sits in your revenue cycle
                    </span>
                  </span>
                </Link>
                <h1 className="text-h1 mt-5">AR follow-up services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  AR follow-up is working the claims a payer has not paid yet: finding out why each
                  one is unpaid, fixing what is stopping it, and following it until it is paid or
                  closed.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                  <ButtonLink href="#how-we-work" variant="secondary">
                    How we work unpaid claims
                  </ButtonLink>
                </div>
              </div>
              <AgingBuckets />
            </div>
          </section>
        </div>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why do claims sit unpaid?</h2>
          <PointGrid
            items={[
              {
                title: "No claim on file",
                body: "The payer never received the claim, or received it under the wrong patient or provider, and nobody knows until someone asks.",
              },
              {
                title: "Claims waiting on information",
                body: "The payer asked for medical records, an itemized bill or details of the patient’s other coverage, and the request went unanswered.",
              },
              {
                title: "Denials nobody worked",
                body: "A denial that came back on a remittance and sat there until the appeal deadline passed.",
              },
              {
                title: "Underpayments",
                body: "A claim paid, but for less than the contract says, which looks settled unless someone checks.",
              },
              {
                title: "Deadlines getting closer",
                body: "The older a claim gets, the closer it is to the payer’s filing and appeal limits.",
              },
            ]}
          />
        </section>
        <section id="how-we-work" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
              <div>
                <h2 className="reveal text-h2">How AR follow-up works</h2>
                <div className="mt-10">
                  <ProcessSteps
                    steps={[
                      {
                        title: "Sort the A/R by age and value",
                        body: "Open claims are grouped by aging bucket (0–30, 31–60, 61–90 and over 90 days) and by payer, and the oldest and largest are worked first.",
                      },
                      {
                        title: "Find out why each claim is unpaid",
                        body: "We check the claim’s status with the payer, by portal, electronic status check or phone, and get the real reason.",
                      },
                      {
                        title: "Fix what is stopping it",
                        body: "Missing information is sent, corrected claims are resubmitted, and denials go to appeal with the documentation they need.",
                      },
                      {
                        title: "Follow up until it is closed",
                        body: "Each claim is followed until it is paid, or closed with a reason you can see.",
                      },
                      {
                        title: "Write off only with a reason",
                        body: "When a claim can’t be collected, it is written off with the reason recorded, so no balance disappears unexplained.",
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
                      A/R by age and by payer
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      What was collected from older claims
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      What was written off, and why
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
                    href="/services/reporting-and-analytics/"
                    className="group flex h-full gap-3 rounded-panel border border-line bg-paper p-5 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                  >
                    <ChartLineUpIcon
                      size={24}
                      weight="duotone"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-teal-strong"
                    />
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        {"Reporting & analytics"}
                      </span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                        Clear monthly reporting on collections, denials and A/R.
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
                  <ChipLink href="/specialties/home-health-billing/">Home health</ChipLink>
                  <ChipLink href="/specialties/laboratory-billing/">Laboratory</ChipLink>
                  <ChipLink href="/specialties/dme-billing/">DME</ChipLink>
                  <ChipLink href="/specialties/surgery-billing/">Surgery</ChipLink>
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Further reading</h2>
                <ul className="mt-4 grid gap-3">
                  <ReadingLink href="/how-to-reduce-accounts-receivable-days-in-medical-billing-services/">
                    How to Reduce AR Days in Medical Billing: A Practical Plan
                  </ReadingLink>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">A/R follow-up questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out what is sitting in your A/R." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "AR follow-up services",
            serviceType: "A/R follow-up",
            description:
              "AR follow-up is working the claims a payer has not paid yet: finding out why each one is unpaid, fixing what is stopping it, and following it until it is paid or closed.",
            url: "https://www.velolinemd.com/services/ar-follow-up/",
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
