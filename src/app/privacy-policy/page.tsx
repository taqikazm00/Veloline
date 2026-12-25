import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy | Veloline MD",
  description:
    "What this website collects, why, who it is shared with, and how to ask us to change or delete it.",
  path: "/privacy-policy/",
  ogUrl: false,
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <article className="mx-auto max-w-[72rem] px-5 pb-20 pt-8 md:px-8 md:pb-28 lg:pt-10">
        <Breadcrumbs
          path="/privacy-policy/"
          items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />
        <header className="max-w-[44rem] pb-10 pt-8">
          <p className="label-section">Legal</p>
          <h1 className="text-h1 mt-3">Privacy Policy</h1>
          <p className="mt-5 text-[0.9375rem] text-muted">
            Last updated <time dateTime="2026-12-25">December 25, 2026</time>
          </p>
        </header>
        <div className="post-body">
          <p>
            This policy explains what Veloline MD (“we”) collects when you use velolinemd.com, what
            we do with it, and the choices you have. In short: this website is for practices finding
            out about our services. It never asks for patient information, and we don’t sell what
            you tell us.
          </p>
          <h2>What this policy covers</h2>
          <p>This policy covers this website only.</p>
          <p>
            It does not cover any client portal we provide, which has its own terms, nor the billing
            work we do for practices. Patient information we handle for a practice is governed by
            our agreement with that practice and by HIPAA, not by this policy.
          </p>
          <h2>Please don’t send us patient information here</h2>
          <p>
            Don’t put any patient’s name, date of birth, insurance details, diagnosis or other
            health information into a form on this site, or into an email to the addresses on it.
            Our forms say so beside the message box.
          </p>
          <p>If patient information reaches us this way, we won’t use it, and we delete it.</p>
          <h2>What we collect</h2>
          <p>What you choose to tell us, when you fill in a form, email us or call:</p>
          <ul className="list-bullet">
            <li value={1}>your name, your practice’s name and your role;</li>
            <li value={2}>your email address and phone number;</li>
            <li value={3}>your specialty, and what you would like help with;</li>
            <li value={4}>anything you write in a message.</li>
          </ul>
          <p>
            And what any website receives when you visit it: our hosting provider records each
            request (your IP address, your browser, the page and the time) to run the site and keep
            it secure. We don’t use advertising or analytics cookies. The only cookies this site
            sets are for our own staff when they sign in to edit it.
          </p>
          <h2>How we use it</h2>
          <ul className="list-bullet">
            <li value={1}>
              to answer you, and to provide what you asked for, such as a consultation or a billing
              audit;
            </li>
            <li value={2}>to follow up about that request;</li>
            <li value={3}>to run the website, keep it secure and stop abuse such as spam;</li>
            <li value={4}>to meet our legal obligations.</li>
          </ul>
          <p>
            We don’t sell your information, and we don’t share it with anyone for their own
            advertising.
          </p>
          <h2>Who we share it with</h2>
          <p>
            Only the companies that run parts of this website for us, such as our hosting and email
            delivery providers, and only to do that work. They may not use it for anything else.
          </p>
          <p>
            We may also share information when the law requires it, or to protect our rights or
            someone’s safety.
          </p>
          <h2>Calls, texts and emails</h2>
          <p>
            We reply to you by the means you choose. We send marketing texts only to people who have
            agreed to receive them, and every text says how to stop them. You can ask us to stop
            calling or emailing you at any time.
          </p>
          <h2>How long we keep it</h2>
          <p>
            We keep an enquiry for as long as we need it to answer you and follow up, and delete it
            within 12 months, unless you become a client or the law requires us to keep it longer.
          </p>
          <h2>How we protect it</h2>
          <p>
            The site is served only over an encrypted connection, and only the staff who need it can
            read what you send. No method of sending or storing information is completely secure, so
            we can’t promise that it never will be.
          </p>
          <h2>Your choices</h2>
          <p>
            You can ask us what we hold about you, ask us to correct it, or ask us to delete it.
            Email info@velolinemd.com and we’ll reply. Some states give you further rights, and
            we’ll honour them where they apply.
          </p>
          <h2>Children</h2>
          <p>
            This website is for businesses. It isn’t meant for children under 13, and we don’t
            knowingly collect their information.
          </p>
          <h2>Changes to this policy</h2>
          <p>
            If we change this policy, we’ll post the new version here and change the date at the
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
