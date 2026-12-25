import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "medical-credentialing-services-why-slow-enrollment-is-costing-your-practice-money",
  title: "What Credentialing Delays Cost a Practice, and How to Plan Ahead",
  seoTitle: "What Credentialing Delays Cost a Practice, and How to Plan Ahead",
  description:
    "What credentialing delays cost a practice, in a worked example, why enrollment stalls, and a step-by-step plan to enroll a provider and keep them enrolled.",
  publishedAt: "2026-07-26T12:54:55.000Z",
  modifiedAt: "2026-10-15T19:58:32.699Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Credentialing & enrollment",
    text: "Providers credentialed and enrolled with the payers you need, and kept current.",
    href: "/services/credentialing-and-enrollment/",
  },
  faqs: [
    {
      q: "How long does medical credentialing take?",
      a: "It depends on the payer. Each sets its own process and timeline, and some take several months from a complete application to an effective date, so there is no single number to plan around. Ask each payer when you apply. Missing documents and an incomplete CAQH profile are frequent causes of delay, and both are within your control.",
    },
    {
      q: "What's the difference between credentialing and payer enrollment?",
      a: "Credentialing verifies a provider's qualifications, licenses and history. Payer enrollment is the separate step of formally adding that provider to an insurance network so claims can be reimbursed. Both must be completed before billing.",
    },
    {
      q: "Can a provider see patients before credentialing is complete?",
      a: "Providers can see patients, but claims submitted before enrollment is finalized are often denied. Billing those visits under a different provider's number is generally not allowed and creates compliance risk; Medicare permits it only in narrow cases such as locum tenens arrangements. Medicare does let a newly enrolled physician or practitioner bill for services up to 30 days before the enrollment effective date, if circumstances prevented enrolling earlier (42 CFR 424.521).",
    },
    {
      q: "How often does credentialing need to be renewed?",
      a: "Commercial payers typically recredential every three years, Medicare requires revalidation every five years (three for DMEPOS suppliers) (CMS), and CAQH profiles need re-attestation every 120 days. Missing these deadlines can cause a provider to fall out of network unexpectedly.",
    },
    {
      q: "Does credentialing apply to new practices as well as new hires?",
      a: "Yes. New practices must complete credentialing and enrollment for every provider and often for the group itself (via NPI Type 2 enrollment) before any claims can be submitted to payers.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        A credentialing delay costs you every insured visit a new provider can&apos;t bill in
        network, while you are already paying their salary. Payers set their own processing times,
        and some take several months from a complete application to an effective date. What you
        control is when you start, how complete the application is, and how closely it is followed.
        Start late and the money is often gone for good: Medicare, for one, lets a newly enrolled
        physician or practitioner bill back only 30 days before the effective date.
      </p>
      <h2>What a delay costs: a worked example</h2>
      <p>The figures below are an example. Put in your own.</p>
      <p>
        Say your practice hires a nurse practitioner who will see 16 insured patients a day, four
        days a week, at an average{" "}
        <Link href="/what-is-allowed-amount-in-medical-billing/">allowed amount</Link> of $110 a
        visit.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Example</p>
              </th>
              <th scope="col">
                <p>Figure</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Insured visits a week</p>
              </td>
              <td>
                <p>64</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Allowed amount a week</p>
              </td>
              <td>
                <p>$7,040</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Eight weeks waiting for enrollment</p>
              </td>
              <td>
                <p>$56,320 of visits that can&apos;t be billed in network</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        For those eight weeks you are paying the provider either way. You have three options, and
        none is free:
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Keep the schedule light.</strong> See self-pay patients and those whose payers
          have already approved the provider, and give up the rest of the visits.
        </li>
        <li value={2}>
          <strong>See patients and hold the claims.</strong> This works only if the payer will pay
          for dates before its effective date. Medicare allows up to 30 days back if circumstances
          prevented enrolling earlier (
          <a
            href="https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-P/section-424.521"
            rel="noopener"
          >
            42 CFR 424.521
          </a>
          ). For a commercial payer it depends on its contract, so ask before you count on it.
        </li>
        <li value={3}>
          <strong>Bill under another provider&apos;s number.</strong> Don&apos;t. It is generally
          not allowed and creates compliance risk; Medicare permits it only in narrow cases such as
          locum tenens arrangements.
        </li>
      </ul>
      <p>
        The cost shows up in other places too: patients who book elsewhere because the new provider
        is &quot;not in network yet&quot;, claims that went out before the effective date and come
        back denied, and the staff hours spent reworking them.
      </p>
      <h2>Why enrollment is slow</h2>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Every payer runs its own process.</strong> Medicare enrolls through PECOS or paper
          CMS-855 forms, each state&apos;s Medicaid program has its own, and each commercial plan
          has its own application, committee and timeline.
        </li>
        <li value={2}>
          <strong>The application isn&apos;t complete or doesn&apos;t match.</strong> A missing
          document, an expired license or malpractice certificate, or a name or address that differs
          between the application, the CAQH profile and the NPI record sends the file back.
        </li>
        <li value={3}>
          <strong>The CAQH profile isn&apos;t ready.</strong> Many commercial payers read a
          provider&apos;s data from CAQH, now branded DataSpring, powered by CAQH (
          <a
            href="https://www.fiercehealthcare.com/health-tech/ahip-2026-caqh-rebrands-dataspring-it-charts-course-future"
            rel="noopener"
          >
            Fierce Healthcare
          </a>
          ). A profile that isn&apos;t complete, attested and released to the payer holds the
          application up.
        </li>
        <li value={4}>
          <strong>Nobody follows up.</strong> An application can wait at the payer for one missing
          item without anyone at the practice knowing.
        </li>
        <li value={5}>
          <strong>It starts on the provider&apos;s first day.</strong> By then, the weeks before the
          effective date are already lost.
        </li>
        <li value={6}>
          <strong>Some panels are closed.</strong> A commercial network may not be taking new
          providers in a specialty or area, which you want to know before you promise patients.
        </li>
      </ul>
      <h2>A step-by-step plan for enrolling a provider</h2>
      <ol className="list-number">
        <li value={1}>
          <strong>Start when the offer is signed.</strong> Collect the state license, DEA
          registration if they prescribe, board certification, the malpractice insurance
          certificate, a CV with work history and any gaps explained, the NPI, and the
          practice&apos;s tax ID and W-9.
        </li>
        <li value={2}>
          <strong>Check the NPIs.</strong> The provider needs an individual (Type 1) NPI with a
          current address in NPPES. The group bills under its organizational (Type 2) NPI, and a new
          practice enrolls the group as well as each provider.
        </li>
        <li value={3}>
          <strong>Bring CAQH up to date.</strong> Complete the profile, upload the documents,
          attest, and authorize each payer you are applying to so it can view the profile.
        </li>
        <li value={4}>
          <strong>Apply to Medicare early.</strong> File the provider&apos;s enrollment and the
          reassignment of their benefits to your group in PECOS. The effective date is the later of
          two dates: the day you filed the application that Medicare&apos;s contractor goes on to
          approve, or the day the provider began seeing patients at that practice location (
          <a
            href="https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-P/section-424.520"
            rel="noopener"
          >
            42 CFR 424.520(d)
          </a>
          ). Every week you wait to file is a week later the effective date can be.
        </li>
        <li value={5}>
          <strong>Apply to Medicaid and each commercial plan.</strong> Start with the payers most of
          your patients use. When you apply, ask each one how it sets the effective date, whether it
          pays for visits before that date, and how long applications usually take.
        </li>
        <li value={6}>
          <strong>Follow up on a schedule.</strong> Keep one log: payer, date sent, reference
          number, contact, what was asked for, and the next follow-up date. Check each open
          application every week or two and answer requests the same day.
        </li>
        <li value={7}>
          <strong>Confirm before you bill.</strong> When a payer approves, get the effective date in
          writing and check that the provider is linked to the right group, tax ID and location.
          Then set the provider up in your billing system and open the schedule to that payer&apos;s
          patients.
        </li>
      </ol>
      <h2>Keeping a provider enrolled</h2>
      <p>Enrollment isn&apos;t one-time. Put these dates on a shared calendar:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>CAQH re-attestation every 120 days.</strong> A lapsed profile can hold up
          credentialing with the payers that use it.
        </li>
        <li value={2}>
          <strong>Medicare revalidation every five years</strong> (three for DMEPOS suppliers). CMS
          posts due dates up to seven months ahead on its revalidation list. A late revalidation can
          lead to a hold on payments or deactivation, and Medicare doesn&apos;t pay for services
          furnished while deactivated (
          <a
            href="https://www.cms.gov/medicare/enrollment-renewal/providers-suppliers/revalidations"
            rel="noopener"
          >
            CMS
          </a>
          ).
        </li>
        <li value={3}>
          <strong>Commercial re-credentialing</strong>, typically every three years.
        </li>
        <li value={4}>
          <strong>License, DEA and malpractice expiry dates</strong>, each on its own date.
        </li>
        <li value={5}>
          <strong>Changes you must report.</strong> Medicare gives physicians and other
          practitioners 30 days to report a change of ownership, an adverse legal action or a change
          of practice location, and 90 days for other changes (
          <a
            href="https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-P/section-424.516"
            rel="noopener"
          >
            42 CFR 424.516(d)
          </a>
          ). Commercial payers set their own notice rules in their contracts.
        </li>
      </ul>
      <p>
        For the basics of what credentialing checks and how it differs from enrollment, see{" "}
        <Link href="/understanding-credentialing-in-medical-billing/">
          Understanding credentialing in medical billing
        </Link>
        .
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>How long does medical credentialing take?</h3>
      <p>
        It depends on the payer. Each sets its own process and timeline, and some take several
        months from a complete application to an effective date, so there is no single number to
        plan around. Ask each payer when you apply. Missing documents and an incomplete CAQH profile
        are frequent causes of delay, and both are within your control.
      </p>
      <h3>What&apos;s the difference between credentialing and payer enrollment?</h3>
      <p>
        Credentialing verifies a provider&apos;s qualifications, licenses and history. Payer
        enrollment is the separate step of formally adding that provider to an insurance network so
        claims can be reimbursed. Both must be completed before billing.
      </p>
      <h3>Can a provider see patients before credentialing is complete?</h3>
      <p>
        Providers can see patients, but claims submitted before enrollment is finalized are often
        denied. Billing those visits under a different provider&apos;s number is generally not
        allowed and creates compliance risk; Medicare permits it only in narrow cases such as locum
        tenens arrangements. Medicare does let a newly enrolled physician or practitioner bill for
        services up to 30 days before the enrollment effective date, if circumstances prevented
        enrolling earlier (
        <a
          href="https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-P/section-424.521"
          rel="noopener"
        >
          42 CFR 424.521
        </a>
        ).
      </p>
      <h3>How often does credentialing need to be renewed?</h3>
      <p>
        Commercial payers typically recredential every three years, Medicare requires revalidation
        every five years (three for DMEPOS suppliers) (
        <a
          href="https://www.cms.gov/medicare/enrollment-renewal/providers-suppliers/revalidations"
          rel="noopener"
        >
          CMS
        </a>
        ), and CAQH profiles need re-attestation every 120 days. Missing these deadlines can cause a
        provider to fall out of network unexpectedly.
      </p>
      <h3>Does credentialing apply to new practices as well as new hires?</h3>
      <p>
        Yes. New practices must complete credentialing and enrollment for every provider and often
        for the group itself (via NPI Type 2 enrollment) before any claims can be submitted to
        payers.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD&apos;s{" "}
        <Link href="/services/credentialing-and-enrollment/">
          credentialing and enrollment service
        </Link>{" "}
        gathers the documents, checks that the details match across them, applies to the payers you
        choose, keeps the CAQH profile current, and follows each application until the provider has
        an effective date, then tracks re-credentialing dates. Payers still set their own processing
        times. That page&apos;s tool, &quot;A credentialing checklist and your CAQH date&quot;,
        lists what to collect and works out your next re-attestation. To talk through a new hire or
        a stalled application, book a <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
    </>
  );
}
