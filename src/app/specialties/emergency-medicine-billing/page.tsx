import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
  ReceiptIcon,
} from "@phosphor-icons/react/dist/ssr";
import { AmbulanceTrip } from "@/components/specialties/AmbulanceTrip";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Emergency Medicine Billing Services (EMS) | Veloline MD",
  description:
    "Emergency medicine billing for EMS and ambulance providers: each ground transport coded by level of care, loaded mileage, modifiers and trip documentation.",
  path: "/specialties/emergency-medicine-billing/",
});

const questions = [
  {
    q: "What is the difference between BLS and ALS ambulance billing?",
    a: "Basic life support transports are billed with A0428 for non-emergency trips and A0429 for emergencies. Advanced life support needs an ALS assessment or at least one ALS intervention, and is billed with A0426 (non-emergency) or A0427 (emergency) at level 1, or A0433 at level 2. The level billed must match the care documented.",
  },
  {
    q: "What are ambulance origin and destination modifiers?",
    a: "Two letters on each ambulance claim line: the first says where the trip started and the second where it ended. R is a residence, H a hospital, S the scene of an accident or acute event, N a skilled nursing facility and P a physician’s office, so a trip from home to the hospital is RH.",
  },
  {
    q: "How is ambulance mileage billed?",
    a: "Separately from the level of service, per loaded mile: only the miles with the patient on board count. Medicare pays mileage to the nearest appropriate facility and wants it to a tenth of a mile on trips under 100 miles. Ground mileage is billed with A0425.",
  },
];

export default function EmergencyMedicineBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/emergency-medicine-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Emergency medicine" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">
                  Emergency medicine billing services for EMS and ambulance providers
                </h1>
                <p className="text-lead measure mt-6 text-muted">
                  Emergency medicine billing for EMS and ambulance providers is coding and claiming
                  each transport: the level of care given on the way, the miles the patient was
                  carried, and where they were picked up and taken.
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
                data-figure="ladder"
                aria-label="Emergency medicine: One level per transport"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Emergency medicine</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  One level per transport
                </p>
                <div className="mt-6">
                  <ol className="grid gap-2">
                    <li className="grid grid-cols-[minmax(0,1fr)_7.5rem] items-center gap-3">
                      <span className="relative h-11 overflow-hidden rounded-control bg-surface">
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 rounded-control"
                          style={{
                            width: "55%",
                            background: "color-mix(in srgb, var(--teal) 18%, var(--surface))",
                          }}
                        />
                        <span className="relative flex h-full items-center px-3.5 text-[0.9375rem] font-semibold text-ink">
                          BLS
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          A0429
                        </span>
                        <span className="block text-[0.75rem] text-muted">A0428 non-emergency</span>
                      </span>
                    </li>
                    <li className="grid grid-cols-[minmax(0,1fr)_7.5rem] items-center gap-3">
                      <span className="relative h-11 overflow-hidden rounded-control bg-surface">
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 rounded-control"
                          style={{
                            width: "70%",
                            background:
                              "color-mix(in srgb, var(--teal) 34.66666666666667%, var(--surface))",
                          }}
                        />
                        <span className="relative flex h-full items-center px-3.5 text-[0.9375rem] font-semibold text-ink">
                          ALS level 1
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          A0427
                        </span>
                        <span className="block text-[0.75rem] text-muted">A0426 non-emergency</span>
                      </span>
                    </li>
                    <li className="grid grid-cols-[minmax(0,1fr)_7.5rem] items-center gap-3">
                      <span className="relative h-11 overflow-hidden rounded-control bg-surface">
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 rounded-control"
                          style={{
                            width: "85%",
                            background:
                              "color-mix(in srgb, var(--teal) 51.333333333333336%, var(--surface))",
                          }}
                        />
                        <span className="relative flex h-full items-center px-3.5 text-[0.9375rem] font-semibold text-ink">
                          ALS level 2
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          A0433
                        </span>
                      </span>
                    </li>
                    <li className="grid grid-cols-[minmax(0,1fr)_7.5rem] items-center gap-3">
                      <span className="relative h-11 overflow-hidden rounded-control bg-surface">
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 rounded-control"
                          style={{
                            width: "100%",
                            background: "color-mix(in srgb, var(--teal) 68%, var(--surface))",
                          }}
                        />
                        <span className="relative flex h-full items-center px-3.5 text-[0.9375rem] font-semibold text-ink">
                          Specialty care
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          A0434
                        </span>
                      </span>
                    </li>
                  </ol>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Set by the care the patient needed and was given, not the vehicle sent.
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
                <h2 className="text-h2 mt-3">Build a transport’s claim line</h2>
                <p className="text-lead measure mt-4 text-muted">
                  The level of care, where the trip began and ended, and the loaded miles, as the
                  claim carries them.
                </p>
              </div>
              <AmbulanceTrip />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is EMS billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "The level billed has to match the care",
                body: "Each transport is billed at one HCPCS level: BLS (A0428, A0429), ALS1 (A0426, A0427), ALS2 (A0433) or specialty care transport (A0434). The level is set by the care the patient needed and was given, not by the vehicle that was sent.",
              },
              {
                title: "Medical necessity is read from the trip report",
                body: "Medicare pays for an ambulance only when any other way of travelling would have endangered the patient, and the patient care report’s narrative is what shows it. A thin narrative turns a necessary transport into a denial.",
              },
              {
                title: "Origin, destination and mileage on every claim",
                body: "Each claim carries a two-letter modifier for where the trip began and ended (RH: residence to hospital; SH: scene to hospital), the ZIP code of the pickup, and the loaded miles, which Medicare wants to a tenth of a mile on trips under 100 miles.",
              },
              {
                title: "Non-emergency trips need paperwork first",
                body: "Many non-emergency transports need a physician certification statement, and Medicare requires prior authorization for repetitive scheduled trips, such as regular trips to dialysis. Without them the trip isn’t paid, however well it was run.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for EMS and ambulance providers
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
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
                      Trip sheets reviewed for what a claim needs, such as the pickup ZIP code,
                      signatures and the narrative, before charges are entered and claims are sent.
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
                      Each trip coded from the patient care report: the level of service, the
                      mileage, and the origin and destination modifiers.
                    </span>
                  </span>
                </Link>
              </li>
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
                      Coverage found and checked after the call, since a patient’s insurance often
                      isn’t known at pickup.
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
                      Medical-necessity and level-of-service denials worked from the narrative, then
                      corrected or appealed with the documents the payer needs.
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
                      Payments from Medicare, Medicaid and private payers posted against each trip,
                      with underpayments flagged.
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
              <h2 className="text-h2">EMS and ambulance billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your emergency medicine billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Emergency medicine billing services for EMS and ambulance providers",
            serviceType: "Emergency medicine billing",
            description:
              "Emergency medicine billing for EMS and ambulance providers is coding and claiming each transport: the level of care given on the way, the miles the patient was carried, and where they were picked up and taken.",
            url: "https://www.velolinemd.com/specialties/emergency-medicine-billing/",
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
