import Image from "next/image";
import {
  ArrowRightIcon,
  LockOpenIcon,
  MagnifyingGlassIcon,
  PercentIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { ChoosingChecklist } from "@/components/why/ChoosingChecklist";
import { InHouseCompare } from "@/components/why/InHouseCompare";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Why Outsource Medical Billing? In-House vs Outsourced",
  description:
    "Why outsource medical billing: weigh an in-house billing team against an outsourced one with your own numbers, and see what working with Veloline MD looks like.",
  path: "/why-veloline/",
  ogTitle: "Why Outsource Medical Billing? In-House vs Outsourced | Veloline MD",
});

export default function WhyVelolinePage() {
  return (
    <>
      <div className="band-hero">
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-16 pt-8 lg:pb-20 lg:pt-10">
          <Breadcrumbs
            path="/why-veloline/"
            items={[{ label: "Home", href: "/" }, { label: "Why Veloline MD" }]}
          />
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
            <div className="lg:pt-6">
              <p className="label-section">Why Veloline MD</p>
              <h1 className="text-h1 mt-3">Why outsource medical billing?</h1>
              <p className="text-lead measure mt-6 text-muted">
                Outsourcing hands your billing to a team that does nothing else. Weigh it against
                keeping it in-house with your own numbers, then see what working with Veloline MD
                looks like.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
                <ButtonLink href="#in-house-or-outsourced" variant="secondary">
                  Compare line by line
                </ButtonLink>
              </div>
            </div>
            <InHouseCompare />
          </div>
        </section>
      </div>
      <section aria-labelledby="in-house-or-outsourced" className="band-teal scroll-mt-24">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
            <div>
              <div className="max-w-3xl">
                <p className="label-section">In-house or outsourced</p>
                <h2 id="in-house-or-outsourced" className="text-h2 mt-3">
                  What changes when you outsource
                </h2>
                <p className="text-lead measure mt-4 text-muted">
                  The same work either way. What differs is who does it, what happens when they’re
                  away, and how you pay for it.
                </p>
              </div>
            </div>
            <Image
              src="/images/medical-billing/in-house-vs-outsourced-medical-billing.webp"
              alt="In-house billing beside outsourced billing: a cluttered desk of paper and sticky notes next to a tidy desk with a report trending up."
              width={1600}
              height={893}
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60"
            />
          </div>
          <div className="mt-12 overflow-hidden rounded-panel border border-line">
            <div className="hidden grid-cols-[1fr_1.4fr_1.4fr] bg-surface text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-muted md:grid">
              <span className="px-6 py-3">{" "}</span>
              <span className="px-6 py-3">In-house</span>
              <span className="px-6 py-3 text-teal-strong">Outsourced</span>
            </div>
            <dl className="divide-y divide-line">
              <div className="grid gap-3 px-6 py-5 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-0 md:px-0 md:py-0">
                <dt className="font-display text-[1.0625rem] font-bold text-ink md:px-6 md:py-5">
                  Who does the work
                </dt>
                <dd className="text-[0.9375rem] text-muted md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] md:hidden">
                    In-house
                  </span>
                  Your own staff, alongside whatever else lands on their desk.
                </dd>
                <dd className="text-[0.9375rem] text-ink md:bg-surface/50 md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong md:hidden">
                    Outsourced
                  </span>
                  A billing team, split by stage: coding, claims, denials, A/R and posting.
                </dd>
              </div>
              <div className="grid gap-3 px-6 py-5 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-0 md:px-0 md:py-0">
                <dt className="font-display text-[1.0625rem] font-bold text-ink md:px-6 md:py-5">
                  Leave and turnover
                </dt>
                <dd className="text-[0.9375rem] text-muted md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] md:hidden">
                    In-house
                  </span>
                  When your biller is away or leaves, claims wait until someone covers or is hired
                  and trained.
                </dd>
                <dd className="text-[0.9375rem] text-ink md:bg-surface/50 md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong md:hidden">
                    Outsourced
                  </span>
                  The work belongs to a team, so it carries on when one person is out.
                </dd>
              </div>
              <div className="grid gap-3 px-6 py-5 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-0 md:px-0 md:py-0">
                <dt className="font-display text-[1.0625rem] font-bold text-ink md:px-6 md:py-5">
                  Code and payer changes
                </dt>
                <dd className="text-[0.9375rem] text-muted md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] md:hidden">
                    In-house
                  </span>
                  Your staff keep up with each year’s code sets and every payer’s policy updates.
                </dd>
                <dd className="text-[0.9375rem] text-ink md:bg-surface/50 md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong md:hidden">
                    Outsourced
                  </span>
                  Keeping current is the billing team’s job, across every practice it works for.
                </dd>
              </div>
              <div className="grid gap-3 px-6 py-5 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-0 md:px-0 md:py-0">
                <dt className="font-display text-[1.0625rem] font-bold text-ink md:px-6 md:py-5">
                  Software
                </dt>
                <dd className="text-[0.9375rem] text-muted md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] md:hidden">
                    In-house
                  </span>
                  You pay for the clearinghouse and any billing tools on top of your practice
                  system.
                </dd>
                <dd className="text-[0.9375rem] text-ink md:bg-surface/50 md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong md:hidden">
                    Outsourced
                  </span>
                  The team works in your practice system; ask who pays for the clearinghouse.
                </dd>
              </div>
              <div className="grid gap-3 px-6 py-5 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-0 md:px-0 md:py-0">
                <dt className="font-display text-[1.0625rem] font-bold text-ink md:px-6 md:py-5">
                  What you see
                </dt>
                <dd className="text-[0.9375rem] text-muted md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] md:hidden">
                    In-house
                  </span>
                  Whatever reports your staff have time to pull.
                </dd>
                <dd className="text-[0.9375rem] text-ink md:bg-surface/50 md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong md:hidden">
                    Outsourced
                  </span>
                  Regular reports on claims, collections, denials and A/R.
                </dd>
              </div>
              <div className="grid gap-3 px-6 py-5 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-0 md:px-0 md:py-0">
                <dt className="font-display text-[1.0625rem] font-bold text-ink md:px-6 md:py-5">
                  How you pay
                </dt>
                <dd className="text-[0.9375rem] text-muted md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] md:hidden">
                    In-house
                  </span>
                  Salaries, benefits and software, whether claims are paid or not.
                </dd>
                <dd className="text-[0.9375rem] text-ink md:bg-surface/50 md:px-6 md:py-5">
                  <span className="mb-1 block text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-teal-strong md:hidden">
                    Outsourced
                  </span>
                  Usually a share of what is collected, so the cost moves with your revenue.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <section aria-labelledby="why-working" className="band-navy">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="label-section">Working with Veloline MD</p>
            <h2 id="why-working" className="text-h2 mt-3">
              What working with Veloline MD looks like
            </h2>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            <li>
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                  One person who knows your practice
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  Each practice has a dedicated account manager who understands its specialty, its
                  workflow and its goals.
                </div>
              </div>
            </li>
            <li>
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                  The whole revenue cycle, or the part you need
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  Nine services from eligibility checks to reporting: hand over all of it, or only
                  the stages that are slipping.
                </div>
              </div>
            </li>
            <li>
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                  Your specialty’s rules
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  Every specialty has its own codes, payer rules and pitfalls, and its own page that
                  shows them.
                </div>
              </div>
            </li>
            <li>
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink">
                  Reports you can read
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  Claims, collections, denials and A/R in plain reports, so you always know where
                  your practice stands.
                </div>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <section
        aria-labelledby="why-terms"
        className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28"
      >
        <div className="max-w-3xl">
          <p className="label-section">Pricing</p>
          <h2 id="why-terms" className="text-h2 mt-3">
            How Veloline MD is paid
          </h2>
          <p className="text-lead measure mt-4 text-muted">
            Simple terms: our fee moves with your collections, and you are never locked in.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          <li>
            <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
              <span className="grid size-11 place-items-center rounded-full bg-teal/10 text-teal-strong">
                <PercentIcon size={22} weight="duotone" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-[1.125rem] font-bold leading-snug text-ink">
                A share of what we collect
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-normal text-muted">
                Veloline MD is paid a small percentage of the collections it brings in: when you get
                paid, so do we.
              </p>
            </div>
          </li>
          <li>
            <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
              <span className="grid size-11 place-items-center rounded-full bg-teal/10 text-teal-strong">
                <LockOpenIcon size={22} weight="duotone" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-[1.125rem] font-bold leading-snug text-ink">
                No long-term contract
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-normal text-muted">
                You stay because of the results, not a contract.
              </p>
            </div>
          </li>
          <li data-terms-start="">
            <div className="flex h-full flex-col rounded-panel bg-brand p-6 text-white shadow-soft md:p-7">
              <span className="grid size-11 place-items-center rounded-full bg-white/15 text-white">
                <MagnifyingGlassIcon size={22} weight="duotone" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-[1.125rem] font-bold leading-snug text-white">
                Start with a free look
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-normal text-white/85">
                A free consultation and billing audit show where your revenue stands before you
                agree to anything.
              </p>
              <ButtonLink href="/free-billing-audit/" variant="light" className="mt-6 self-start">
                Free consultation
              </ButtonLink>
            </div>
          </li>
        </ul>
      </section>
      <section aria-labelledby="why-switching" className="band-indigo">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="label-section">Switching</p>
            <h2 id="why-switching" className="text-h2 mt-3">
              How switching to Veloline MD works
            </h2>
            <p className="text-lead measure mt-4 text-muted">Two free steps, then you decide.</p>
          </div>
          <ol className="mt-12 grid gap-4 md:grid-cols-3 md:gap-8">
            <li className="relative">
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <span
                  aria-hidden="true"
                  className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-line"
                >
                  01
                </span>
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink mt-3">
                  A free consultation
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  Tell us about your practice, your payers and what is slipping. No patient
                  information needed.
                </div>
              </div>
            </li>
            <li className="relative">
              <ArrowRightIcon
                size={20}
                weight="bold"
                aria-hidden="true"
                className="absolute -left-[1.625rem] top-1/2 hidden -translate-y-1/2 text-teal-strong md:block"
              />
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <span
                  aria-hidden="true"
                  className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-line"
                >
                  02
                </span>
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink mt-3">
                  A free billing audit
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  We look at your summary reports and show you where revenue is being lost.
                </div>
              </div>
            </li>
            <li className="relative">
              <ArrowRightIcon
                size={20}
                weight="bold"
                aria-hidden="true"
                className="absolute -left-[1.625rem] top-1/2 hidden -translate-y-1/2 text-teal-strong md:block"
              />
              <div className="h-full rounded-panel border border-line bg-paper p-6 md:p-7">
                <span
                  aria-hidden="true"
                  className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-line"
                >
                  03
                </span>
                <h3 className="font-display text-[1.125rem] font-bold leading-snug text-ink mt-3">
                  You decide
                </h3>
                <div className="mt-2 text-[0.9375rem] leading-normal text-muted">
                  Hand over the whole revenue cycle, only the stages that are slipping, or nothing
                  at all.
                </div>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section
        aria-labelledby="why-choosing"
        className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div className="max-w-3xl">
            <p className="label-section">Before you choose</p>
            <h2 id="why-choosing" className="text-h2 mt-3">
              Six questions to ask any billing company
            </h2>
            <p className="text-lead measure mt-4 text-muted">
              Whoever you talk to, these are the answers that tell you how they will handle your
              revenue.
            </p>
          </div>
          <Image
            src="/images/medical-billing/questions-to-ask-a-medical-billing-company.webp"
            alt="A contract on a clipboard with a checklist, a pen and a magnifying glass: checking a billing company before signing."
            width={1600}
            height={1195}
            sizes="(min-width: 1024px) 24rem, 100vw"
            className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60 mx-auto max-w-sm lg:max-w-none"
          />
        </div>
        <div className="mt-12">
          <ChoosingChecklist />
        </div>
      </section>
      <CtaBand
        title="See what your billing would look like with Veloline MD."
        text="Start with a free consultation: no patient information, no commitment."
      />
    </>
  );
}
