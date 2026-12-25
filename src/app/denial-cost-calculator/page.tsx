import Image from "next/image";
import { DenialCostCalculator } from "@/components/tools/DenialCostCalculator";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Denial Cost Calculator | Veloline MD",
  description:
    "Work out what claim denials cost your practice a year: the rework on every denial and the revenue never recovered, from your own numbers.",
  path: "/denial-cost-calculator/",
});

export default function DenialCostCalculatorPage() {
  return (
    <>
      <div className="band-hero">
        <article className="mx-auto max-w-[72rem] px-5 pb-20 pt-8 md:px-8 md:pb-28 lg:pt-10">
          <Breadcrumbs
            path="/denial-cost-calculator/"
            items={[{ label: "Home", href: "/" }, { label: "Denial cost calculator" }]}
          />
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12 pb-10 pt-8">
            <div>
              <div className="max-w-3xl">
                <p className="label-section">Free tool · no sign-up</p>
                <h1 className="text-h1 mt-3">Denial cost calculator</h1>
                <p className="text-lead measure mt-6 text-muted">
                  A few numbers you already know. See what denials cost to rework and what never
                  comes back, with every assumption shown. Practice totals only: no patient
                  information.
                </p>
              </div>
            </div>
            <Image
              src="/images/medical-billing/claim-denial-cost-calculator.webp"
              alt="A calculator beside a returned claim and a stack of coins losing a few: what denied claims cost to rework."
              width={1600}
              height={1195}
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60"
              preload
            />
          </div>
          <DenialCostCalculator />
          <details className="group mt-10 max-w-3xl">
            <summary className="cursor-pointer font-display text-[1.0625rem] font-semibold text-brand hover:text-link-hover">
              How it’s worked out, and what it leaves out
            </summary>
            <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-muted">
              <li>Denied claims a month: claims × denial rate.</li>
              <li>Rework a year: denied claims × the cost to rework one × 12.</li>
              <li>
                Never recovered a year: denied claims × the share never recovered × the average paid
                per claim × 12.
              </li>
              <li>The comparison runs the same sums at the rate you chose to compare with.</li>
            </ol>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted">
              <li>
                It leaves out the cost of waiting: money that is recovered but arrives weeks late.
              </li>
              <li>
                It treats every denied claim as average, and denied claims are often larger than
                average.
              </li>
              <li>It knows nothing about your payers or your specialty.</li>
            </ul>
          </details>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Denial Cost Calculator",
              description:
                "Work out what claim denials cost your practice a year: the rework on every denial and the revenue never recovered, from your own numbers.",
              url: "https://www.velolinemd.com/denial-cost-calculator/",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Any",
              isAccessibleForFree: true,
            }}
          />
        </article>
      </div>
    </>
  );
}
