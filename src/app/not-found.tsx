import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";

const title = "Page not found | Veloline MD";
const description =
  "Medical billing and revenue cycle management for US practices: eligibility, coding, claims, denials, A/R follow-up and payment posting.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Veloline MD",
    locale: "en_US",
    type: "website",
    images: ["/og/veloline-md.png"],
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function NotFound() {
  return (
    <>
      <div className="band-hero">
        <section className="mx-auto max-w-[72rem] px-5 py-24 md:px-8 md:py-32">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            <div className="max-w-2xl">
              <p className="label-section">Error 404</p>
              <h1 className="text-h1 mt-3">This page isn’t here.</h1>
              <p className="text-lead measure mt-6 text-muted">
                It may have moved, or the address may have a typo. The services and the homepage are
                a good place to start.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/services/" variant="secondary">
                  See the services
                </ButtonLink>
                <ButtonLink href="/" variant="secondary">
                  Go to the homepage
                </ButtonLink>
              </div>
            </div>
            <Image
              src="/images/medical-billing/page-not-found.webp"
              alt="A paper plane looping off course in the clouds, beside a signpost."
              width={1600}
              height={1195}
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60"
              preload
            />
          </div>
        </section>
      </div>
    </>
  );
}
