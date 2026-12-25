import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  ChartLineUpIcon,
  CheckCircleIcon,
  HourglassHighIcon,
} from "@phosphor-icons/react/dist/ssr";
import { RemittanceExplained } from "@/components/services/RemittanceExplained";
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
  title: "Payment Posting Services | Veloline MD",
  description:
    "Payment posting services: Veloline MD posts every ERA and EOB to the claim it pays, checks each payment against what was expected, and flags underpayments.",
  path: "/services/payment-posting/",
});

const questions = [
  {
    q: "What is payment posting in medical billing?",
    a: "It is recording each payment from a payer or patient against the claim it pays, with the contractual adjustments and the patient’s share, so every account shows what is paid and what is still owed.",
  },
  {
    q: "What do the codes on a remittance mean?",
    a: "A claim adjustment reason code (CARC) says why a payment differs from the amount billed, and a group code says who is responsible for the difference: CO for a contractual obligation the patient can’t be billed for, PR for the patient’s share, such as a deductible or copay, OA for other adjustments and PI for reductions the payer made. CO-45, for example, means the charge was more than the payer allows.",
  },
  {
    q: "How do you find underpayments?",
    a: "Each payment is compared with the amount your contract or fee schedule allows for that code. When a payer pays less, the line is flagged and followed up with the payer instead of being adjusted off.",
  },
  {
    q: "Do you post paper EOBs as well as ERAs?",
    a: "Yes. ERAs are posted electronically and paper or PDF EOBs by hand, so every payment ends up on its claim.",
  },
];

export default function PaymentPostingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/services/payment-posting/"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services/" },
                { label: "Payment posting" },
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
                      r={2.6}
                      fill="var(--teal)"
                      opacity={0.6}
                    />
                    <circle
                      cx={6.473720558371175}
                      cy={10.5}
                      r={4}
                      fill="var(--brand)"
                      opacity={1}
                    />
                  </svg>
                  <span>
                    Stage 6 of 6 · Payments
                    <span className="block text-[0.75rem] font-medium text-muted">
                      where this sits in your revenue cycle
                    </span>
                  </span>
                </Link>
                <h1 className="text-h1 mt-5">Payment posting services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Payment posting is recording what each payer and patient paid against the claim it
                  belongs to, along with the adjustments and what the patient still owes.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                  <ButtonLink href="#how-we-work" variant="secondary">
                    How we post payments
                  </ButtonLink>
                </div>
              </div>
              <RemittanceExplained />
            </div>
          </section>
        </div>
        <section className="band-teal">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="reveal max-w-3xl">
              <h2 className="text-h2">ERA or EOB? Both explain a payment.</h2>
              <p className="text-lead measure mt-4 text-muted">
                A payer explains what it paid, and why, in one of two forms. Both are posted to the
                claim the same way.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="reveal rounded-panel border p-7 md:p-8 border-line bg-paper">
                <h3 className="text-h3">ERA</h3>
                <p className="mt-3 text-muted">
                  The electronic remittance advice: the payer’s explanation of a payment as an
                  electronic file (the 835), which can be matched to claims and posted
                  electronically.
                </p>
              </div>
              <div className="reveal rounded-panel border p-7 md:p-8 border-brand/25 bg-brand/[0.04]">
                <h3 className="text-h3">EOB</h3>
                <p className="mt-3 text-muted">
                  The explanation of benefits: the same information on paper or as a PDF, from
                  payers that don’t send ERAs. It is read and posted by hand.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">What goes wrong in payment posting?</h2>
          <PointGrid
            items={[
              {
                title: "Payments on the wrong claim",
                body: "A payment posted to the wrong patient, visit or line, so one balance looks paid and another looks owed.",
              },
              {
                title: "Underpayments nobody notices",
                body: "A payer pays less than your contract or fee schedule says, and the difference is adjusted off as if it were expected.",
              },
              {
                title: "Denials hidden in a remittance",
                body: "A line paid at zero on an ERA is a denial, and if it is simply posted, nobody works it.",
              },
              {
                title: "Patient balances that are wrong",
                body: "Deductible, coinsurance and copay amounts posted wrongly, so patients are billed too much or too little.",
              },
              {
                title: "Deposits that don’t reconcile",
                body: "What was posted doesn’t match what reached the bank, and nobody can say which is right.",
              },
            ]}
          />
        </section>
        <section id="how-we-work" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
              <div>
                <h2 className="reveal text-h2">How payment posting works</h2>
                <div className="mt-10">
                  <ProcessSteps
                    steps={[
                      {
                        title: "Match each payment to its claim",
                        body: "ERAs and EOBs are matched to the claim and the line they pay, patient by patient.",
                      },
                      {
                        title: "Post payments and adjustments",
                        body: "Each payment, contractual adjustment and patient responsibility is posted with the payer’s reason codes, so the balance left is the balance owed.",
                      },
                      {
                        title: "Check what was paid against what was expected",
                        body: "Payments are compared with the amount your contract or fee schedule allows, and underpayments are flagged.",
                      },
                      {
                        title: "Send denials to be worked",
                        body: "Lines the payer denied are routed to denial management, not posted and forgotten.",
                      },
                      {
                        title: "Reconcile with your deposits",
                        body: "What was posted is checked against what reached your bank, so every payment due is accounted for.",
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
                      Payments and adjustments posted, by payer
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Underpayments found, and what was done about them
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Posted totals reconciled with your deposits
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
                  <ChipLink href="/specialties/laboratory-billing/">Laboratory</ChipLink>
                  <ChipLink href="/specialties/family-medicine-billing/">Family medicine</ChipLink>
                  <ChipLink href="/specialties/physical-therapy-billing/">
                    Physical therapy
                  </ChipLink>
                  <ChipLink href="/specialties/dental-billing/">Dental</ChipLink>
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Further reading</h2>
                <ul className="mt-4 grid gap-3">
                  <ReadingLink href="/what-is-eob-in-medical-billing/">
                    What Is an EOB in Medical Billing? How to Read One
                  </ReadingLink>
                  <ReadingLink href="/what-is-allowed-amount-in-medical-billing/">
                    What Is the Allowed Amount in Medical Billing?
                  </ReadingLink>
                  <ReadingLink href="/what-is-era-in-medical-billing/">
                    What Is ERA in Medical Billing? The 835 Remittance Explained
                  </ReadingLink>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Payment posting questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out whether your payers are paying what they should." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Payment posting services",
            serviceType: "Payment posting",
            description:
              "Payment posting is recording what each payer and patient paid against the claim it belongs to, along with the adjustments and what the patient still owes.",
            url: "https://www.velolinemd.com/services/payment-posting/",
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
