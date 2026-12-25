import Image from "next/image";
import {
  ArrowSquareOutIcon,
  EnvelopeSimpleIcon,
  MapPinIcon,
  PhoneIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ContactRouter } from "@/components/contact/ContactRouter";
import { ContactForm } from "@/components/forms/ContactForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { submitContact } from "@/lib/actions";
import { CONTACT, SOCIAL } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Veloline MD | Medical Billing Company",
  description:
    "Contact Veloline MD, a medical billing company for US practices: phone, email, address, and how to book a free consultation.",
  path: "/contact/",
  ogTitle: "Contact Veloline MD | Veloline MD",
});

const details = {
  phone: CONTACT.phone,
  email: CONTACT.email,
  clientLoginUrl: CONTACT.clientLoginUrl,
};

export default function ContactPage() {
  return (
    <>
      <div className="band-hero">
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-20 pt-8 md:pb-28 lg:pt-10">
          <Breadcrumbs
            path="/contact/"
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />
          <div className="mt-8 grid items-start gap-x-14 gap-y-8 lg:grid-cols-[1fr_1.35fr] lg:grid-rows-[auto_1fr]">
            <div className="lg:pt-6">
              <p className="label-section">Contact</p>
              <h1 className="text-h1 mt-3">Contact Veloline MD</h1>
              <p className="text-lead measure mt-6 text-muted">
                Write to us about your practice, or anything else, and we’ll reply by email or
                phone.
              </p>
              <p className="mt-6 text-[0.9375rem] text-muted">
                Rather talk? Call{" "}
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
            </div>
            <div
              id="message"
              role="region"
              aria-labelledby="message-heading"
              className="scroll-mt-24 rounded-panel border border-line bg-paper p-6 shadow-[0_18px_40px_-24px_rgb(14_47_43/0.25)] md:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1"
            >
              <h2
                id="message-heading"
                className="font-display text-[1.375rem] font-bold leading-tight text-ink"
              >
                Send us a message
              </h2>
              <p className="mt-2 mb-6 text-[0.9375rem] text-muted">
                Tell us about your practice and what you need.
              </p>
              <ContactForm
                action={submitContact}
                phone={CONTACT.phone.label}
                phoneHref={CONTACT.phone.href}
                email={CONTACT.email}
              />
            </div>
            <aside
              aria-label="Company details"
              className="rounded-panel border border-line bg-surface p-6 md:p-7 lg:col-start-1 lg:row-start-2"
            >
              <p className="font-display text-[1.125rem] font-bold text-ink">Veloline MD</p>
              <dl className="mt-5 grid gap-5 text-[0.9375rem]">
                <div className="flex gap-3">
                  <PhoneIcon
                    size={20}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <div>
                    <dt className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-muted">
                      Phone
                    </dt>
                    <dd className="mt-0.5 text-ink">
                      <a href="tel:+18042941966" className="font-semibold hover:text-link-hover">
                        (804) 294-1966
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <EnvelopeSimpleIcon
                    size={20}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <div>
                    <dt className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-muted">
                      Email
                    </dt>
                    <dd className="mt-0.5 text-ink">
                      <a
                        href="mailto:info@velolinemd.com"
                        className="font-semibold hover:text-link-hover"
                      >
                        info@velolinemd.com
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPinIcon
                    size={20}
                    weight="duotone"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-teal-strong"
                  />
                  <div>
                    <dt className="text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-muted">
                      Office
                    </dt>
                    <dd className="mt-0.5 text-ink">
                      8587 Cold Harbor Loop, Manassas, VA 20111-2178
                      <a
                        href={
                          "https://www.google.com/maps/search/?api=1&query=Veloline%20MD%2C%208587%20Cold%20Harbor%20Loop%2C%20Manassas%2C%20VA%2020111-2178"
                        }
                        target="_blank"
                        rel="noopener"
                        className="mt-1 flex items-center gap-1 text-[0.875rem] font-semibold text-brand hover:text-link-hover"
                      >
                        Open in Google Maps
                        <ArrowSquareOutIcon size={14} weight="bold" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
              {SOCIAL.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                  {SOCIAL.map(({ name, href }) => (
                    <li key={name}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex min-h-10 items-center rounded-full bg-paper px-3 text-[0.875rem] font-semibold text-ink hover:text-link-hover"
                      >
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </aside>
          </div>
        </section>
      </div>
      <section aria-labelledby="contact-route" className="bg-surface">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 grid items-start gap-10 py-20 md:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div>
            <div className="max-w-3xl">
              <p className="label-section">Not sure?</p>
              <h2 id="contact-route" className="text-h2 mt-3">
                Find the quickest way in
              </h2>
              <p className="text-lead measure mt-4 text-muted">
                A practice, a Veloline MD client, a patient with a bill, or something else: pick
                yours and we’ll point you to the right person.
              </p>
            </div>
            <Image
              src="/images/medical-billing/medical-billing-company-for-us-practices.webp"
              alt="A map of the United States with practices connected to one billing team, with phone, email and message icons."
              width={1600}
              height={893}
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60 mt-10 hidden lg:block"
            />
          </div>
          <ContactRouter details={details} />
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: "https://www.velolinemd.com/contact/",
          name: "Contact Veloline MD",
          about: {
            "@type": ["Organization", "ProfessionalService"],
            name: "Veloline MD",
            url: "https://www.velolinemd.com",
            areaServed: { "@type": "Country", name: "United States" },
            telephone: "(804) 294-1966",
            email: "info@velolinemd.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "8587 Cold Harbor Loop",
              addressLocality: "Manassas",
              addressRegion: "VA",
              postalCode: "20111-2178",
              addressCountry: "US",
            },
          },
        }}
      />
    </>
  );
}
