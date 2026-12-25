import Image from "next/image";
import { FaqFinder } from "@/components/faq/FaqFinder";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqGroups } from "@/content/faq";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Medical Billing FAQ: Costs, Contracts and HIPAA",
  description:
    "Medical billing FAQ: how much outsourced billing costs, contracts, HIPAA, getting started, and every question from Veloline MD’s service and specialty pages.",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <>
      <div className="band-hero">
        <section className="mx-auto max-w-[72rem] px-5 pb-20 pt-8 md:px-8 md:pb-28 lg:pt-10">
          <Breadcrumbs path="/faq/" items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12 pb-12 pt-8">
            <div>
              <div className="max-w-3xl">
                <p className="label-section">Resources</p>
                <h1 className="text-h1 mt-3">Medical billing FAQ</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Every question from our service and specialty pages, and the ones practices ask
                  before they choose a billing company. Search them, or pick a topic.
                </p>
              </div>
            </div>
            <Image
              src="/images/medical-billing/medical-billing-faq.webp"
              alt="Three question bubbles above an open folder of answers."
              width={1600}
              height={1195}
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60"
              preload
            />
          </div>
          <FaqFinder groups={faqGroups} />
        </section>
      </div>
      <CtaBand title="Still have a question? Ask it in a free consultation." />
      <JsonLd data={faqSchema(faqGroups[0].items)} />
    </>
  );
}
