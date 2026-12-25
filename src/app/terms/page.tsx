import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Use | Veloline MD",
  description: "The terms for using velolinemd.com, its guides and its free tools.",
  path: "/terms/",
  ogUrl: false,
});

export default function TermsPage() {
  return (
    <>
      <article className="mx-auto max-w-[72rem] px-5 pb-20 pt-8 md:px-8 md:pb-28 lg:pt-10">
        <Breadcrumbs
          path="/terms/"
          items={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]}
        />
        <header className="max-w-[44rem] pb-10 pt-8">
          <p className="label-section">Legal</p>
          <h1 className="text-h1 mt-3">Terms of Use</h1>
          <p className="mt-5 text-[0.9375rem] text-muted">
            Last updated <time dateTime="2026-12-25">December 25, 2026</time>
          </p>
        </header>
        <div className="post-body">
          <p>
            These terms apply when you use velolinemd.com, which Veloline MD (“we”) runs. By using
            the site, you agree to them. If you don’t, please don’t use it.
          </p>
          <h2>Information, not advice</h2>
          <p>
            The guides, examples and tools on this site are general information about medical
            billing. They aren’t legal, financial, coding or medical advice for your practice.
          </p>
          <p>
            Codes, payer rules and regulations change, and each payer applies its own. Check the
            current rules before you bill.
          </p>
          <h2>The free tools</h2>
          <p>
            The calculators and checkers work only from the numbers you enter, and show estimates
            and examples. They aren’t a quote, an audit or a promise of any result. What you type
            into them stays in your browser: we don’t receive it.
          </p>
          <h2>Using the site</h2>
          <p>Please don’t:</p>
          <ul className="list-bullet">
            <li value={1}>
              try to reach the parts of the site that aren’t public, or interfere with how it works;
            </li>
            <li value={2}>
              send anything unlawful or harmful, or anyone else’s personal or health information;
            </li>
            <li value={3}>
              copy the site’s content in bulk or use it to build a competing service.
            </li>
          </ul>
          <h2>The client portal</h2>
          <p>
            Any client portal we provide is for Veloline MD’s clients and has its own terms. These
            terms don’t cover it.
          </p>
          <h2>Our content and other trademarks</h2>
          <p>
            The text, design and tools on this site belong to Veloline MD. You may read, print and
            share them for your own practice’s use.
          </p>
          <p>
            Names of other companies and products belong to their owners. CPT® is a registered
            trademark of the American Medical Association.
          </p>
          <h2>Links to other sites</h2>
          <p>
            Where we link to another website, such as a payer or a government agency, we aren’t
            responsible for what it says or does.
          </p>
          <h2>No warranty, and limits on liability</h2>
          <p>
            The site is provided as it is. We work to keep it accurate and available, but we don’t
            promise that it’s complete, current or free of errors.
          </p>
          <p>
            As far as the law allows, Veloline MD isn’t liable for any loss that comes from using
            the site or relying on what it says.
          </p>
          <h2>The law that applies</h2>
          <p>These terms are governed by the laws of the Commonwealth of Virginia.</p>
          <h2>Changes to these terms</h2>
          <p>
            If we change these terms, we’ll post the new version here and change the date at the
            top.
          </p>
          <h2>Contact us</h2>
          <p>
            Veloline MD, 8587 Cold Harbor Loop, Manassas, VA 20111-2178. Email info@velolinemd.com.
          </p>
        </div>
      </article>
    </>
  );
}
