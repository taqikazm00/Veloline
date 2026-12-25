import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "what-is-eob-in-medical-billing",
  title: "What Is an EOB in Medical Billing? How to Read One",
  seoTitle: "What Is an EOB in Medical Billing? How to Read One",
  description:
    "What is an EOB in medical billing? The payer's statement of what it allowed, paid and left to the patient, and what your practice should check on each one.",
  publishedAt: "2024-11-12T16:54:18.000Z",
  modifiedAt: "2026-10-15T19:58:32.049Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Payment posting",
    text: "ERAs and EOBs posted accurately, with underpayments flagged.",
    href: "/services/payment-posting/",
  },
  faqs: [
    { q: "What does EOB stand for?", a: "EOB stands for Explanation of Benefits." },
    {
      q: "How often are EOBs sent?",
      a: "Patients receive an EOB for each claim their plan processes, usually within a few weeks of the visit. Original Medicare works differently: it sends a Medicare Summary Notice every four months covering the services received in that period. Practices receive a remittance with each payment.",
    },
    {
      q: "Is an EOB the same as a bill?",
      a: "No. An EOB is a summary of how a claim was processed. A bill, from the provider, says what is owed and when.",
    },
    {
      q: "Can a claim on an EOB be appealed?",
      a: "Yes. If a claim was denied incorrectly, the patient or the provider can appeal the decision to the plan.",
    },
    {
      q: "Should EOBs be kept?",
      a: "Yes. Keep them for reference, especially for tax purposes, appeals or resolving billing disputes.",
    },
    {
      q: "How can the codes on an EOB be understood?",
      a: "The service codes are CPT or HCPCS codes, and the reason codes are standard published lists. A patient can ask the provider's office or the plan to explain a specific code.",
    },
    {
      q: "What should be done if there's an error on an EOB?",
      a: "Contact the insurance company to report it. If the error is in what your practice billed, such as a wrong code or date, correct the claim.",
    },
    {
      q: "What happens if the patient responsibility amount isn't paid?",
      a: "Unpaid balances may go to collections, which in some cases can affect the patient's credit score.",
    },
    {
      q: "What is the allowed amount in an EOB?",
      a: "The allowed amount is the most the plan recognizes for a specific covered service. It includes both what the insurance company pays and the patient's share.",
    },
    {
      q: "Can EOBs be viewed online?",
      a: "Many insurance companies offer online portals where patients and providers can view EOBs and remittances.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        An EOB (explanation of benefits) is a health plan&apos;s statement of how it processed a
        claim: the services billed, the amount the plan allows for each, what the plan paid and what
        the patient owes. It is not a bill. The patient gets one for each processed claim, and your
        practice gets the same information as a remittance, usually electronic (an{" "}
        <Link href="/what-is-era-in-medical-billing/">ERA</Link>) and sometimes on paper.
      </p>
      <p>
        For a practice, the EOB matters twice: your billing team posts payments from it, and your
        patients read theirs and call you with questions.
      </p>
      <h2>What is an EOB?</h2>
      <p>
        An Explanation of Benefits (EOB) is a statement a health plan sends after it processes a
        claim. It shows what was billed, what the plan allows for each service, what the plan paid,
        and what the patient is responsible for. It explains how the claim was processed; the bill
        itself comes from the provider.
      </p>
      <p>
        Two documents go by the name. The patient&apos;s EOB is mailed or posted on the plan&apos;s
        portal, one per claim. The provider&apos;s version, the remittance advice, lists every claim
        in a payment. Most payers send it electronically as an ERA; those that don&apos;t send a
        paper or PDF remittance, which billing teams also call an EOB.
      </p>
      <h2>Purpose of an EOB</h2>
      <p>An EOB shows, claim by claim:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Services received:</strong> which services the plan processed, and for which
          dates.
        </li>
        <li value={2}>
          <strong>Claim processing:</strong> whether each line was paid as billed, reduced or
          denied, and why.
        </li>
        <li value={3}>
          <strong>Patient responsibility:</strong> the deductible, coinsurance or copay the patient
          owes.
        </li>
        <li value={4}>
          <strong>Payments made:</strong> what the plan paid for each service.
        </li>
      </ul>
      <h2>Components of an EOB</h2>
      <p>Most EOBs carry the same sections:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Patient information:</strong> the patient&apos;s name and member ID or policy
          number.
        </li>
        <li value={2}>
          <strong>Claim number:</strong> the payer&apos;s reference for the claim, which you quote
          on any call or appeal.
        </li>
        <li value={3}>
          <strong>Provider information:</strong> the provider&apos;s name and address.
        </li>
        <li value={4}>
          <strong>Description of services:</strong> each service with its CPT or HCPCS code.
        </li>
        <li value={5}>
          <strong>Service dates:</strong> the date of each service.
        </li>
        <li value={6}>
          <strong>Allowed amount:</strong> the most the plan recognizes for each covered service.
          The insurer&apos;s payment and the patient&apos;s share (deductible, copay or coinsurance)
          together make up this amount.
        </li>
        <li value={7}>
          <strong>Amount paid by insurance:</strong> what the plan paid for each service.
        </li>
        <li value={8}>
          <strong>Patient responsibility:</strong> the total the patient owes, including deductible,
          coinsurance and other out-of-pocket costs.
        </li>
        <li value={9}>
          <strong>Contact details:</strong> where to call the plan with questions.
        </li>
        <li value={10}>
          <strong>Remarks:</strong> notes on the claim, including why a line was denied or reduced.
          On a provider&apos;s remittance these are codes: a group code (CO for a contractual
          obligation, PR for the patient&apos;s share) paired with a claim adjustment reason code
          (CARC), and sometimes a remark code (RARC) with more detail.
        </li>
      </ul>
      <p>
        Here is how the figures fit together. For example, if your practice bills $200 for a visit,
        the plan allows $120, and the patient has met the deductible and owes 20% coinsurance, the
        plan pays $96, the patient owes $24, and the remaining $80 shows as a contractual adjustment
        (CO-45: the charge was more than the payer allows). An in-network practice writes that $80
        off; it can&apos;t bill it to the patient. The{" "}
        <Link href="/what-is-allowed-amount-in-medical-billing/">allowed amount post</Link> explains
        how that figure is set.
      </p>
      <h2>Navigating Your EOB</h2>
      <p>
        Whether it is your billing team posting a remittance or a patient reading theirs, the same
        questions apply. Before you post an EOB, check:
      </p>
      <ol className="list-number">
        <li value={1}>
          <strong>It is on the right claim.</strong> Patient, date of service, claim number and each
          line match what you billed.
        </li>
        <li value={2}>
          <strong>The allowed amount matches your contract.</strong> Compare it with your contracted
          rate or fee schedule for that code. If it is lower, that is an underpayment to follow up
          with the payer, not an adjustment to write off.
        </li>
        <li value={3}>
          <strong>Every zero-paid line is worked.</strong> A line paid at $0 is a denial. If it is
          simply posted, nobody works it. Send it to{" "}
          <Link href="/services/denial-management/">denial management</Link> with its reason code.
        </li>
        <li value={4}>
          <strong>The patient&apos;s share is posted as the EOB states it.</strong> Bill the patient
          only the PR amounts. A CO amount is never the patient&apos;s to pay.
        </li>
        <li value={5}>
          <strong>The payment total matches your bank deposit.</strong> If the two don&apos;t agree,
          find out why before the month closes.
        </li>
        <li value={6}>
          <strong>A copy is kept.</strong> You will need it for appeals, patient questions and
          audits.
        </li>
      </ol>
      <p>
        The common mistakes are the reverse: underpayments adjusted off, denials posted and
        forgotten, and patients billed for amounts their plan says they don&apos;t owe.
      </p>
      <p>
        When a patient calls about their EOB, the useful answers are short. The EOB is not a bill;
        your statement is, and it carries the due date. The patient&apos;s share on your statement
        should match the EOB. If the plan denied something the patient thinks is covered, they can
        appeal to the plan, and your office can often help by correcting and resubmitting or
        appealing the claim.
      </p>
      <h2>How EOBs Impact Patients and Providers</h2>
      <p>
        For patients, the EOB shows what their plan covered and what to expect on your bill. When
        the two match, they have fewer reasons to call or dispute.
      </p>
      <p>
        For your practice, the EOB is the record of what each payer actually paid. Read across many
        EOBs, it shows patterns: one payer reducing a code below contract, one reason code that
        keeps coming back, one provider&apos;s claims denied more often. Fixing those causes is how
        billing problems stop repeating.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What does EOB stand for?</h3>
      <p>EOB stands for Explanation of Benefits.</p>
      <h3>How often are EOBs sent?</h3>
      <p>
        Patients receive an EOB for each claim their plan processes, usually within a few weeks of
        the visit. Original Medicare works differently: it sends a{" "}
        <a
          href="https://www.medicare.gov/basics/forms-publications-mailings/mailings/costs-and-coverage/medicare-summary-notice"
          rel="noopener"
        >
          Medicare Summary Notice
        </a>{" "}
        every four months covering the services received in that period. Practices receive a
        remittance with each payment.
      </p>
      <h3>Is an EOB the same as a bill?</h3>
      <p>
        No. An EOB is a summary of how a claim was processed. A bill, from the provider, says what
        is owed and when.
      </p>
      <h3>Can a claim on an EOB be appealed?</h3>
      <p>
        Yes. If a claim was denied incorrectly, the patient or the provider can appeal the decision
        to the plan.
      </p>
      <h3>Should EOBs be kept?</h3>
      <p>
        Yes. Keep them for reference, especially for tax purposes, appeals or resolving billing
        disputes.
      </p>
      <h3>How can the codes on an EOB be understood?</h3>
      <p>
        The service codes are CPT or HCPCS codes, and the reason codes are standard published lists.
        A patient can ask the provider&apos;s office or the plan to explain a specific code.
      </p>
      <h3>What should be done if there&apos;s an error on an EOB?</h3>
      <p>
        Contact the insurance company to report it. If the error is in what your practice billed,
        such as a wrong code or date, correct the claim.
      </p>
      <h3>What happens if the patient responsibility amount isn&apos;t paid?</h3>
      <p>
        Unpaid balances may go to collections, which in some cases can affect the patient&apos;s
        credit score.
      </p>
      <h3>What is the allowed amount in an EOB?</h3>
      <p>
        The allowed amount is the most the plan recognizes for a specific covered service. It
        includes both what the insurance company pays and the patient&apos;s share.
      </p>
      <h3>Can EOBs be viewed online?</h3>
      <p>
        Many insurance companies offer online portals where patients and providers can view EOBs and
        remittances.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD&apos;s <Link href="/services/payment-posting/">payment posting</Link> service
        posts ERAs and paper EOBs to the claims they pay, checks each payment against what your
        contract allows, and sends denied lines to be worked. The page&apos;s tool, &quot;A
        remittance, explained&quot;, walks through one remittance line by line. To have someone look
        at your own remittances, book a <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
    </>
  );
}
