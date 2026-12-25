import Image from "next/image";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { AuditPrep } from "@/components/audit/AuditPrep";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { submitConsultation } from "@/lib/actions";
import { CONTACT } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Free Medical Billing Audit for Your Practice",
  description:
    "A free medical billing audit: we review your denials, A/R, coding and payments from summary reports, with no patient information, and show where revenue slips.",
  path: "/free-billing-audit/",
});

export default function FreeBillingAuditPage() {
  return (
    <>
      <div className="band-hero">
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
          <Breadcrumbs
            path="/free-billing-audit/"
            items={[{ label: "Home", href: "/" }, { label: "Free billing audit" }]}
          />
          <div className="mt-8 grid items-start gap-x-14 gap-y-8 lg:grid-cols-[1fr_1.35fr] lg:grid-rows-[auto_1fr]">
            <div className="lg:pt-6">
              <p className="label-section">Free · no commitment</p>
              <h1 className="text-h1 mt-3">Free medical billing audit</h1>
              <p className="text-lead measure mt-6 text-muted">
                Find out where your revenue is slipping. We look at your practice’s summary reports,
                with no patient information, and walk you through what we find.
              </p>
            </div>
            <div
              id="request"
              role="region"
              aria-labelledby="request-heading"
              className="scroll-mt-24 rounded-panel border border-line bg-paper p-6 shadow-[0_18px_40px_-24px_rgb(14_47_43/0.25)] md:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1"
            >
              <h2
                id="request-heading"
                className="font-display text-[1.375rem] font-bold leading-tight text-ink"
              >
                Request your free consultation
              </h2>
              <p className="mt-2 mb-6 text-[0.9375rem] text-muted">
                A few details about your practice, so the first conversation is about your numbers,
                not ours.
              </p>
              <ConsultationForm
                action={submitConsultation}
                phone={CONTACT.phone.label}
                phoneHref={CONTACT.phone.href}
                email={CONTACT.email}
              />
            </div>
            <div className="lg:col-start-1 lg:row-start-2">
              <p className="text-[0.9375rem] text-muted">
                Rather talk now? Call{" "}
                <a
                  href="tel:+18042941966"
                  className="font-semibold text-ink underline underline-offset-2 hover:text-link-hover"
                >
                  (804) 294-1966
                </a>{" "}
                or email{" "}
                <a
                  href="mailto:info@velolinemd.com"
                  className="font-semibold text-ink underline underline-offset-2 hover:text-link-hover"
                >
                  info@velolinemd.com
                </a>
                .
              </p>
              <p
                data-no-patient-info=""
                className="mt-4 flex items-start gap-2 text-[0.875rem] text-muted"
              >
                <ShieldCheckIcon
                  size={18}
                  weight="duotone"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-teal-strong"
                />
                No patient information, please: not by phone, email or here.
              </p>
            </div>
          </div>
        </section>
      </div>
      <section aria-labelledby="audit-prep" className="bg-surface">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 grid items-start gap-10 py-20 md:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div className="max-w-3xl">
            <p className="label-section">Get ready</p>
            <h2 id="audit-prep" className="text-h2 mt-3">
              Know which reports to pull
            </h2>
            <p className="text-lead measure mt-4 text-muted">
              Pick what worries you and get the list of summary reports the audit starts from. None
              of them holds a patient’s name.
            </p>
          </div>
          <AuditPrep />
        </div>
      </section>
      <section
        aria-labelledby="audit-looks-at"
        className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <div>
            <div className="max-w-3xl">
              <p className="label-section">What you get</p>
              <h2 id="audit-looks-at" className="text-h2 mt-3">
                What the audit looks at
              </h2>
              <p className="text-lead measure mt-4 text-muted">
                The parts of your revenue cycle that most often leak, from the reports you already
                have.
              </p>
            </div>
          </div>
          <Image
            src="/images/medical-billing/free-medical-billing-audit.webp"
            alt="A magnifying glass over billing reports, flagging one line, beside a checklist: a billing audit from summary reports."
            width={1600}
            height={1195}
            sizes="(min-width: 1024px) 28rem, 100vw"
            className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60"
          />
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <li>
            <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
              <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                Denials
              </h3>
              <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                Which payers deny what, and for which reasons, so the causes can be fixed rather
                than re-worked.
              </div>
            </div>
          </li>
          <li>
            <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
              <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">A/R</h3>
              <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                What is unpaid, by age and by payer, and what is close to its filing limit.
              </div>
            </div>
          </li>
          <li>
            <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
              <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                Coding
              </h3>
              <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                Patterns in the codes and modifiers you bill that payers question or pay less for.
              </div>
            </div>
          </li>
          <li>
            <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
              <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                Payments
              </h3>
              <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                Whether what payers pay matches what they should, and where underpayments go
                unnoticed.
              </div>
            </div>
          </li>
          <li>
            <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
              <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                Front end
              </h3>
              <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                Eligibility and registration errors that turn into denials weeks later.
              </div>
            </div>
          </li>
        </ul>
      </section>
      <section aria-labelledby="audit-need" className="band-indigo">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="max-w-3xl">
              <p className="label-section">What we need</p>
              <h2 id="audit-need" className="text-h2 mt-3">
                What we need from you
              </h2>
            </div>
            <ul className="mt-8 grid gap-3">
              <li className="flex gap-3 text-ink">
                <span
                  aria-hidden="true"
                  className="mt-2 size-2 shrink-0 rounded-full bg-teal-strong"
                />
                Summary reports from your practice system: no patient names, dates of birth or
                member IDs.
              </li>
              <li className="flex gap-3 text-ink">
                <span
                  aria-hidden="true"
                  className="mt-2 size-2 shrink-0 rounded-full bg-teal-strong"
                />
                Your payer mix: which payers you bill, roughly how much each.
              </li>
              <li className="flex gap-3 text-ink">
                <span
                  aria-hidden="true"
                  className="mt-2 size-2 shrink-0 rounded-full bg-teal-strong"
                />
                What worries you most, in your own words.
              </li>
            </ul>
          </div>
          <div>
            <div className="max-w-3xl">
              <p className="label-section">What happens next</p>
              <h2 id="audit-next" className="text-h2 mt-3">
                What happens next
              </h2>
            </div>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              <li>
                <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                  <span
                    aria-hidden="true"
                    className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-line"
                  >
                    01
                  </span>
                  <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink mt-3">
                    Book
                  </h3>
                  <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                    Send the request form, or call or email us, to book your free consultation and
                    audit.
                  </div>
                </div>
              </li>
              <li>
                <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                  <span
                    aria-hidden="true"
                    className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-line"
                  >
                    02
                  </span>
                  <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink mt-3">
                    Send your reports
                  </h3>
                  <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                    We tell you which summary reports to pull. The checklist above is a start.
                  </div>
                </div>
              </li>
              <li>
                <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                  <span
                    aria-hidden="true"
                    className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-line"
                  >
                    03
                  </span>
                  <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink mt-3">
                    We review them
                  </h3>
                  <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                    Our team works through your reports stage by stage.
                  </div>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Free medical billing audit",
          serviceType: "Medical billing audit",
          description:
            "A free medical billing audit: we review your denials, A/R, coding and payments from summary reports, with no patient information, and show where revenue slips.",
          url: "https://www.velolinemd.com/free-billing-audit/",
          provider: {
            "@type": "Organization",
            name: "Veloline MD",
            url: "https://www.velolinemd.com",
          },
          areaServed: { "@type": "Country", name: "United States" },
          offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
        }}
      />
    </>
  );
}
