import Link from "next/link";
import Image from "next/image";
import { EnvelopeSimpleIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react/dist/ssr";
import { TeamAround } from "@/components/about/TeamAround";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Veloline MD | Medical Billing Company",
  description:
    "Veloline MD is a medical billing and revenue cycle management company based in Virginia, working for healthcare providers across the US.",
  path: "/about/",
  ogTitle: "About Veloline MD",
});

export default function AboutPage() {
  return (
    <>
      <div className="band-hero">
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
          <Breadcrumbs path="/about/" items={[{ label: "Home", href: "/" }, { label: "About" }]} />
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
            <div>
              <p className="label-section">About us</p>
              <h1 className="text-h1 mt-3">About Veloline MD</h1>
              <p className="text-lead measure mt-6 text-muted">
                Veloline MD is a medical billing and revenue cycle management company based in
                Virginia. We work for healthcare providers across the United States, so they can
                spend their time on patients rather than claims.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                <ButtonLink href="/contact/" variant="secondary">
                  Contact us
                </ButtonLink>
              </div>
            </div>
            <aside
              aria-label="Company details"
              className="rounded-panel border border-line bg-surface p-6 md:p-7"
            >
              <p className="font-display text-[1.125rem] font-bold text-ink">Veloline MD</p>
              <dl className="mt-5 grid gap-4 text-[0.9375rem]">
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
                    </dd>
                  </div>
                </div>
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
                      <a href="tel:+18042941966" className="hover:text-link-hover">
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
                      <a href="mailto:info@velolinemd.com" className="hover:text-link-hover">
                        info@velolinemd.com
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </aside>
          </div>
        </section>
      </div>
      <section aria-labelledby="about-purpose" className="band-navy">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 grid gap-10 py-20 md:grid-cols-2 md:py-24">
          <h2 id="about-purpose" className="sr-only">
            Mission and vision
          </h2>
          <div>
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-teal">
              Our mission
            </p>
            <p className="mt-4 font-display text-[1.5rem] font-bold leading-snug text-white md:text-[1.75rem]">
              To deliver accurate, efficient and transparent medical billing that lets healthcare
              providers focus on patient care while we look after their revenue.
            </p>
          </div>
          <div>
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-teal">
              Our vision
            </p>
            <p className="mt-4 font-display text-[1.5rem] font-bold leading-snug text-white/85 md:text-[1.75rem]">
              To be the most trusted name in medical billing, through expertise, innovation and
              integrity in every client relationship.
            </p>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="about-team"
        className="mx-auto max-w-[72rem] px-5 md:px-8 scroll-mt-24 py-20 md:py-28"
      >
        <div className="max-w-3xl">
          <p className="label-section">The team</p>
          <h2 id="about-team" className="text-h2 mt-3">
            Who works on your account
          </h2>
          <p className="text-lead measure mt-4 text-muted">
            Pick a role to see what they do for your practice.
          </p>
        </div>
        <div className="mt-12">
          <TeamAround />
        </div>
      </section>
      <section aria-labelledby="about-values" className="band-indigo">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="label-section">What we hold to</p>
            <h2 id="about-values" className="text-h2 mt-3">
              Our values
            </h2>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <li>
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                  Integrity
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  Honesty, accountability and ethical business, in every claim and every
                  conversation.
                </div>
              </div>
            </li>
            <li>
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                  Accuracy
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  Every claim reflects our care for getting the codes, the details and the rules
                  right.
                </div>
              </div>
            </li>
            <li>
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                  Transparency
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  Clients see how their revenue cycle is performing, and why.
                </div>
              </div>
            </li>
            <li>
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                  Excellence
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  We keep refining how we work, one process at a time.
                </div>
              </div>
            </li>
            <li>
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                  Client success
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  Your practice’s growth is how we measure ours.
                </div>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <section
        aria-labelledby="about-counts"
        className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28"
      >
        <div className="max-w-3xl">
          <p className="label-section">Veloline MD at a glance</p>
          <h2 id="about-counts" className="text-h2 mt-3">
            What we cover
          </h2>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          <li>
            <Link
              href="/services/"
              className="group flex h-full items-baseline gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand md:p-7"
            >
              <span className="font-display text-[3rem] font-extrabold leading-none tabular-nums text-brand">
                9
              </span>
              <span className="text-[0.9375rem] font-semibold text-ink group-hover:text-link-hover">
                services, from eligibility to reporting
              </span>
            </Link>
          </li>
          <li>
            <Link
              href="/specialties/"
              className="group flex h-full items-baseline gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand md:p-7"
            >
              <span className="font-display text-[3rem] font-extrabold leading-none tabular-nums text-brand">
                14
              </span>
              <span className="text-[0.9375rem] font-semibold text-ink group-hover:text-link-hover">
                specialties, each with its own page
              </span>
            </Link>
          </li>
          <li>
            <Link
              href="#about-team"
              className="group flex h-full items-baseline gap-4 rounded-panel border border-line bg-paper p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand md:p-7"
            >
              <span className="font-display text-[3rem] font-extrabold leading-none tabular-nums text-brand">
                7
              </span>
              <span className="text-[0.9375rem] font-semibold text-ink group-hover:text-link-hover">
                roles around your account, one team
              </span>
            </Link>
          </li>
        </ul>
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div data-story="" className="rounded-panel border border-line bg-paper p-6 md:p-8">
            <h2 className="font-display text-[1.375rem] font-bold text-ink">Our story</h2>
            <p className="mt-3 text-muted">
              Veloline MD was built on one idea: a practice should be paid in full for the care it
              gives, without its own staff chasing claims. From Virginia, our billing team now works
              for practices across the United States, with one account manager for each practice and
              a specialist for every stage, from eligibility checks to A/R follow-up.
            </p>
          </div>
          <Image
            src="/images/medical-billing/medical-billing-team-workspace.webp"
            alt="An illustrated billing workspace: two desks with monitors showing reports, a headset, files and a wall calendar."
            width={1600}
            height={1195}
            sizes="(min-width: 1024px) 28rem, 100vw"
            className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60"
          />
        </div>
      </section>
      <CtaBand title="Let’s look at your billing together." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: "https://www.velolinemd.com/about/",
          name: "About Veloline MD",
          about: {
            "@type": "Organization",
            name: "Veloline MD",
            url: "https://www.velolinemd.com",
            areaServed: { "@type": "Country", name: "United States" },
          },
        }}
      />
    </>
  );
}
