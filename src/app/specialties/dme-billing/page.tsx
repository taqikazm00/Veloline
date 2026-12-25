import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  HourglassHighIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react/dist/ssr";
import { CappedRental } from "@/components/specialties/CappedRental";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { ReadingLink } from "@/components/ui/ReadingLink";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "DME Billing Services | Veloline MD",
  description:
    "Veloline MD bills for DME suppliers: HCPCS Level II codes, the NU, RR and KX modifiers, capped rentals, orders, proof of delivery and DME denials.",
  path: "/specialties/dme-billing/",
});

const questions = [
  {
    q: "What do the NU, RR and UE modifiers mean?",
    a: "They say how a DME item was supplied: NU is new equipment bought by the patient, UE is used equipment bought, and RR is a rental. Medicare requires one of them on claim lines for equipment that can be bought or rented.",
  },
  {
    q: "What is a capped rental?",
    a: "Equipment Medicare pays for as a monthly rental for up to 13 continuous months, after which the patient owns it, such as hospital beds and many wheelchairs. Its claims carry the RR modifier with KH for the first month, KI for the second and third, and KJ for months four to thirteen.",
  },
  {
    q: "What is the KX modifier on a DME claim?",
    a: "It tells the payer that the coverage criteria in the item’s policy are met and documented in the record. Medicare requires it on items whose policies call for it, and denies those claims without it.",
  },
  {
    q: "Does Medicare still use certificates of medical necessity?",
    a: "No. For dates of service from January 1, 2023, Medicare no longer requires CMNs or DME information forms. The information they held, such as an oxygen patient’s test results, still has to be in the medical record, and other payers set their own documentation rules.",
  },
];

export default function DmeBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/dme-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "DME" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">
                  DME billing services for durable medical equipment suppliers
                </h1>
                <p className="text-lead measure mt-6 text-muted">
                  DME billing is claiming the equipment and supplies a supplier delivers, such as
                  CPAP machines, oxygen, wheelchairs and braces, with HCPCS codes, modifiers for
                  purchase or rental, and the order and delivery records payers check.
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
                aria-label="DME: A capped rental, month by month"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">DME</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  A capped rental, month by month
                </p>
                <div className="mt-6">
                  <ol className="relative grid gap-4 border-l-2 border-teal/60 pl-5 sm:sr-only">
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Month 1
                      </span>
                      <span className="block text-[0.875rem] text-muted">KH</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Months 2–3
                      </span>
                      <span className="block text-[0.875rem] text-muted">KI</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        Months 4–13
                      </span>
                      <span className="block text-[0.875rem] text-muted">KJ</span>
                    </li>
                    <li className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-paper bg-brand"
                      />
                      <span className="block font-display text-[1rem] font-bold text-ink">
                        After 13
                      </span>
                      <span className="block text-[0.875rem] text-muted">owned</span>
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
                          Month 1
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">KH</span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "16%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 -translate-x-1/2 text-center top-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          Months 2–3
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">KI</span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "55.00000000000001%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 -translate-x-1/2 text-center bottom-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          Months 4–13
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">KJ</span>
                      </span>
                    </div>
                    <div className="absolute inset-y-0" style={{ left: "100%" }}>
                      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-paper bg-brand shadow-soft" />
                      <span className="absolute w-32 right-0 text-right top-[calc(50%+1rem)]">
                        <span className="block font-display text-[0.9375rem] font-bold leading-tight text-ink">
                          After 13
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-muted">
                          owned
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  RR marks a rental; the patient owns the item after 13 continuous months.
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
                <h2 className="text-h2 mt-3">Follow a capped rental</h2>
                <p className="text-lead measure mt-4 text-muted">
                  Each month of a capped rental carries its own modifier, until the patient owns the
                  item.
                </p>
              </div>
              <CappedRental />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is DME billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "Every item is a HCPCS code",
                body: "Equipment and supplies are billed with HCPCS Level II codes: E codes for most equipment, A codes for supplies, L codes for orthotics and prosthetics. Medicare claims go to the DME contractor for the patient’s region, not the usual Medicare contractor.",
              },
              {
                title: "Purchase or rental, month by month",
                body: "Modifiers say how an item is supplied: NU for new equipment bought, UE for used, RR for rental. Capped rentals add KH, KI or KJ for the rental month, and the patient owns the item after 13 continuous months.",
              },
              {
                title: "Records before the claim",
                body: "Medicare needs a standard written order before the claim is sent, and for some items a face-to-face visit and a written order before delivery. Proof of delivery has to be on file for every item.",
              },
              {
                title: "The forms went, the information didn’t",
                body: "Medicare stopped using certificates of medical necessity (CMNs) and DME information forms (DIFs) for dates of service from January 1, 2023, but what they recorded still has to be in the medical record, and the KX modifier says an item’s coverage criteria are met.",
              },
              {
                title: "Same or similar equipment",
                body: "Medicare denies an item when the patient already has the same or similar equipment within its reasonable useful lifetime, usually five years, and some items need prior authorization.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">What Veloline MD handles for DME suppliers</h2>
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
                      Coverage checked before delivery, including same-or-similar equipment already
                      on file and whether the item needs prior authorization.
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
                      Each item coded with its HCPCS code and the modifiers for purchase or rental,
                      the rental month and the coverage criteria.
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
                      Orders, proof of delivery and documentation checked before each claim, and
                      rental claims sent each month of the rental.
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
                      Same-or-similar, documentation and modifier denials traced to their cause,
                      then corrected or appealed.
                    </span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ar-follow-up/"
                  className="group flex h-full gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
                >
                  <HourglassHighIcon
                    size={26}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <span>
                    <span className="block font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                      A/R follow-up
                    </span>
                    <span className="mt-1.5 block text-muted">
                      Open rental and purchase claims followed up by payer and age.
                    </span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="text-h2">Further reading</h2>
          <ul className="mt-8 grid gap-3">
            <ReadingLink href="/how-to-get-paid-faster-for-durable-medical-equipment/">
              How to Get Paid Faster for DME: Why Claims Stall
            </ReadingLink>
          </ul>
        </section>
        <section className="band-indigo">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className="text-h2">DME billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your DME billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "DME billing services for durable medical equipment suppliers",
            serviceType: "DME billing",
            description:
              "DME billing is claiming the equipment and supplies a supplier delivers, such as CPAP machines, oxygen, wheelchairs and braces, with HCPCS codes, modifiers for purchase or rental, and the order and delivery records payers check.",
            url: "https://www.velolinemd.com/specialties/dme-billing/",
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
