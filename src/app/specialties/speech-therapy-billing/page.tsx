import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
  ReceiptIcon,
} from "@phosphor-icons/react/dist/ssr";
import { SpeechCodes } from "@/components/specialties/SpeechCodes";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Speech Therapy Billing Services for SLPs | Veloline MD",
  description:
    "Veloline MD bills for speech-language pathology: evaluation and treatment codes, the 2027 move from 92507 to timed codes, GN and KX modifiers and denials.",
  path: "/specialties/speech-therapy-billing/",
});

const questions = [
  {
    q: "What is replacing CPT 92507?",
    a: "From January 1, 2027, ten timed codes replace 92507 for individual treatment, one pair per clinical area: fluency (92654, 92655), speech sound production (92656, 92657), language (92658, 92659), speech sound and language combined (92660, 92661), and voice, upper airway and resonance (92662, 92663). Each pair is a base code for the first 30 minutes and an add-on for each further 15. 92507 stays in use through December 31, 2026.",
  },
  {
    q: "Does the 8-minute rule apply to speech therapy?",
    a: "Only to timed codes. Through 2026, 92507, 92526 and the evaluations are untimed and billed once per session, while timed codes such as cognitive function intervention (97129 for the first 15 minutes, 97130 for each further 15) follow Medicare’s rules for time. From 2027 the codes that replace 92507 are timed too, so the minutes documented for each clinical area decide what is billed.",
  },
  {
    q: "What CPT codes are used for speech therapy evaluations?",
    a: "92521 for fluency, 92522 for speech sound production, 92523 for speech sound production with language, 92524 for voice and resonance, and 92610 for swallowing. 92523 includes what 92522 covers, so the two aren’t billed together.",
  },
  {
    q: "What is the GN modifier?",
    a: "GN marks a service given under a speech-language pathology plan of care. Medicare requires it on every SLP service, and many other payers ask for it too.",
  },
];

export default function SpeechTherapyBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/speech-therapy-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Speech therapy (SLP)" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">
                  Speech therapy billing services for speech-language pathologists
                </h1>
                <p className="text-lead measure mt-6 text-muted">
                  Speech therapy billing is coding and claiming a speech-language pathologist’s
                  evaluations and treatment sessions under the plan of care and the modifiers payers
                  require, as treatment codes move from per-session to timed in 2027.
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
                data-figure="timeline"
                aria-label="Speech therapy (SLP): The main treatment code changes"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Speech therapy (SLP)</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  The main treatment code changes
                </p>
                <div className="mt-6">
                  <ol className="relative grid gap-4 border-l-2 border-teal/60 pl-5 sm:sr-only">
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Through Dec 31, 2026
                      </span>
                      <span className="block text-[0.875rem] text-muted">
                        92507, once per session
                      </span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Jan 1, 2027
                      </span>
                      <span className="block text-[0.875rem] text-muted">the switch</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        From 2027
                      </span>
                      <span className="block text-[0.875rem] text-muted">92654–92663, timed</span>
                    </li>
                  </ol>
                  <div aria-hidden="true" className="relative hidden h-40 sm:block">
                    <div
                      className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full"
                      style={{ background: "linear-gradient(90deg, var(--teal), var(--ring-end))" }}
                    />
                    <div className="absolute inset-y-0" style={{ left: "0%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 left-0 bottom-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          Through Dec 31, 2026
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          92507, once per session
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "50%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 -translate-x-1/2 text-center top-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          Jan 1, 2027
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          the switch
                        </span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "100%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 right-0 text-right bottom-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          From 2027
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          92654–92663, timed
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Each payer decides when it adopts the new codes.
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
                <h2 className="text-h2 mt-3">Find the treatment code, before and after 2027</h2>
                <p className="text-lead measure mt-4 text-muted">
                  Individual treatment moves from 92507 to ten timed codes by clinical area on
                  January 1, 2027.
                </p>
              </div>
              <SpeechCodes />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is SLP billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "The main treatment code changes in 2027",
                body: "Individual speech and language treatment is billed with 92507, once per session, through December 31, 2026. From January 1, 2027 it is replaced by ten timed codes by clinical area (92654–92663), and each payer decides when it adopts them.",
              },
              {
                title: "Untimed and timed codes side by side",
                body: "Swallowing treatment (92526) and the evaluations are billed once per session, while cognitive treatment (97129, 97130) is timed, so one practice counts units more than one way.",
              },
              {
                title: "Evaluations can’t all be combined",
                body: "Each evaluation code has a set scope: 92523 includes the speech sound evaluation in 92522, so the two aren’t billed together, while fluency (92521), voice (92524) and swallowing (92610) are separate codes.",
              },
              {
                title: "The plan of care has deadlines",
                body: "As in physical therapy, Medicare wants the plan of care signed by the physician or NPP within 30 days of the first treatment, recertified at least every 90 days, and a progress report at least every 10 treatment days.",
              },
              {
                title: "A threshold shared with PT",
                body: "SLP services carry the GN modifier, and speech therapy shares Medicare’s yearly therapy threshold with physical therapy, so a patient may need the KX modifier sooner if they also had PT that year.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for speech therapy practices
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              <li>
                <Link
                  href="/services/eligibility-verification/"
                  className="group flex h-full gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                >
                  <IdentificationCardIcon
                    size={26}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <span>
                    <span className="block font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                      Eligibility verification
                    </span>
                    <span className="mt-1.5 block text-muted">
                      Therapy benefits checked before the evaluation: visits allowed, visits already
                      used, and whether the plan requires an authorization.
                    </span>
                  </span>
                </Link>
              </li>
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
                      Evaluations and sessions coded from the note, untimed codes once per session
                      and timed codes by their minutes, including the codes that replace 92507 from
                      January 2027, with the GN and KX modifiers.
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
                      Claims checked for a signed plan of care and for codes that can’t be billed
                      together before they are sent.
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
                      Denials for units, a missing plan of care or visit limits traced to their
                      cause, then corrected or appealed.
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
                      Payments posted session by session, with underpayments and patient balances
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
              <h2 className="text-h2">Speech therapy billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your speech therapy (SLP) billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Speech therapy billing services for speech-language pathologists",
            serviceType: "Speech therapy (SLP) billing",
            description:
              "Speech therapy billing is coding and claiming a speech-language pathologist’s evaluations and treatment sessions under the plan of care and the modifiers payers require, as treatment codes move from per-session to timed in 2027.",
            url: "https://www.velolinemd.com/specialties/speech-therapy-billing/",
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
