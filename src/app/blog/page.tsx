import Image from "next/image";
import { BlogBrowser } from "@/components/blog/BlogBrowser";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ChipLink } from "@/components/ui/ChipLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { categories, posts } from "@/lib/posts";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Medical Billing Blog | Veloline MD",
  description:
    "Medical billing guides for US practices: coding, claims, denials, A/R, credentialing and compliance, written by Veloline MD’s billing team.",
  path: "/blog/",
  ogUrl: false,
});

export default function BlogPage() {
  return (
    <>
      <div className="band-hero">
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-12 pt-8 lg:pt-10">
          <Breadcrumbs path="/blog/" items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12 mt-8">
            <div>
              <div className="max-w-2xl">
                <p className="label-section">Resources</p>
                <h1 className="text-h1 mt-3">Medical billing blog</h1>
                <p className="text-lead measure mt-6 text-muted">
                  Guides to medical billing, coding, credentialing and the revenue cycle, written
                  for US practices.
                </p>
              </div>
            </div>
            <Image
              src="/images/medical-billing/medical-billing-guides.webp"
              alt="A shelf of medical billing guides with a stethoscope, an open book and a reading lamp."
              width={1600}
              height={893}
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60"
              preload
            />
          </div>
        </section>
      </div>
      <section aria-label="Guides" className="mx-auto max-w-[72rem] px-5 md:px-8 pb-20 md:pb-28">
        <BlogBrowser posts={posts} categories={categories} />
        <nav aria-label="Topics" className="mt-16 border-t border-line pt-8">
          <p className="label-section">Every topic has its own page</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            <ChipLink href="/blog/category/medical-billing/">Medical billing</ChipLink>
            <ChipLink href="/blog/category/medical-coding/">Medical coding</ChipLink>
            <ChipLink href="/blog/category/credentialing/">Credentialing</ChipLink>
            <ChipLink href="/blog/category/denials-and-ar/">{"Denials & A/R"}</ChipLink>
            <ChipLink href="/blog/category/compliance/">Compliance</ChipLink>
            <ChipLink href="/blog/category/specialty-billing/">Specialty billing</ChipLink>
          </ul>
        </nav>
      </section>
      <CtaBand title="Find out where your billing stands." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Veloline MD’s medical billing blog",
          url: "https://www.velolinemd.com/blog/",
          publisher: { "@id": "https://www.velolinemd.com/#organization" },
          blogPost: [
            {
              "@type": "BlogPosting",
              headline: "How to Choose a Revenue Cycle Management Company: 12 Questions to Ask",
              url: "https://www.velolinemd.com/how-to-choose-a-revenue-cycle-management-company/",
              datePublished: "2026-11-17T15:00:00.000Z",
            },
            {
              "@type": "BlogPosting",
              headline: "90837 vs 90834: Billing Therapy Time Without Audits",
              url: "https://www.velolinemd.com/90837-vs-90834/",
              datePublished: "2026-10-15T16:00:00.000Z",
            },
            {
              "@type": "BlogPosting",
              headline: "How Much Do Medical Billing Companies Charge?",
              url: "https://www.velolinemd.com/medical-billing-company-cost/",
              datePublished: "2026-10-15T15:00:00.000Z",
            },
            {
              "@type": "BlogPosting",
              headline: "Prior Authorization Rules 2026–27: What Practices Must Know",
              url: "https://www.velolinemd.com/prior-authorization-rules-2026-2027/",
              datePublished: "2026-10-15T14:00:00.000Z",
            },
            {
              "@type": "BlogPosting",
              headline: "2027 Medicare Fee Schedule: The Pay Fix and What Changes",
              url: "https://www.velolinemd.com/2027-medicare-physician-fee-schedule/",
              datePublished: "2026-10-15T14:00:00.000Z",
            },
            {
              "@type": "BlogPosting",
              headline: "HCFA Form (CMS-1500): Every Box, and Where to Get One",
              url: "https://www.velolinemd.com/hcfa-form-cms-1500-guide/",
              datePublished: "2026-09-03T12:45:39.000Z",
            },
            {
              "@type": "BlogPosting",
              headline: "UB-04 Form (CMS-1450): All 81 Form Locators Explained",
              url: "https://www.velolinemd.com/ub04-form-medical-billing/",
              datePublished: "2026-09-03T12:17:15.000Z",
            },
            {
              "@type": "BlogPosting",
              headline: "POS 11 in Medical Billing: Definition and Billing Rules",
              url: "https://www.velolinemd.com/place-of-service-pos-11-in-medical-billing/",
              datePublished: "2026-09-03T11:04:46.000Z",
            },
            {
              "@type": "BlogPosting",
              headline: "CPT 90791 vs 90792: Differences, Billing Rules and Mistakes",
              url: "https://www.velolinemd.com/cpt-90791-vs-cpt-90792/",
              datePublished: "2026-09-03T10:04:42.000Z",
            },
            {
              "@type": "BlogPosting",
              headline: "What Is Revenue Cycle Management? A Guide for US Practices",
              url: "https://www.velolinemd.com/what-is-revenue-cycle-management-us-practice/",
              datePublished: "2026-07-26T14:45:58.000Z",
            },
          ],
        }}
      />
    </>
  );
}
