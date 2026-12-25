import Link from "next/link";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
  ReceiptIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Debridement } from "@/components/specialties/Debridement";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { PointGrid } from "@/components/ui/PointGrid";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Wound Care Billing Services | Veloline MD",
  description:
    "Veloline MD bills for wound care: debridement by depth and area, skin substitute products and their application, hyperbaric oxygen therapy and denials.",
  path: "/specialties/wound-care-billing/",
});

const questions = [
  {
    q: "How is wound debridement coded?",
    a: "By the deepest level of tissue removed and the total area. 11042 is subcutaneous tissue, 11043 muscle or fascia and 11044 bone, each for the first 20 sq cm, with add-on codes for each further 20 sq cm. Selective removal of dead tissue from the wound surface uses 97597 and 97598.",
  },
  {
    q: "How are skin substitutes billed?",
    a: "In two parts: the product, with its own HCPCS Q code billed by the square centimeter used, and the application, with a CPT code from 15271 to 15278 chosen by the wound’s size and body area. Coverage depends on the payer’s policy for the type of wound.",
  },
  {
    q: "Is hyperbaric oxygen therapy covered for wounds?",
    a: "Medicare covers it for listed conditions only. A diabetic wound of the lower leg or foot must be Wagner grade III or higher and must not have healed after an adequate course of standard wound care, of at least 30 days. A hospital outpatient department bills it with G0277 per 30 minutes, and the physician’s attendance with 99183.",
  },
];

export default function WoundCareBillingPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/wound-care-billing/"
              items={[
                { label: "Home", href: "/" },
                { label: "Specialties", href: "/specialties/" },
                { label: "Wound care" },
              ]}
            />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
              <div>
                <p className="label-section">Specialty billing</p>
                <h1 className="text-h1 mt-3">Wound care billing services</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Wound care billing is coding each visit’s debridement, grafts and other treatment
                  by the depth and size of each wound, and claiming it with the measurements and
                  notes payers check at every visit.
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
                aria-label="Wound care: The deepest tissue sets the code"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-[0.12]"
                  style={{ background: "radial-gradient(circle, var(--teal), transparent 70%)" }}
                />
                <p className="label-section">Wound care</p>
                <p className="mt-1.5 font-display text-[1.375rem] font-bold leading-snug text-ink">
                  The deepest tissue sets the code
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
                          Wound surface
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          97597
                        </span>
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
                          Subcutaneous
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          11042
                        </span>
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
                          Muscle or fascia
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          11043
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
                          Bone
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-display text-[1.125rem] font-bold tabular-nums text-ink">
                          11044
                        </span>
                      </span>
                    </li>
                  </ol>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 text-[0.875rem] leading-normal text-muted">
                  Each code covers the first 20 sq cm; add-ons for each further 20.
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
                <h2 className="text-h2 mt-3">Find the debridement codes</h2>
                <p className="text-lead measure mt-4 text-muted">
                  Debridement is coded by the deepest tissue removed and by area, in steps of 20 sq
                  cm.
                </p>
              </div>
              <Debridement />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <h2 className="reveal text-h2 max-w-2xl">Why is wound care billing hard?</h2>
          <PointGrid
            items={[
              {
                title: "Depth and area set the code",
                body: "Debridement is coded by the deepest tissue removed, subcutaneous tissue (11042), muscle or fascia (11043) or bone (11044), and by area in steps of 20 sq cm. Selective debridement of the wound surface is coded separately (97597, 97598).",
              },
              {
                title: "Several wounds on one claim",
                body: "The areas of wounds debrided to the same depth are added together, and wounds at different depths are coded separately, so each wound’s measurements must be in the note.",
              },
              {
                title: "Skin substitutes have two codes",
                body: "A skin substitute is billed as the product, a Q code by the square centimeter, plus its application (15271–15278) by size and body area, under coverage rules payers change often.",
              },
              {
                title: "Hyperbaric oxygen has strict criteria",
                body: "Hyperbaric oxygen therapy is covered only for listed conditions, such as a diabetic foot wound that hasn’t healed after 30 days of standard care, and is billed per 30 minutes (G0277) with the physician’s attendance (99183).",
              },
              {
                title: "The setting changes the claim",
                body: "Wound care is given in physician offices, hospital outpatient clinics, nursing facilities and homes, and the place of service changes how a visit is billed and paid.",
              },
            ]}
          />
        </section>
        <section id="what-we-handle" className="band-navy">
          <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
            <h2 className="reveal text-h2 max-w-2xl">
              What Veloline MD handles for wound care providers
            </h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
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
                      Each wound coded from its documented depth and measurements, with skin
                      substitute products and their application coded together.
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
                      Coverage checked before advanced treatment, such as skin substitutes or
                      hyperbaric oxygen, with any authorization the plan requires flagged.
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
                      Claims checked for measurements, wound counts and the place of service before
                      they are sent.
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
                      Medical-necessity and documentation denials traced to the note, then corrected
                      or appealed.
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
                      Payments posted line by line, with underpaid product and procedure lines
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
              <h2 className="text-h2">Wound care billing questions</h2>
              <FaqList items={questions} />
              <JsonLd data={faqSchema(questions)} />
            </div>
          </div>
        </section>
        <CtaBand title="Find out where your wound care billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Wound care billing services",
            serviceType: "Wound care billing",
            description:
              "Wound care billing is coding each visit’s debridement, grafts and other treatment by the depth and size of each wound, and claiming it with the measurements and notes payers check at every visit.",
            url: "https://www.velolinemd.com/specialties/wound-care-billing/",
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
