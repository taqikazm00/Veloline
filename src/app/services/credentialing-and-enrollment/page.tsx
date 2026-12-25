import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  ChartLineUpIcon,
  CheckCircleIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react/dist/ssr";
import { CredentialingChecklist } from "@/components/services/CredentialingChecklist";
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
  title: "Medical Credentialing Services | Veloline MD",
  description:
    "Medical credentialing services: Veloline MD handles provider credentialing and payer enrollment, from applications and CAQH to payer follow-up and re-credentialing.",
  path: "/services/credentialing-and-enrollment/",
});

const questions = [
  {
    q: "How long does credentialing take?",
    a: "It depends on the payer. Each sets its own process and timeline, and some take several months from a complete application to an effective date. A complete, consistent application avoids the delays that missing information causes.",
  },
  {
    q: "What do you need from us to start?",
    a: "The provider’s licences, DEA registration if they have one, board certification, malpractice insurance, NPI and work history, the practice’s tax ID and W-9, and access to the provider’s CAQH profile if they have one.",
  },
  {
    q: "Do you handle re-credentialing?",
    a: "Yes. Re-credentialing dates, licence and insurance expiries and CAQH re-attestations are tracked and worked before they come due.",
  },
  {
    q: "Can you enroll a new provider joining our practice?",
    a: "Yes. A new provider is credentialed and enrolled with the payers your practice bills and linked to your group, so their claims can be paid.",
  },
];

export default function CredentialingAndEnrollmentPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/services/credentialing-and-enrollment/"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services/" },
                { label: "Credentialing & enrollment" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Supporting service</p>
                <h1 className="text-h1 mt-3">
                  Medical credentialing services and payer enrollment
                </h1>
                <p className="text-lead measure mt-6 text-muted">
                  Medical credentialing is a payer verifying that a provider is qualified to treat
                  its members, and payer enrollment is the setup that lets the provider bill that
                  payer and be paid.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                  <ButtonLink href="#how-we-work" variant="secondary">
                    How we credential a provider
                  </ButtonLink>
                </div>
              </div>
              <CredentialingChecklist />
            </div>
          </section>
        </div>
        <section className="band-teal">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="reveal max-w-3xl">
              <h2 className="text-h2">
                Credentialing or enrollment? A provider needs both to be paid.
              </h2>
              <p className="text-lead measure mt-4 text-muted">
                The two are often said as one, but they are separate steps, and a claim fails if
                either is missing.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="reveal rounded-panel border p-7 md:p-8 border-line bg-paper">
                <h3 className="text-h3">Credentialing</h3>
                <p className="mt-3 text-muted">
                  The payer verifies the provider: licences, education, board certification,
                  malpractice insurance and work history, often from the provider’s CAQH profile.
                </p>
              </div>
              <div className="reveal rounded-panel border p-7 md:p-8 border-brand/25 bg-brand/[0.04]">
                <h3 className="text-h3">Enrollment</h3>
                <p className="mt-3 text-muted">
                  The provider is added to the payer’s plans, under the right practice and tax ID,
                  with an effective date. Only then can claims for that provider be paid in network.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">What happens when credentialing slips?</h2>
          <PointGrid
            items={[
              {
                title: "Claims for a provider who isn’t enrolled",
                body: "A new provider sees patients before their enrollment is effective, and those claims are denied.",
              },
              {
                title: "Applications that stall",
                body: "A missing document or a detail that doesn’t match, and an application waits at the payer with nobody chasing it.",
              },
              {
                title: "A CAQH profile that lapses",
                body: "CAQH (now DataSpring) asks providers to re-attest their profile every 120 days, and a lapsed profile can hold up credentialing with the payers that use it.",
              },
              {
                title: "Re-credentialing missed",
                body: "Payers re-credential providers on a cycle, and missing the request can take a provider out of network.",
              },
              {
                title: "Changes nobody reported",
                body: "A new address, tax ID or group that the payer never heard about, so claims are paid to the wrong place or denied.",
              },
            ]}
          />
        </section>
        <section id="how-we-work" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
              <div>
                <h2 className="reveal text-h2">How the credentialing process works</h2>
                <div className="mt-10">
                  <ProcessSteps
                    steps={[
                      {
                        title: "Gather the documents",
                        body: "Licences, DEA registration, board certification, malpractice insurance, NPI and the practice’s tax details, collected once and kept current.",
                      },
                      {
                        title: "Check every detail matches",
                        body: "Names, addresses, NPIs and tax IDs are checked across every application and the CAQH profile before anything is sent.",
                      },
                      {
                        title: "Choose the payers with you",
                        body: "We agree which payers matter most to your practice and apply to those first.",
                      },
                      {
                        title: "Apply, and keep CAQH current",
                        body: "Applications go to each payer, and the provider’s CAQH profile is updated and re-attested when it is due.",
                      },
                      {
                        title: "Follow up until it is approved",
                        body: "Each application is followed with the payer until the provider is credentialed and enrolled, with an effective date.",
                      },
                      {
                        title: "Track re-credentialing",
                        body: "Expiry dates and re-credentialing cycles are tracked and worked before they come due.",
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
                      Each application’s status, payer by payer
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Effective dates as payers approve them
                    </li>
                    <li className="flex gap-2.5 text-text">
                      <CheckCircleIcon
                        size={20}
                        weight="fill"
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-teal-strong"
                      />
                      Expiry and re-credentialing dates coming up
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
                  <ChipLink href="/specialties/speech-therapy-billing/">
                    Speech therapy (SLP)
                  </ChipLink>
                  <ChipLink href="/specialties/acupuncture-billing/">Acupuncture</ChipLink>
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[1.25rem] font-bold text-ink">Further reading</h2>
                <ul className="mt-4 grid gap-3">
                  <ReadingLink href="/medical-credentialing-services-why-slow-enrollment-is-costing-your-practice-money/">
                    What Credentialing Delays Cost a Practice, and How to Plan Ahead
                  </ReadingLink>
                  <ReadingLink href="/understanding-credentialing-in-medical-billing/">
                    What Is Credentialing in Medical Billing? Steps and Delays
                  </ReadingLink>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">Credentialing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out whether credentialing is holding up your claims." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Medical credentialing services and payer enrollment",
            serviceType: "Credentialing & enrollment",
            description:
              "Medical credentialing is a payer verifying that a provider is qualified to treat its members, and payer enrollment is the setup that lets the provider bill that payer and be paid.",
            url: "https://www.velolinemd.com/services/credentialing-and-enrollment/",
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
