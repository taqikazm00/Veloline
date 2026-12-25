import Link from "next/link";
import { CheckSquareIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { ChecklistForm } from "@/components/forms/ChecklistForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { submitChecklist } from "@/lib/actions";
import { CONTACT } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Home Care Documentation Checklist (Free PDF)",
  description:
    "A free checklist for home care and home health agencies: enrollment, aide files, EVV and visit notes, weekly billing checks and Medicare home health.",
  path: "/home-care-documentation-checklist/",
});

export default function HomeCareDocumentationChecklistPage() {
  return (
    <>
      <div className="band-hero">
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
          <Breadcrumbs
            path="/home-care-documentation-checklist/"
            items={[{ label: "Home", href: "/" }, { label: "Home care documentation checklist" }]}
          />
          <div className="mt-8 grid items-start gap-x-14 gap-y-8 lg:grid-cols-[1fr_1.2fr]">
            <div className="lg:pt-6">
              <p className="label-section">Free PDF · 24 checks</p>
              <h1 className="text-h1 mt-3">Home care documentation and enrollment checklist</h1>
              <p className="text-lead measure mt-6 text-muted">
                One printable checklist for agency owners and administrators: what has to be on file
                and on every visit note for Medicaid and Medicare to pay, with the rule behind each
                item.
              </p>
              <ul className="mt-8 grid gap-3">
                <li className="flex gap-3 text-ink">
                  <CheckSquareIcon
                    size={22}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  Home care and personal care agencies billing Medicaid
                </li>
                <li className="flex gap-3 text-ink">
                  <CheckSquareIcon
                    size={22}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  Medicare-certified home health agencies
                </li>
                <li className="flex gap-3 text-ink">
                  <CheckSquareIcon
                    size={22}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  Assisted living and senior care services with aides
                </li>
              </ul>
              <p
                data-no-patient-info=""
                className="mt-8 flex items-start gap-2 text-[0.875rem] text-muted"
              >
                <ShieldCheckIcon
                  size={18}
                  weight="duotone"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-teal-strong"
                />
                No patient information: the checklist is about your agency’s records, not anyone’s
                care.
              </p>
            </div>
            <div
              id="get-checklist"
              role="region"
              aria-labelledby="get-checklist-heading"
              className="scroll-mt-24 rounded-panel border border-line bg-paper p-6 shadow-[0_18px_40px_-24px_rgb(14_47_43/0.25)] md:p-8"
            >
              <h2
                id="get-checklist-heading"
                className="font-display text-[1.375rem] font-bold leading-tight text-ink"
              >
                Get the checklist
              </h2>
              <p className="mt-2 mb-6 text-[0.9375rem] text-muted">
                Tell us who it’s for, and download it straight away.
              </p>
              <ChecklistForm
                action={submitChecklist}
                phone={CONTACT.phone.label}
                phoneHref={CONTACT.phone.href}
                email={CONTACT.email}
              />
            </div>
          </div>
        </section>
      </div>
      <section
        aria-labelledby="checklist-inside"
        className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28"
      >
        <p className="label-section">What’s inside</p>
        <h2 id="checklist-inside" className="text-h2 mt-3 max-w-3xl">
          5 sections, from enrollment to the weekly billing check
        </h2>
        <p className="text-lead measure mt-5 text-muted">
          Each section ends with the rules it comes from: federal regulations and CMS guidance,
          checked in November 2026.
        </p>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li className="rounded-panel border border-line bg-paper p-6">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-wide text-teal-strong">
              1 · 5 checks
            </p>
            <h3 className="mt-2 font-display text-[1.25rem] font-bold leading-snug text-ink">
              Enrollment and licensing
            </h3>
            <p className="mt-3 text-[0.9375rem] text-muted">
              Payment stops when one of these lapses, however good the charting is.
            </p>
            <p className="mt-4 flex gap-2.5 text-[0.9375rem] text-ink">
              <CheckSquareIcon
                size={20}
                weight="duotone"
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-teal-strong"
              />
              <span>
                Your state agency license is current where your state licenses home care or home
                health agencies, and its renewal date is on someone’s calendar.
              </span>
            </p>
          </li>
          <li className="rounded-panel border border-line bg-paper p-6">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-wide text-teal-strong">
              2 · 5 checks
            </p>
            <h3 className="mt-2 font-display text-[1.25rem] font-bold leading-snug text-ink">
              Each aide’s file
            </h3>
            <p className="mt-3 text-[0.9375rem] text-muted">
              A payer or surveyor asks for these first, one aide at a time.
            </p>
            <p className="mt-4 flex gap-2.5 text-[0.9375rem] text-ink">
              <CheckSquareIcon
                size={20}
                weight="duotone"
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-teal-strong"
              />
              <span>
                Proof the aide met your state’s training requirement. For a Medicare home health
                aide: at least 75 hours of training, including 16 hours of supervised practical
                training, and a passed competency evaluation.
              </span>
            </p>
          </li>
          <li className="rounded-panel border border-line bg-paper p-6">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-wide text-teal-strong">
              3 · 6 checks
            </p>
            <h3 className="mt-2 font-display text-[1.25rem] font-bold leading-snug text-ink">
              Every visit
            </h3>
            <p className="mt-3 text-[0.9375rem] text-muted">
              The visit note and the EVV record are what a payer pays against.
            </p>
            <p className="mt-4 flex gap-2.5 text-[0.9375rem] text-ink">
              <CheckSquareIcon
                size={20}
                weight="duotone"
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-teal-strong"
              />
              <span>
                The electronic visit verification (EVV) record has all six things the 21st Century
                Cures Act requires: the type of service, the person who received it, the date, the
                location, the person who gave it, and when it began and ended.
              </span>
            </p>
          </li>
          <li className="rounded-panel border border-line bg-paper p-6">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-wide text-teal-strong">
              4 · 5 checks
            </p>
            <h3 className="mt-2 font-display text-[1.25rem] font-bold leading-snug text-ink">
              Every week, in the office
            </h3>
            <p className="mt-3 text-[0.9375rem] text-muted">
              Ten minutes before billing saves the denial weeks later.
            </p>
            <p className="mt-4 flex gap-2.5 text-[0.9375rem] text-ink">
              <CheckSquareIcon
                size={20}
                weight="duotone"
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-teal-strong"
              />
              <span>
                Review EVV exceptions (manual edits, missing clock-outs, visits outside the client’s
                location) and write down why each was edited.
              </span>
            </p>
          </li>
          <li className="rounded-panel border border-line bg-paper p-6">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-wide text-teal-strong">
              5 · 3 checks
            </p>
            <h3 className="mt-2 font-display text-[1.25rem] font-bold leading-snug text-ink">
              Medicare home health only
            </h3>
            <p className="mt-1 text-[0.875rem] text-muted">
              For Medicare-certified home health agencies
            </p>
            <p className="mt-3 text-[0.9375rem] text-muted">
              Medicare checks these before it pays, and in every audit.
            </p>
            <p className="mt-4 flex gap-2.5 text-[0.9375rem] text-ink">
              <CheckSquareIcon
                size={20}
                weight="duotone"
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-teal-strong"
              />
              <span>
                The physician or allowed practitioner’s certification is signed, with the
                face-to-face encounter documented, before you bill.
              </span>
            </p>
          </li>
        </ol>
        <p className="mt-10 text-[0.9375rem] text-muted">
          A general checklist, not legal advice. Your state’s rules and your payers’ contracts add
          their own requirements, so check them too.{" "}
          <a
            href="#get-checklist"
            className="font-semibold text-brand underline underline-offset-2 hover:text-link-hover"
          >
            Get the full checklist
          </a>
          .
        </p>
      </section>
      <section aria-labelledby="checklist-veloline" className="band-indigo">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-24">
          <h2 id="checklist-veloline" className="text-h2 max-w-3xl">
            When the paperwork is right and the claims still come back
          </h2>
          <p className="text-lead measure mt-5 text-muted">
            Veloline MD enrolls home health and home care agencies with Medicaid and other payers,
            and handles their billing. See{" "}
            <Link
              href="/specialties/home-health-billing/"
              className="font-semibold text-brand underline underline-offset-2 hover:text-link-hover"
            >
              home health billing
            </Link>
            , or start with a{" "}
            <Link
              href="/free-billing-audit/"
              className="font-semibold text-brand underline underline-offset-2 hover:text-link-hover"
            >
              free consultation
            </Link>
            .
          </p>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Home Care Documentation Checklist (Free PDF)",
          description:
            "A free checklist for home care and home health agencies: enrollment, aide files, EVV and visit notes, weekly billing checks and Medicare home health.",
          url: "https://www.velolinemd.com/home-care-documentation-checklist/",
          isAccessibleForFree: true,
          publisher: {
            "@type": "Organization",
            name: "Veloline MD",
            url: "https://www.velolinemd.com",
          },
        }}
      />
    </>
  );
}
