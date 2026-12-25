import Link from "next/link";
import {
  ChartLineUpIcon,
  CheckCircleIcon,
  CodeIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react/dist/ssr";
import { AuditSelfCheck } from "@/components/services/AuditSelfCheck";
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
  title: "Medical Billing Audit Services | Veloline MD",
  description:
    "Medical billing audit services: Veloline MD reviews your coding and billing against the documentation and payer and CMS rules, reports findings and fixes causes.",
  path: "/services/auditing-and-compliance/",
});

const questions = [
  {
    q: "What does a medical billing audit check?",
    a: "Whether what was billed matches what was documented and what the payer allows: the codes and visit levels, the modifiers, the diagnoses that support each service, and the payer’s and CMS’s rules for each.",
  },
  {
    q: "How often should a practice audit its billing?",
    a: "The OIG’s compliance guidance for physician practices counts regular auditing and monitoring as a basic part of a compliance program. How often depends on your size, your specialties and past findings, and areas with problems are checked again sooner.",
  },
];

export default function AuditingAndCompliancePage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/services/auditing-and-compliance/"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services/" },
                { label: "Auditing & compliance" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Supporting service</p>
                <h1 className="text-h1 mt-3">Medical billing audit services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  A medical billing audit is a review of claims against the medical record and the
                  payer’s rules, to find coding and billing errors before a payer does and fix what
                  caused them.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                  <ButtonLink href="#how-we-work" variant="secondary">
                    How we run an audit
                  </ButtonLink>
                </div>
              </div>
              <AuditSelfCheck />
            </div>
          </section>
        </div>
        <section className="band-teal">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="reveal max-w-3xl">
              <h2 className="text-h2">Internal or external audit? One finds the problems first.</h2>
              <p className="text-lead measure mt-4 text-muted">
                Any practice can be audited by a payer or by Medicare’s contractors. An internal
                audit looks at the same things first, on your terms.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="reveal rounded-panel border p-7 md:p-8 border-line bg-paper">
                <h3 className="text-h3">Internal audit</h3>
                <p className="mt-3 text-muted">
                  A review your practice chooses to run, of a sample of claims against the
                  documentation, so errors are corrected and their causes fixed.
                </p>
              </div>
              <div className="reveal rounded-panel border p-7 md:p-8 border-brand/25 bg-brand/[0.04]">
                <h3 className="text-h3">External audit</h3>
                <p className="mt-3 text-muted">
                  A review by a payer or a government contractor, such as Medicare’s Recovery Audit
                  Contractors, which can ask for records and take back payments the records don’t
                  support.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why audit your billing?</h2>
          <PointGrid
            items={[
              {
                title: "Coding that drifts from the notes",
                body: "Over time, codes and visit levels can drift away from what the documentation supports, and nobody notices until a payer asks for records.",
              },
              {
                title: "Modifiers used out of habit",
                body: "Modifiers such as 25 and 59 added routinely, where payers expect them only in specific situations.",
              },
              {
                title: "Rules that change",
                body: "Payer policies, CMS rules and code sets change through the year, and a process that was right last year may not be now.",
              },
              {
                title: "Overpayments you have to return",
                body: "An identified Medicare or Medicaid overpayment has to be reported and returned within 60 days, or by the cost report’s due date if that is later.",
              },
              {
                title: "Findings with no follow-through",
                body: "An audit that lists errors but doesn’t change the process that made them finds the same errors next time.",
              },
            ]}
          />
        </section>
        <section id="how-we-work" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
              <div>
                <h2 className="reveal text-h2">How a medical billing audit works</h2>
                <div className="mt-10">
                  <ProcessSteps
                    steps={[
                      {
                        title: "Choose the sample",
                        body: "We agree with you which providers, services and payers to review, and draw a sample of claims from them.",
                      },
                      {
                        title: "Review the documentation against the billing",
                        body: "Each claim in the sample is checked against the medical record: the codes, the visit level, the modifiers and the diagnoses.",
                      },
                      {
                        title: "Check it against payer and CMS rules",
                        body: "Claims are checked against payer policies and CMS rules, not just against the code book.",
                      },
                      {
                        title: "Report what was found",
                        body: "You get the findings in plain words: what was wrong, what it means and what to correct, including any overpayment to return.",
                      },
                      {
                        title: "Fix the cause and train your team",
                        body: "Corrections go into the billing process, and your team is shown what changed and why.",
                      },
                      {
                        title: "Check again",
                        body: "Areas with findings are reviewed again later, so a fix that didn’t hold is caught.",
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
                  <h3 className="text-h3 mt-4">What you get from each audit</h3>
                  <ul className="mt-5 grid gap-3">
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Findings by provider and by area, in plain words
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Corrections to make, and any overpayments to return
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      What changed in the process, and when it will be checked again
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
                  <ChipLink href="/specialties/surgery-billing/">Surgery</ChipLink>
                  <ChipLink href="/specialties/internal-medicine-billing/">
                    Internal medicine
                  </ChipLink>
                  <ChipLink href="/specialties/wound-care-billing/">Wound care</ChipLink>
                  <ChipLink href="/specialties/home-health-billing/">Home health</ChipLink>
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Further reading</h2>
                <ul className="mt-4 grid gap-3">
                  <ReadingLink href="/medical-billing-compliance-checklist-2026-us-healthcare-providers/">
                    Medical Billing Compliance Checklist for US Practices
                  </ReadingLink>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Billing audit questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out what an audit of your billing would find." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Medical billing audit services",
            serviceType: "Auditing & compliance",
            description:
              "A medical billing audit is a review of claims against the medical record and the payer’s rules, to find coding and billing errors before a payer does and fix what caused them.",
            url: "https://www.velolinemd.com/services/auditing-and-compliance/",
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
