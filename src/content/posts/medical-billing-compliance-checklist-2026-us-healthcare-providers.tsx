import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "medical-billing-compliance-checklist-2026-us-healthcare-providers",
  title: "Medical Billing Compliance Checklist for US Practices",
  seoTitle: "Medical Billing Compliance Checklist for US Practices",
  description:
    "A medical billing compliance checklist for US practices: ten areas, each with concrete checks, from code sets and E/M to HIPAA, NCCI edits and overpayments.",
  publishedAt: "2026-07-26T13:27:08.000Z",
  modifiedAt: "2026-10-29T11:09:30.645Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Auditing & compliance",
    text: "Regular reviews of coding and billing against payer and CMS rules.",
    href: "/services/auditing-and-compliance/",
  },
  faqs: [
    {
      q: "What is medical billing compliance?",
      a: "Medical billing compliance means submitting claims that accurately reflect the services provided, follow current CPT, ICD-10 and HCPCS coding standards, and meet payer and federal documentation requirements, including HIPAA privacy and security rules.",
    },
    {
      q: "What are the biggest medical billing compliance risks in 2026?",
      a: "The most significant risks include using outdated CPT/ICD-10 codes, E/M documentation that doesn't support the billed level of service, missing prior authorizations, incorrect modifier use, and HIPAA security gaps in digital billing systems.",
    },
    {
      q: "How often should a practice update its coding systems?",
      a: "At every release: CPT and HCPCS each January, ICD-10-CM each October 1, and HCPCS Level II and NCCI edits each quarter.",
    },
    {
      q: "Should small practices outsource medical billing compliance?",
      a: "Many small and mid-sized practices outsource billing and compliance monitoring because it gives them someone tracking rule changes, can reduce denial rates, and frees clinical staff from administrative upkeep.",
    },
    {
      q: "How can Veloline MD help with compliance?",
      a: "Veloline MD is a medical billing company with a dedicated billing team. Its auditing and compliance service reviews a sample of your claims against the documentation and payer and CMS rules, reports what it finds in plain words, and builds the corrections into your billing process.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Medical billing compliance means every claim you send matches the care documented, uses
        current codes, follows the payer&apos;s rules, and is handled in a way that protects patient
        data. In practice it is a set of checks run on a schedule. Work through the ten areas below
        once to find the gaps, then put each check on a calendar (the table at the end says when).
        Most problems aren&apos;t dramatic: an old code in a template, a modifier added out of
        habit, a fee schedule nobody updated.
      </p>
      <h2>1. Update to the Current CPT and ICD-10-CM Code Sets</h2>
      <p>
        Code sets change on fixed dates. CPT and HCPCS update each January. The FY 2026 ICD-10-CM
        code set and guidelines covered October 1, 2025 through September 30, 2026; the{" "}
        <a href="https://www.cms.gov/medicare/coding-billing/icd-10-codes" rel="noopener">
          FY 2027 update
        </a>{" "}
        took effect on October 1, 2026, so services from that date on must be coded with the new
        set.
      </p>
      <p>
        <strong>Check:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>
          Your practice management system and EHR have the FY 2027 ICD-10-CM files loaded.
        </li>
        <li value={2}>
          Deleted codes are gone from templates, favorites lists and superbills, not just from the
          code tables.
        </li>
        <li value={3}>
          Your coders have been briefed on the new and revised codes in your specialty.
        </li>
        <li value={4}>Claims with dates of service from October 1, 2026 use the new set.</li>
      </ul>
      <h2>2. Align E/M Coding With Medical Decision-Making Standards</h2>
      <p>
        Office and outpatient E/M levels are chosen by medical decision making or by total time on
        the date of the visit. E/M is a frequent audit focus.
      </p>
      <p>
        <strong>Check:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>
          For example, each quarter, pull a handful of E/M visits per provider and compare the level
          billed with what the note supports.
        </li>
        <li value={2}>Time-based visits record the total time.</li>
        <li value={3}>
          Notes aren&apos;t copied forward or templated so heavily that every visit reads the same.
        </li>
      </ul>
      <h2>3. Verify Eligibility, Authorization, and Referral Data Before the Claim Exists</h2>
      <p>
        A missing prior authorization, an expired referral or an unsupported diagnosis can stop
        payment even when the coding is right. Rules are tightening on the payer side too: since
        January 1, 2026, Medicare Advantage plans and Medicaid and CHIP programs must decide prior
        authorization requests within 72 hours for urgent requests and seven calendar days for
        standard ones, and must offer a Prior Authorization API from January 1, 2027 (
        <a
          href="https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f"
          rel="noopener"
        >
          CMS
        </a>
        ).
      </p>
      <p>
        <strong>Check:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>Eligibility is verified before every visit, not only the first.</li>
        <li value={2}>
          The authorization number is on file before the service, and visit counts and date ranges
          are tracked.
        </li>
        <li value={3}>
          The front desk, clinical staff and billing can all see authorization status in one place.
        </li>
      </ul>
      <h2>4. Strengthen HIPAA Security and Breach Response Protocols</h2>
      <p>
        Hacking is the leading cause of large healthcare data breaches{" "}
        <a href="https://ocrportal.hhs.gov/ocr/breach/breach_report.jsf" rel="noopener">
          reported to HHS
        </a>
        , and phishing and stolen credentials are a common way in. A{" "}
        <a
          href="https://www.federalregister.gov/documents/2025/01/06/2024-30983/hipaa-security-rule-to-strengthen-the-cybersecurity-of-electronic-protected-health-information"
          rel="noopener"
        >
          proposed update to the Security Rule
        </a>{" "}
        (January 2025) would make encryption and multi-factor authentication required; it is not
        final.
      </p>
      <p>
        <strong>Check:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>
          You have a current, written{" "}
          <a
            href="https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.308"
            rel="noopener"
          >
            security risk analysis
          </a>
          , which the Security Rule requires, reviewed when systems change.
        </li>
        <li value={2}>
          Every user has their own login, access matches the job, and accounts are closed the day
          someone leaves.
        </li>
        <li value={3}>
          Patient data is encrypted in transit and at rest, and billing systems and email use
          multi-factor authentication.
        </li>
        <li value={4}>
          Every vendor that handles patient data (clearinghouse, billing company, IT support) has a
          signed business associate agreement.
        </li>
        <li value={5}>
          Your breach plan reflects the{" "}
          <a
            href="https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-D"
            rel="noopener"
          >
            notification rules
          </a>
          : affected patients within 60 calendar days of discovery; HHS at the same time for 500 or
          more people, or within 60 days of the year&apos;s end for fewer.
        </li>
      </ul>
      <h2>5. Apply NCCI Edits and Modifier Rules Correctly</h2>
      <p>
        The National Correct Coding Initiative (NCCI) sets which codes can&apos;t be billed together
        and how many units are allowed, and CMS{" "}
        <a
          href="https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits"
          rel="noopener"
        >
          updates its edits quarterly
        </a>
        .
      </p>
      <p>
        <strong>Check:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>Your claim scrubber loads each quarter&apos;s NCCI edits.</li>
        <li value={2}>
          Modifiers 25 and 59 are added only where the note shows a separate service, never as a
          default to get past an edit.
        </li>
        <li value={3}>
          How often each provider uses those modifiers is reviewed, and a high rate is looked into.
        </li>
      </ul>
      <h2>6. Incorporate New HCPCS Level II Codes</h2>
      <p>
        HCPCS Level II has an annual update plus quarterly updates, with new codes, revised
        descriptors and payment changes for supplies, DME, drugs and other services that CPT
        doesn&apos;t cover.
      </p>
      <p>
        <strong>Check:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>The current quarter&apos;s HCPCS Alpha-Numeric file is in your system.</li>
        <li value={2}>
          If you bill DME, supplies or injectables, someone reviews each quarter&apos;s changes for
          your codes.
        </li>
      </ul>
      <h2>7. Reconcile Fee Schedules and Conversion Factor Changes</h2>
      <p>
        Each year&apos;s Physician Fee Schedule changes what Medicare pays. For 2026, CMS set two
        conversion factors, $33.57 for qualifying APM participants and $33.40 for everyone else (
        <a
          href="https://www.cms.gov/newsroom/fact-sheets/calendar-year-cy-2026-medicare-physician-fee-schedule-final-rule-cms-1832-f"
          rel="noopener"
        >
          CMS
        </a>
        ). If the expected amounts in your system aren&apos;t updated, underpayments go unnoticed,
        because every payment looks normal.
      </p>
      <p>
        <strong>Check:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>Each payer&apos;s current fee schedule is loaded as the expected payment.</li>
        <li value={2}>
          Your highest-volume codes are compared, paid against expected, early in the year.
        </li>
      </ul>
      <h2>8. Monitor Denial Patterns and Conduct Structured Audits</h2>
      <p>
        The OIG&apos;s{" "}
        <a
          href="https://oig.hhs.gov/compliance/general-compliance-program-guidance/"
          rel="noopener"
        >
          compliance guidance
        </a>{" "}
        counts auditing and monitoring as a basic part of a compliance program.
      </p>
      <p>
        <strong>Check:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>
          Denials are tracked by reason each month, and repeat reasons are traced to a cause.
        </li>
        <li value={2}>High-risk codes and new services get a scheduled internal audit.</li>
        <li value={3}>
          A sample of claims is tested after any system or code-set change, before the full batch
          goes out.
        </li>
        <li value={4}>
          Overpayments found are reported and returned: for Medicare and Medicaid,{" "}
          <a
            href="https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-A/part-401/subpart-D/section-401.305"
            rel="noopener"
          >
            within 60 days of identifying them
          </a>
          , with up to 180 days allowed for a timely, good-faith investigation.
        </li>
      </ul>
      <h2>9. Support Telehealth and Remote Monitoring Billing With Proper Documentation</h2>
      <p>
        Telehealth, Remote Patient Monitoring (RPM) and Remote Therapeutic Monitoring (RTM) need
        documentation of how, how long and why the service was provided. Medicare&apos;s telehealth
        flexibilities are temporary and have been extended several times, so check the end date on{" "}
        <a href="https://www.cms.gov/medicare/coverage/telehealth" rel="noopener">
          CMS&apos;s telehealth page
        </a>{" "}
        before each new year.
      </p>
      <p>
        <strong>Check:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>
          The <Link href="/place-of-service-pos-11-in-medical-billing/">place of service</Link>{" "}
          matches where the patient was:{" "}
          <a
            href="https://www.cms.gov/medicare/coding-billing/place-of-service-codes/code-sets"
            rel="noopener"
          >
            POS 10
          </a>{" "}
          for telehealth in the patient&apos;s home, POS 02 elsewhere.
        </li>
        <li value={2}>
          Consent is recorded for monitoring services, and time logs support the codes billed.
        </li>
      </ul>
      <h2>10. Keep Staff Training Current and Documented</h2>
      <p>Compliance depends on the people doing the work.</p>
      <p>
        <strong>Check:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>
          Training on coding updates, HIPAA and documentation is scheduled through the year, not
          only at onboarding.
        </li>
        <li value={2}>You keep a record of who was trained, when and on what.</li>
        <li value={3}>
          New hires and current staff are checked against the OIG&apos;s{" "}
          <a href="https://oig.hhs.gov/exclusions/" rel="noopener">
            List of Excluded Individuals/Entities
          </a>
          .
        </li>
      </ul>
      <h2>When to Run Each Check</h2>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>When</p>
              </th>
              <th scope="col">
                <p>What</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>January</p>
              </td>
              <td>
                <p>CPT and HCPCS updates, the new fee schedule, payer contract rates</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Each quarter</p>
              </td>
              <td>
                <p>NCCI edits, HCPCS changes, an E/M sample, denial trends</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>October 1</p>
              </td>
              <td>
                <p>ICD-10-CM update</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Every year</p>
              </td>
              <td>
                <p>Risk analysis review, policies, training, the telehealth end date</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Every new hire or vendor</p>
              </td>
              <td>
                <p>Exclusion check, access set-up, business associate agreement</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Frequently Asked Questions (FAQs)</h2>
      <h3>What is medical billing compliance?</h3>
      <p>
        Medical billing compliance means submitting claims that accurately reflect the services
        provided, follow current CPT, ICD-10 and HCPCS coding standards, and meet payer and federal
        documentation requirements, including HIPAA privacy and security rules.
      </p>
      <h3>What are the biggest medical billing compliance risks in 2026?</h3>
      <p>
        The most significant risks include using outdated CPT/ICD-10 codes, E/M documentation that
        doesn&apos;t support the billed level of service, missing prior authorizations, incorrect
        modifier use, and HIPAA security gaps in digital billing systems.
      </p>
      <h3>How often should a practice update its coding systems?</h3>
      <p>
        At every release: CPT and HCPCS each January, ICD-10-CM each October 1, and HCPCS Level II
        and NCCI edits each quarter.
      </p>
      <h3>Should small practices outsource medical billing compliance?</h3>
      <p>
        Many small and mid-sized practices outsource billing and compliance monitoring because it
        gives them someone tracking rule changes, can reduce denial rates, and frees clinical staff
        from administrative upkeep.
      </p>
      <h3>How can Veloline MD help with compliance?</h3>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. Its auditing and
        compliance service reviews a sample of your claims against the documentation and payer and
        CMS rules, reports what it finds in plain words, and builds the corrections into your
        billing process.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD&apos;s{" "}
        <Link href="/services/auditing-and-compliance/">auditing and compliance</Link> page has
        &quot;An audit-readiness self-check&quot;, a quick way to see where your practice stands
        against this list. To talk through the results, book a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
    </>
  );
}
