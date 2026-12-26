import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "cpt-90791-vs-cpt-90792",
  title: "CPT 90791 vs 90792: Differences, Billing Rules and Mistakes",
  seoTitle: "CPT 90791 vs 90792: Differences, Billing Rules and Mistakes",
  description:
    "CPT 90791 vs 90792: 90791 is a psychiatric evaluation without medical services, 90792 with them. How to choose, and the billing mistakes to avoid.",
  publishedAt: "2026-09-03T10:04:42.000Z",
  modifiedAt: "2026-10-15T19:58:31.398Z",
  showUpdated: true,
  related: {
    label: "The specialty",
    title: "Behavioral health billing",
    text: "Psychotherapy billed by its minutes, add-ons for therapy in medication visits, telehealth rules, and benefits often run by a separate company.",
    href: "/specialties/behavioral-health-billing/",
  },
  faqs: [
    {
      q: "What is the difference between CPT 90791 and 90792?",
      a: "CPT 90791 describes a psychiatric diagnostic evaluation without medical services, while CPT 90792 describes a psychiatric diagnostic evaluation with medical services.",
    },
    {
      q: "Can CPT 90791 be used by a psychiatrist?",
      a: "Yes, a psychiatrist may report 90791 when the service meets the code requirements and no medical services are included, but provider eligibility and payer-specific rules should always be verified.",
    },
    {
      q: "Who can bill CPT 90792?",
      a: 'Providers who perform a psychiatric diagnostic evaluation that includes medical services. Because NCCI defines 90792 as an evaluation "with medical E&M," it is billed by clinicians licensed to provide medical services, such as psychiatrists and, where state scope of practice and the payer allow, psychiatric nurse practitioners and physician assistants. Psychologists, counselors and social workers use 90791. Exact eligibility varies by payer.',
    },
    {
      q: "Can CPT 90791 and 90792 be billed on the same day?",
      a: "They generally should not both be reported for the same psychiatric diagnostic evaluation. Separate services must meet coding and payer requirements before multiple codes are submitted. Under Medicare's NCCI policy, the same practitioner does not report either code with an E/M code or a psychotherapy code on the same date of service.",
    },
    {
      q: "Are CPT 90791 and 90792 covered by Medicare?",
      a: "Medicare recognizes both codes for psychiatric diagnostic evaluations, subject to its coverage, provider, documentation and billing requirements.",
    },
    {
      q: "Can 90791 and 90792 be billed through telehealth?",
      a: "Telehealth availability depends on current Medicare, Medicaid and commercial payer policies, as well as provider and service requirements. Always verify the payer's current telehealth rules before submitting a claim.",
    },
    {
      q: "How can medical billing errors involving 90791 and 90792 be prevented?",
      a: "Use the CPT code that reflects the service performed, keep complete documentation, verify payer-specific requirements, check provider eligibility, and review claims and denials regularly.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        <strong>CPT 90791</strong> is a psychiatric diagnostic evaluation without medical services.{" "}
        <strong>CPT 90792</strong> is the same evaluation with medical services, such as a medical
        history, a medication review and medical decision-making. Which one you bill depends on what
        the note shows was done, not on who the provider is.
      </p>
      <p>
        Medicare&apos;s coding edits add two rules most denials come from: neither code is billed
        with an E/M visit code, and neither is billed with a psychotherapy code on the same date of
        service (
        <a
          href="https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits/medicare-ncci-policy-manual"
          rel="noopener"
        >
          Medicare NCCI Policy Manual, Chapter XI
        </a>
        ).
      </p>
      <h2>Why Does the Difference Between CPT 90791 and 90792 Matter?</h2>
      <p>
        The code has to describe the service performed and the provider&apos;s role. Bill 90792 for
        an evaluation the note shows had no medical component and the claim can be denied or taken
        back in an audit. Bill 90791 when medical services were documented and you&apos;ve
        under-billed the visit.
      </p>
      <p>So read the note before you pick the code.</p>
      <h2>What Is CPT 90791?</h2>
      <p>
        CPT 90791 is a psychiatric diagnostic evaluation without medical services. It covers
        understanding the patient&apos;s concerns, taking a history, assessing the patient, reaching
        a diagnostic impression and recommending treatment.
      </p>
      <p>Depending on the provider and payer, the note usually covers:</p>
      <ul className="list-bullet">
        <li value={1}>Presenting problem and psychiatric history</li>
        <li value={2}>Psychosocial, family and social history</li>
        <li value={3}>Mental status examination</li>
        <li value={4}>Diagnostic assessment</li>
        <li value={5}>Treatment plan and recommendations</li>
      </ul>
      <h3>When Is CPT 90791 Used?</h3>
      <p>
        CPT 90791 fits when the visit&apos;s main purpose is a psychiatric diagnostic assessment and
        no medical evaluation or management is done.
      </p>
      <p>
        <strong>Example:</strong> A psychologist does an initial evaluation, reviews the
        patient&apos;s psychiatric history, performs a mental status exam, reaches a diagnostic
        impression and writes a treatment plan, without providing medical services. CPT 90791 may be
        appropriate when the documentation and payer policy support it.
      </p>
      <h2>What Is CPT 90792?</h2>
      <p>
        <strong>CPT 90792</strong> is a psychiatric diagnostic evaluation with medical services. It
        combines the psychiatric assessment with medical evaluation and decision-making, so it is
        billed by a provider who is licensed to provide medical services.
      </p>
      <p>The note usually covers:</p>
      <ul className="list-bullet">
        <li value={1}>Medical and psychiatric history</li>
        <li value={2}>Current medications and medication decisions</li>
        <li value={3}>Relevant medical conditions</li>
        <li value={4}>Mental status examination</li>
        <li value={5}>Medical decision-making</li>
        <li value={6}>
          Treatment recommendations that take both psychiatric and medical factors into account
        </li>
      </ul>
      <h3>When Is CPT 90792 Used?</h3>
      <p>CPT 90792 fits when the evaluation includes medical services.</p>
      <p>
        <strong>Example:</strong> A psychiatrist evaluates a patient with depression, reviews
        psychiatric and medical history, evaluates current medications, makes a medication decision
        and writes a treatment plan. When the service meets the code requirements and payer rules,
        CPT 90792 may be appropriate.
      </p>
      <h2>CPT 90791 vs 90792: What&apos;s the Difference?</h2>
      <p>
        <strong>90791 = Psychiatric diagnostic evaluation without medical services</strong>
      </p>
      <p>
        <strong>90792 = Psychiatric diagnostic evaluation with medical services</strong>
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Feature</p>
              </th>
              <th scope="col">
                <p>CPT 90791</p>
              </th>
              <th scope="col">
                <p>CPT 90792</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Service</p>
              </td>
              <td>
                <p>Psychiatric diagnostic evaluation</p>
              </td>
              <td>
                <p>Psychiatric diagnostic evaluation with medical services</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Medical services</p>
              </td>
              <td>
                <p>No</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Primary focus</p>
              </td>
              <td>
                <p>Psychiatric/clinical assessment</p>
              </td>
              <td>
                <p>Psychiatric assessment plus medical evaluation</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Medication management</p>
              </td>
              <td>
                <p>Not included as a medical service</p>
              </td>
              <td>
                <p>May be part of the encounter when appropriately performed and documented</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Documentation</p>
              </td>
              <td>
                <p>Clinical assessment and treatment planning</p>
              </td>
              <td>
                <p>Clinical assessment plus relevant medical components</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Provider eligibility</p>
              </td>
              <td>
                <p>Depends on payer and provider qualifications</p>
              </td>
              <td>
                <p>Depends on payer and provider qualifications</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Payer requirements</p>
              </td>
              <td>
                <p>Must be verified</p>
              </td>
              <td>
                <p>Must be verified</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        CMS identifies 90791 and 90792 as the two psychiatric diagnostic evaluation codes and states
        that E/M codes shall not be reported with them (
        <a
          href="https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits/medicare-ncci-policy-manual"
          rel="noopener"
        >
          Medicare NCCI Policy Manual, Chapter XI
        </a>
        ). The same chapter allows the interactive complexity add-on, 90785, with either code when
        communication factors make the evaluation harder.
      </p>
      <h2>Common Billing Scenarios for CPT 90791 and 90792</h2>
      <h3>Scenario 1: Initial Evaluation by a Psychologist</h3>
      <p>
        A psychologist does a full psychiatric diagnostic evaluation, reviews the history, performs
        a mental status exam and writes a treatment plan. No medical services are provided.
      </p>
      <p>
        <strong>Potential code: CPT 90791</strong>
      </p>
      <h3>Scenario 2: Psychiatric Evaluation With Medical Services</h3>
      <p>
        A psychiatrist performs a psychiatric evaluation and also provides medical evaluation and
        decision-making in the same visit.
      </p>
      <p>
        <strong>Potential code: CPT 90792</strong>
      </p>
      <p>The note has to show the medical services. If it doesn&apos;t, the code is 90791.</p>
      <h3>Scenario 3: Telehealth Psychiatric Evaluation</h3>
      <p>
        A behavioral health provider does the evaluation by telehealth. The code still depends on
        the service performed, the provider&apos;s qualifications and the payer&apos;s telehealth
        rules, which have changed often. Check the payer&apos;s current policy, including its place
        of service and modifier requirements, before the claim goes out.
      </p>
      <h2>Medicare and Insurance Considerations</h2>
      <p>Don&apos;t assume every payer applies CPT the same way.</p>
      <p>
        Medicare recognizes both 90791 and 90792, subject to its coverage and provider rules, and
        the documentation has to support medical necessity. Medicaid rules vary by state, and
        commercial plans set their own policies on:
      </p>
      <ul className="list-bullet">
        <li value={1}>Provider eligibility</li>
        <li value={2}>
          Coverage and frequency (how many evaluations a patient can have in a period)
        </li>
        <li value={3}>Prior authorization</li>
        <li value={4}>Telehealth</li>
        <li value={5}>Modifiers and documentation</li>
        <li value={6}>Reimbursement</li>
      </ul>
      <p>
        Check the payer&apos;s current policy before you bill, and save what you found with the
        claim.
      </p>
      <h2>Common CPT 90791 and 90792 Billing Mistakes</h2>
      <h3>1. Choosing the Code Without Reviewing the Documentation</h3>
      <p>
        Choosing 90792 because the provider is a psychiatrist is a common error. The note has to
        show the medical services.
      </p>
      <h3>2. Billing Both Codes Inappropriately</h3>
      <p>
        Billing 90791 and 90792 for the same evaluation is a duplicate. One evaluation gets one
        code.
      </p>
      <h3>3. Ignoring Payer-Specific Rules</h3>
      <p>
        A CPT code&apos;s definition doesn&apos;t mean every payer handles coverage, eligibility and
        payment the same way.
      </p>
      <h3>4. Insufficient Documentation</h3>
      <p>
        The note has to support the evaluation, medical necessity, the diagnosis, the treatment plan
        and, for 90792, the medical services.
      </p>
      <h3>5. Incorrectly Reporting Additional Services</h3>
      <p>
        Medicare&apos;s NCCI policy treats psychotherapy as including continuing psychiatric
        evaluation, so 90791 and 90792 are not separately reportable with individual, group, family,
        crisis or other psychotherapy codes on the same date of service. An E/M code on the same
        date is also an edit.
      </p>
      <h2>Documentation Checklist Before You Bill</h2>
      <ul className="list-bullet">
        <li value={1}>
          Who performed the evaluation, and is that provider enrolled with the payer for this
          service?
        </li>
        <li value={2}>
          Does the note have a history, a mental status exam, a diagnostic impression and a plan?
        </li>
        <li value={3}>
          For 90792: does it show the medical work (medications, medical conditions, medical
          decision-making)?
        </li>
        <li value={4}>
          Is there a psychotherapy or E/M code on the same date for this patient? If so, fix it
          before submitting.
        </li>
        <li value={5}>Does the diagnosis code match the documented condition?</li>
        <li value={6}>
          Telehealth: are the place of service and modifier what this payer asks for?
        </li>
      </ul>
      <h2>Best Practices for Accurate Psychiatric Billing</h2>
      <h3>Match the CPT code to the actual service.</h3>
      <p>Decide whether the evaluation included medical services before choosing 90791 or 90792.</p>
      <h3>Review documentation before claim submission.</h3>
      <p>
        The record should support the code, the diagnosis, medical necessity and the services
        provided.
      </p>
      <h3>Verify payer requirements.</h3>
      <p>
        Check Medicare, Medicaid and commercial payer policies for provider eligibility,
        authorization, telehealth and other requirements.
      </p>
      <h3>Use accurate diagnosis coding.</h3>
      <p>
        The diagnosis should match the patient&apos;s documented condition and the reason for the
        visit.
      </p>
      <h3>Monitor denials.</h3>
      <p>
        Sort denied psychiatric claims by reason to find what keeps repeating: coding,
        documentation, eligibility or authorization. Our post on{" "}
        <Link href="/behavioral-health-billing-stop-losing-30-to-denials/">
          behavioral health denials
        </Link>{" "}
        covers the common ones.
      </p>
      <h3>Perform regular billing audits.</h3>
      <p>
        A periodic review of a sample of claims finds undercoding, overcoding and missing
        documentation before they become a pattern.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. For behavioral
        health practices it codes evaluations and psychotherapy from the provider&apos;s notes,
        checks them against payer edits before submission, and works the denials that come back. Our{" "}
        <Link href="/specialties/behavioral-health-billing/">behavioral health billing</Link> page
        has a tool to &quot;Find the psychotherapy code&quot; for a session. If you&apos;d like a
        second look at your claims, start with a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is the difference between CPT 90791 and 90792?</h3>
      <p>
        CPT 90791 describes a psychiatric diagnostic evaluation without medical services, while CPT
        90792 describes a psychiatric diagnostic evaluation with medical services.
      </p>
      <h3>Can CPT 90791 be used by a psychiatrist?</h3>
      <p>
        Yes, a psychiatrist may report 90791 when the service meets the code requirements and no
        medical services are included, but provider eligibility and payer-specific rules should
        always be verified.
      </p>
      <h3>Who can bill CPT 90792?</h3>
      <p>
        {
          'Providers who perform a psychiatric diagnostic evaluation that includes medical services. Because NCCI defines 90792 as an evaluation "with medical E&M," it is billed by clinicians licensed to provide medical services, such as psychiatrists and, where state scope of practice and the payer allow, psychiatric nurse practitioners and physician assistants. Psychologists, counselors and social workers use 90791. Exact eligibility varies by payer.'
        }
      </p>
      <h3>Can CPT 90791 and 90792 be billed on the same day?</h3>
      <p>
        They generally should not both be reported for the same psychiatric diagnostic evaluation.
        Separate services must meet coding and payer requirements before multiple codes are
        submitted. Under Medicare&apos;s NCCI policy, the same practitioner does not report either
        code with an E/M code or a psychotherapy code on the same date of service.
      </p>
      <h3>Are CPT 90791 and 90792 covered by Medicare?</h3>
      <p>
        Medicare recognizes both codes for psychiatric diagnostic evaluations, subject to its
        coverage, provider, documentation and billing requirements.
      </p>
      <h3>Can 90791 and 90792 be billed through telehealth?</h3>
      <p>
        Telehealth availability depends on current Medicare, Medicaid and commercial payer policies,
        as well as provider and service requirements. Always verify the payer&apos;s current
        telehealth rules before submitting a claim.
      </p>
      <h3>How can medical billing errors involving 90791 and 90792 be prevented?</h3>
      <p>
        Use the CPT code that reflects the service performed, keep complete documentation, verify
        payer-specific requirements, check provider eligibility, and review claims and denials
        regularly.
      </p>
    </>
  );
}
