import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  ChartLineUpIcon,
  CheckCircleIcon,
  FileMagnifyingGlassIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ClaimLine } from "@/components/services/ClaimLine";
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
  title: "Medical Coding Services | Veloline MD",
  description:
    "Medical coding services: Veloline MD assigns CPT, ICD-10 and HCPCS codes from your providers’ documentation and checks them against payer rules first.",
  path: "/services/medical-coding/",
});

const questions = [
  {
    q: "What does a medical coder do?",
    a: "A coder reads the provider’s documentation for a visit and assigns the codes a claim is built from: CPT or HCPCS codes for the services, ICD-10-CM codes for the diagnoses, and any modifiers. The codes have to match what the record supports and what the payer’s rules allow.",
  },
  {
    q: "What is the difference between medical coding and medical billing?",
    a: "Coding turns the visit into codes. Billing turns those codes into a claim, sends it to the payer and follows it until it is paid. Veloline MD does both, so a coding question found during billing goes straight back to the coder.",
  },
  {
    q: "How do you keep up with code changes?",
    a: "CPT codes change each January and ICD-10-CM codes each October, and payers change their own policies through the year. Codes are checked against the current code sets and payer rules before each claim goes out.",
  },
];

export default function MedicalCodingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/services/medical-coding/"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services/" },
                { label: "Medical coding" },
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
                      r={4}
                      fill="var(--brand)"
                      opacity={1}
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
                    Stage 2 of 6 · Coding
                    <span className="block text-[0.75rem] font-medium text-muted">
                      where this sits in your revenue cycle
                    </span>
                  </span>
                </Link>
                <h1 className="text-h1 mt-5">Medical coding services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Medical coding is turning what a provider documented about a visit into the
                  standard codes payers read: CPT and HCPCS codes for what was done, and ICD-10
                  codes for why.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                  <ButtonLink href="#how-we-work" variant="secondary">
                    How we code a visit
                  </ButtonLink>
                </div>
              </div>
              <ClaimLine />
            </div>
          </section>
        </div>
        <section className="band-teal">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="reveal max-w-3xl">
              <h2 className="text-h2">
                Procedure codes or diagnosis codes? A claim needs both to agree.
              </h2>
              <p className="text-lead measure mt-4 text-muted">
                Every line on a claim pairs what was done with why it was done, and the payer checks
                that the two support each other.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="reveal rounded-panel border p-7 md:p-8 border-line bg-paper">
                <h3 className="text-h3">CPT and HCPCS</h3>
                <p className="mt-3 text-muted">
                  What the provider did: the visit, procedure, test or supply. CPT codes are
                  published by the AMA; HCPCS Level II codes cover supplies, equipment and services
                  CPT doesn’t.
                </p>
              </div>
              <div className="reveal rounded-panel border p-7 md:p-8 border-brand/25 bg-brand/[0.04]">
                <h3 className="text-h3">ICD-10-CM</h3>
                <p className="mt-3 text-muted">
                  Why it was done: the patient’s diagnoses and symptoms, coded to the detail the
                  documentation supports. If the diagnosis doesn’t justify the procedure, the payer
                  can deny the line.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Where does coding go wrong?</h2>
          <PointGrid
            items={[
              {
                title: "Codes the notes don’t support",
                body: "A visit level or procedure code higher or lower than the documentation shows, which a payer can deny or an audit can take back.",
              },
              {
                title: "Missing or wrong modifiers",
                body: "A modifier left off, or used where the payer doesn’t accept it, so a correct service is denied or paid wrongly.",
              },
              {
                title: "Diagnoses that don’t justify the service",
                body: "ICD-10 codes too vague for the payer, or that don’t show the medical necessity of the procedure billed.",
              },
              {
                title: "Code sets that change every year",
                body: "CPT changes each January and ICD-10-CM each October, and a code that was right last year can be deleted or replaced.",
              },
              {
                title: "Bundling edits",
                body: "Two services billed together that the payer’s edits treat as one, so one of them is denied.",
              },
            ]}
          />
        </section>
        <section id="how-we-work" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
              <div>
                <h2 className="reveal text-h2">How the medical coding process works</h2>
                <div className="mt-10">
                  <ProcessSteps
                    steps={[
                      {
                        title: "Read the documentation",
                        body: "We code from the provider’s note for the visit: what was done, why, and what the record supports.",
                      },
                      {
                        title: "Assign the codes",
                        body: "CPT or HCPCS codes for each service, ICD-10-CM codes for each diagnosis, and the modifiers the services need.",
                      },
                      {
                        title: "Check them against payer rules",
                        body: "Each claim is checked for bundling edits, modifier rules and medical necessity before it is submitted.",
                      },
                      {
                        title: "Ask when the notes are unclear",
                        body: "Where the documentation doesn’t support a code, we ask the provider rather than guess.",
                      },
                      {
                        title: "Feed back what we see",
                        body: "Patterns, such as a note that keeps missing something a code needs, go back to your providers, so later visits are documented to support their codes.",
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
                      Coding-related denials, by reason and by payer
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Questions raised with your providers, and how they were resolved
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Code changes that affect your practice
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
              </ul>
            </div>
            <div className="grid content-start gap-10">
              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">
                  Related specialties
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  <ChipLink href="/specialties/internal-medicine-billing/">
                    Internal medicine
                  </ChipLink>
                  <ChipLink href="/specialties/surgery-billing/">Surgery</ChipLink>
                  <ChipLink href="/specialties/wound-care-billing/">Wound care</ChipLink>
                  <ChipLink href="/specialties/laboratory-billing/">Laboratory</ChipLink>
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Further reading</h2>
                <ul className="mt-4 grid gap-3">
                  <ReadingLink href="/medical-billing-vs-medical-coding-difference/">
                    Medical Billing vs Medical Coding: What’s the Difference?
                  </ReadingLink>
                  <ReadingLink href="/what-is-medical-coding/">
                    What Is Medical Coding? A Guide for Healthcare Providers
                  </ReadingLink>
                  <ReadingLink href="/icd-10-codes-for-skin-tags/">
                    ICD-10 Codes for Skin Tags: L91.8, K64.4 and Removal Coding
                  </ReadingLink>
                  <ReadingLink href="/anemia-icd-10-codes/">Anemia ICD-10 Codes</ReadingLink>
                  <ReadingLink href="/icd-10-code-for-dizziness-and-giddiness/">
                    Understanding ICD-10 Code R42 for Dizziness and Giddiness
                  </ReadingLink>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Medical coding questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out what coding errors are costing your practice." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Medical coding services",
            serviceType: "Medical coding",
            description:
              "Medical coding is turning what a provider documented about a visit into the standard codes payers read: CPT and HCPCS codes for what was done, and ICD-10 codes for why.",
            url: "https://www.velolinemd.com/services/medical-coding/",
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
