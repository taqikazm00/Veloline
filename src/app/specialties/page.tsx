import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Specialty Medical Billing Services | Veloline MD",
  description:
    "Medical billing by specialty, from laboratory and DME to behavioral health and surgery: the codes, modifiers and payer rules each one is billed under.",
  path: "/specialties/",
});

export default function SpecialtiesPage() {
  return (
    <>
      <article>
        <div className="band-hero">
          <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
            <Breadcrumbs
              path="/specialties/"
              items={[{ label: "Home", href: "/" }, { label: "Specialties" }]}
            />
            <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12 mt-8">
              <div>
                <div className="max-w-3xl">
                  <p className="label-section">Specialties</p>
                  <h1 className="text-h1 mt-3">Specialty medical billing services</h1>
                  <p className="text-lead measure mt-6 text-muted">
                    Specialty medical billing is billing built around one kind of practice: the
                    codes it uses most, the modifiers and payer rules that apply to it, and the
                    reasons its claims come back.
                  </p>
                  <p className="measure mt-4 text-muted">
                    Veloline MD, a medical billing company with a dedicated billing team, bills for
                    each of the specialties below. Each page says what makes that specialty’s
                    billing hard and what Veloline MD handles for it.
                  </p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                    <ButtonLink href="#specialties" variant="secondary">
                      Find your specialty
                    </ButtonLink>
                  </div>
                </div>
              </div>
              <Image
                src="/images/medical-billing/medical-billing-by-specialty.webp"
                alt="A row of specialty rooms: physical therapy, dental, laboratory, behavioral health, DME and wound care."
                width={1600}
                height={1195}
                sizes="(min-width: 1024px) 34rem, 100vw"
                className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60"
                preload
              />
            </div>
          </section>
        </div>
        <section id="specialties" className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <div className="reveal max-w-3xl">
            <h2 className="text-h2">Which specialties does Veloline MD bill for?</h2>
            <p className="text-lead measure mt-4 text-muted">
              Each specialty with what makes its billing hard, in a line. Open one for its codes,
              its payer rules and its questions.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <li>
              <Link
                href="/specialties/acupuncture-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Acupuncture billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  Needling codes counted in 15-minute increments, Medicare coverage for chronic low
                  back pain only, and plans that each cover it differently.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/behavioral-health-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Behavioral health billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  Psychotherapy billed by its minutes, add-ons for therapy in medication visits,
                  telehealth rules, and benefits often run by a separate company.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/chiropractic-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Chiropractic billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  Adjustments coded by spinal region, Medicare paying only for active treatment of a
                  subluxation, and the AT modifier on every covered visit.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/dental-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Dental billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  CDT codes that change every January, frequency limits and annual maximums, and
                  some procedures that belong on a medical claim.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/dme-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  DME billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  A HCPCS code and modifiers for every item, rental months to track, and orders and
                  proof of delivery on file before a claim goes out.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/emergency-medicine-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Emergency medicine billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  Each transport billed by level of care, loaded miles, and where it began and
                  ended, with a trip report that has to show the ambulance was needed.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/family-medicine-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Family medicine billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  Patients of every age on one schedule, preventive and problem visits on the same
                  day, and vaccines billed in two parts.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/home-health-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Home health billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  30-day payment periods grouped from OASIS data, a notice of admission due within
                  five days, and a signed plan of care before the final claim.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/internal-medicine-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Internal medicine billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  Visit levels set by decision making or time, care management codes with monthly
                  rules, and many chronic conditions on every claim.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/laboratory-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Laboratory billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  Hundreds of test codes, coverage that depends on the diagnosis, and a CLIA number
                  and ordering provider on every claim.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/physical-therapy-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Physical therapy billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  Timed codes counted into units by the 8-minute rule, plans of care to keep signed,
                  and therapy thresholds that need the KX modifier.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/speech-therapy-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Speech therapy (SLP) billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  Treatment codes moving from per-session to timed in 2027, evaluations that can’t
                  be combined, the GN modifier and a threshold shared with PT.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/surgery-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Surgery billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  Global periods that bundle follow-up care, a modifier for every visit and
                  procedure inside them, and multiple procedures paid at reduced rates.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/specialties/wound-care-billing/"
                className="group flex h-full flex-col rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand"
              >
                <h3 className="font-display text-[1.125rem] font-bold text-ink group-hover:text-link-hover">
                  Wound care billing
                </h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-snug text-muted">
                  Debridement coded by tissue depth and area, skin substitutes billed by size and
                  site, and measurements needed at every visit.
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover"
                >
                  What it involves
                  <ArrowRightIcon size={16} weight="bold" />
                </span>
              </Link>
            </li>
          </ul>
        </section>
        <CtaBand title="Find out where your specialty’s billing stands." />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Specialty medical billing services",
            description:
              "Medical billing by specialty, from laboratory and DME to behavioral health and surgery: the codes, modifiers and payer rules each one is billed under.",
            url: "https://www.velolinemd.com/specialties/",
            isPartOf: {
              "@type": "WebSite",
              name: "Veloline MD",
              url: "https://www.velolinemd.com",
            },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Acupuncture billing",
                  url: "https://www.velolinemd.com/specialties/acupuncture-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Behavioral health billing",
                  url: "https://www.velolinemd.com/specialties/behavioral-health-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Chiropractic billing",
                  url: "https://www.velolinemd.com/specialties/chiropractic-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "Dental billing",
                  url: "https://www.velolinemd.com/specialties/dental-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 5,
                  name: "DME billing",
                  url: "https://www.velolinemd.com/specialties/dme-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 6,
                  name: "Emergency medicine billing",
                  url: "https://www.velolinemd.com/specialties/emergency-medicine-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 7,
                  name: "Family medicine billing",
                  url: "https://www.velolinemd.com/specialties/family-medicine-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 8,
                  name: "Home health billing",
                  url: "https://www.velolinemd.com/specialties/home-health-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 9,
                  name: "Internal medicine billing",
                  url: "https://www.velolinemd.com/specialties/internal-medicine-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 10,
                  name: "Laboratory billing",
                  url: "https://www.velolinemd.com/specialties/laboratory-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 11,
                  name: "Physical therapy billing",
                  url: "https://www.velolinemd.com/specialties/physical-therapy-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 12,
                  name: "Speech therapy (SLP) billing",
                  url: "https://www.velolinemd.com/specialties/speech-therapy-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 13,
                  name: "Surgery billing",
                  url: "https://www.velolinemd.com/specialties/surgery-billing/",
                },
                {
                  "@type": "ListItem",
                  position: 14,
                  name: "Wound care billing",
                  url: "https://www.velolinemd.com/specialties/wound-care-billing/",
                },
              ],
            },
          }}
        />
      </article>
    </>
  );
}
