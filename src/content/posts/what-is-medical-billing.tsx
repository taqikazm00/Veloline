import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "what-is-medical-billing",
  title: "What Is Medical Billing? A Step-by-Step Guide for Practices",
  seoTitle: "What Is Medical Billing? A Step-by-Step Guide for Practices",
  description:
    "What is medical billing? How a practice turns a visit into a claim and the claim into payment, step by step, with what goes wrong and what to check.",
  publishedAt: "2026-05-18T14:12:26.000Z",
  modifiedAt: "2026-10-29T11:09:30.920Z",
  showUpdated: true,
  faqs: [
    {
      q: "What is medical billing?",
      a: "Medical billing is the process of creating, submitting and following up on insurance claims to get paid for healthcare services, and billing patients for their share.",
    },
    {
      q: "Why is medical billing important?",
      a: "Because payers pay only for correct, timely claims, and the ones that aren't paid have to be followed up or the revenue is lost.",
    },
    {
      q: "What is the difference between medical billing and coding?",
      a: "Medical coding converts healthcare documentation into codes, while medical billing uses those codes to submit claims and collect payments.",
    },
    {
      q: "Why are claims denied?",
      a: "Common reasons include coding errors, missing documentation, insurance eligibility issues and authorization problems.",
    },
    {
      q: "Should healthcare providers outsource medical billing?",
      a: "Many do, to get billing expertise without hiring and to free staff time. Whether it suits your practice depends on your volume, your staff and what your current process costs.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Medical billing is how your practice turns a patient visit into payment. After the visit, it
        is billed to the patient&apos;s insurance as a claim, the claim is followed until the payer
        pays or denies it, and the patient is billed for whatever their plan says they owe.
      </p>
      <p>
        Most of the work is in the details: the right patient and insurance information, the right
        codes, the payer&apos;s rules and deadlines, and someone following up on every claim that
        isn&apos;t paid as expected.
      </p>
      <h2>What Is Medical Billing?</h2>
      <p>
        Medical billing is the process of creating claims for the care your practice provides,
        submitting them to health insurers (payers), following them until they are paid, and billing
        patients for the balance.
      </p>
      <p>
        A claim is the bill sent to the payer. It says who the patient is, who treated them, what
        was done (as procedure codes), why (as diagnosis codes) and what you charge. Physician
        practices use the professional claim, the{" "}
        <Link href="/hcfa-form-cms-1500-guide/">CMS-1500</Link> on paper or its electronic
        equivalent, the X12 837P. Hospitals and other facilities use the institutional claim, the
        UB-04 or 837I.
      </p>
      <h2>Why Is Medical Billing Important?</h2>
      <p>
        A payer pays your practice only for a claim that is correct, complete and on time. A claim
        with a wrong member ID is rejected. A claim with a code the documentation doesn&apos;t
        support may be denied, or paid and later taken back in an audit. A claim filed after the
        payer&apos;s deadline isn&apos;t paid at all. Small errors, repeated across hundreds of
        claims, add up to real money.
      </p>
      <h2>How the Medical Billing Process Works</h2>
      <p>
        Here is one visit followed through, as an example: an established patient comes in for a
        follow-up on their blood pressure.
      </p>
      <h3>1. Patient Registration</h3>
      <p>When the patient books, the front desk collects or confirms:</p>
      <ul className="list-bullet">
        <li value={1}>name, date of birth and address</li>
        <li value={2}>insurance company, member ID and the policyholder&apos;s details</li>
        <li value={3}>a referral, if the plan requires one</li>
      </ul>
      <p>A typo here can get the claim rejected before a payer even looks at it.</p>
      <h3>2. Insurance Verification</h3>
      <p>Before the visit, staff confirm with the payer that the coverage is active, and check:</p>
      <ul className="list-bullet">
        <li value={1}>the deductible and how much of it is met</li>
        <li value={2}>the copay or coinsurance</li>
        <li value={3}>whether the service needs prior authorization</li>
      </ul>
      <p>This is also the moment to tell the patient what they are likely to owe.</p>
      <h3>3. Medical Coding</h3>
      <p>After the visit, the documentation is turned into codes:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>ICD-10-CM</strong> codes for the diagnosis: in our example, I10, essential
          (primary) hypertension.
        </li>
        <li value={2}>
          <strong>CPT</strong> codes for what was done: here, 99213, an office visit for an
          established patient at a low level of medical decision making (or at least 20 minutes of
          total time).
        </li>
        <li value={3}>
          <strong>HCPCS Level II</strong> codes for supplies, drugs and some services that CPT
          doesn&apos;t cover.
        </li>
      </ul>
      <p>
        The codes must match what the note supports.{" "}
        <Link href="/what-is-medical-coding/">What is medical coding</Link> explains the code sets
        in more detail.
      </p>
      <h3>4. Claim Creation</h3>
      <p>
        The codes, your charge for each, and the patient and insurance details are assembled into a
        claim, along with the provider&apos;s NPI and the place of service.
      </p>
      <h3>5. Claim Submission</h3>
      <p>
        The claim goes electronically to a clearinghouse, which checks it for errors and passes it
        to the payer. Every payer has a filing deadline: for Medicare, claims must be filed{" "}
        <a
          href="https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-C/section-424.44"
          rel="noopener"
        >
          within 12 months of the date of service
        </a>
        , and many commercial payers allow less. The{" "}
        <Link href="/services/claims-submission/">claims submission</Link> page follows a claim
        through each step in &quot;A claim&apos;s journey, stop by stop&quot;.
      </p>
      <h3>6. Claim Adjudication</h3>
      <p>
        The payer decides what to pay, based on the patient&apos;s coverage, your contract and its
        own rules. It sends back a remittance (an electronic ERA or a paper EOB) showing, line by
        line, what it allowed, what it paid, and what the patient owes.
      </p>
      <h3>7. Payment Posting</h3>
      <p>
        The payment is recorded against the claim. For example, if you bill $200, the plan allows
        $120 and the patient owes 20% coinsurance, the plan pays $96, the patient owes $24, and the
        remaining $80 is written off as a contractual adjustment. Posting is also where you check
        that the payer paid what your contract says.
      </p>
      <h3>8. Denial Management</h3>
      <p>
        Denied claims are reviewed, then corrected and resubmitted or appealed, depending on the
        payer and the reason for the denial. The difference matters:
      </p>
      <ul className="list-bullet">
        <li value={1}>
          A <strong>rejection</strong> means the claim couldn&apos;t be processed, usually for a
          data error. Fix it and send it again.
        </li>
        <li value={2}>
          A <strong>denial</strong> means the payer processed the claim and refused to pay.
          Depending on the payer, that may need a corrected claim or a formal appeal. For Medicare,
          the first step is a{" "}
          <a
            href="https://www.cms.gov/medicare/appeals-grievances/fee-for-service/first-level-appeal-redetermination-medicare-contractor"
            rel="noopener"
          >
            redetermination
          </a>
          , requested within 120 days of receiving the decision.
        </li>
      </ul>
      <p>Either way, find the cause, or the next claim is denied for the same reason.</p>
      <h3>9. Patient Billing</h3>
      <p>
        Once the payer has paid, the patient is sent a statement for their share: in the example,
        $24. The amount should match what their EOB says they owe.
      </p>
      <h2>Common Medical Billing Challenges</h2>
      <h3>Claim Denials</h3>
      <p>
        Incorrect coding, missing documentation, eligibility problems and missing authorizations are
        among the common causes.
      </p>
      <h3>Delayed Payments</h3>
      <p>
        Claims sit unpaid when nobody follows up: no response from the payer, a request for records
        nobody answered, a claim lost between systems.
      </p>
      <h3>Changing Regulations</h3>
      <p>
        Code sets change every year, payer policies change through the year, and a process that was
        right last year may not be now.
      </p>
      <h3>Administrative Burden</h3>
      <p>
        Billing takes trained staff time every day, and it falls behind quickly when someone is out.
      </p>
      <h3>Accounts Receivable Issues</h3>
      <p>
        Unpaid claims get harder to collect as they age, and some pass the payer&apos;s deadline for
        appeal.
      </p>
      <h3>What to check this month</h3>
      <ol className="list-number">
        <li value={1}>Are any visits from last month still not billed?</li>
        <li value={2}>
          What were your top three denial reasons, and has anyone fixed their cause?
        </li>
        <li value={3}>How much of your A/R is more than 90 days old?</li>
        <li value={4}>Are payments compared with your contract rates, or posted as they arrive?</li>
      </ol>
      <h2>Medical Billing vs Medical Coding</h2>
      <p>
        Medical coding turns the documentation into standard codes. Medical billing uses those codes
        to create claims, submit them and collect payment. In a small practice one person often does
        both; they are still separate skills, and an error in either one costs you the claim.
      </p>
      <h2>Benefits of Outsourcing Medical Billing</h2>
      <p>
        Some practices keep billing in-house, others hand it to a billing company, and many do a
        mix: the front desk keeps registration and verification, and the company takes coding,
        claims, denials and follow-up. Outsourcing tends to make sense when billing keeps falling
        behind, when one person holds all the knowledge, or when denials and old A/R are growing and
        nobody has time to find out why. Compare the cost with what your current process costs you,
        including the claims that are never paid.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is medical billing?</h3>
      <p>
        Medical billing is the process of creating, submitting and following up on insurance claims
        to get paid for healthcare services, and billing patients for their share.
      </p>
      <h3>Why is medical billing important?</h3>
      <p>
        Because payers pay only for correct, timely claims, and the ones that aren&apos;t paid have
        to be followed up or the revenue is lost.
      </p>
      <h3>What is the difference between medical billing and coding?</h3>
      <p>
        Medical coding converts healthcare documentation into codes, while medical billing uses
        those codes to submit claims and collect payments.
      </p>
      <h3>Why are claims denied?</h3>
      <p>
        Common reasons include coding errors, missing documentation, insurance eligibility issues
        and authorization problems.
      </p>
      <h3>Should healthcare providers outsource medical billing?</h3>
      <p>
        Many do, to get billing expertise without hiring and to free staff time. Whether it suits
        your practice depends on your volume, your staff and what your current process costs.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. It handles each step
        above, from eligibility verification and coding to claims submission, payment posting,
        denial management, A/R follow-up and reporting, and the{" "}
        <Link href="/services/">services</Link> page shows each one. To see how your own billing is
        doing, start with a <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
    </>
  );
}
