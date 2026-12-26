import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "what-is-allowed-amount-in-medical-billing",
  title: "What Is the Allowed Amount in Medical Billing?",
  seoTitle: "What Is the Allowed Amount in Medical Billing?",
  description:
    "The allowed amount in medical billing is the most a plan pays for a service, patient share included. How it is split, an example, and how to check it.",
  publishedAt: "2024-06-05T13:07:40.000Z",
  modifiedAt: "2026-10-15T19:58:31.492Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Payment posting",
    text: "ERAs and EOBs posted accurately, with underpayments flagged.",
    href: "/services/payment-posting/",
  },
};

export default function Body() {
  return (
    <>
      <p>
        The allowed amount is the most a health plan will pay for a covered service, counting both
        the insurer&apos;s payment and what the patient owes. For in-network care it comes from your
        contract with the payer, and for Medicare from its fee schedule, not from what your practice
        charges. Whatever you bill above it, an in-network practice writes off.
      </p>
      <h2>What is the Allowed Amount?</h2>
      <p>
        The{" "}
        <a href="https://www.healthcare.gov/glossary/allowed-amount/" rel="noopener">
          allowed amount
        </a>
        , also known as the allowable charge or negotiated rate, is the maximum a health plan will
        pay for a specific covered service. For in-network care, it is set in the contract between
        the insurer and the provider. Government programs such as Medicare set it through their own
        fee schedules. The allowed amount covers the whole payment for the service: the insurer’s
        share plus whatever the patient owes in deductible, copay, or coinsurance.
      </p>
      <h2>Importance of the Allowed Amount</h2>
      <p>
        For your practice, the allowed amount is the number that matters, not your charge. It is
        what you can actually collect for a service, so it is what to budget on and what to check
        each payment against.
      </p>
      <p>
        It also sets the patient&apos;s bill. The deductible, copay and coinsurance are worked out
        from the allowed amount, so a patient balance calculated from your full charge will be
        wrong.
      </p>
      <h2>Factors Influencing the Allowed Amount</h2>
      <p>
        Several factors contribute to determining the allowed amount for a particular medical
        service. These include:
      </p>
      <ol className="list-number">
        <li value={1}>
          <strong>Insurance Plan Coverage:</strong> Different insurance plans offer varying levels
          of coverage for medical services. The allowed amount is influenced by the specific terms
          and provisions outlined in the patient’s insurance policy.
        </li>
        <li value={2}>
          <strong>Provider Contracts:</strong> Healthcare providers enter into contracts with
          insurance companies, establishing the rates at which services will be reimbursed. These
          negotiated rates, which often represent a discounted fee schedule, form the basis for the
          allowed amount.
        </li>
        <li value={3}>
          <strong>Fee Schedules:</strong> Insurance companies may maintain fee schedules that
          outline the maximum allowable charges for specific procedures. Providers are typically
          reimbursed based on these predefined rates, subject to contractual agreements.
        </li>
        <li value={4}>
          <strong>Geographic Location:</strong> Rates vary by region. Medicare adjusts its fee
          schedule by location, and providers in higher-cost areas may negotiate higher rates with
          commercial plans.
        </li>
      </ol>
      <h2>How the Allowed Amount Is Split</h2>
      <p>
        The allowed amount itself comes from the payer’s contract or fee schedule, not from the
        provider’s bill. Once it is set, several components determine who pays what: the billed
        amount, deductible, coinsurance, and copayments. Here’s a breakdown of the key elements:
      </p>
      <ol className="list-number">
        <li value={1}>
          <strong>Billed Amount:</strong> This represents the total charge for the medical service
          rendered by the healthcare provider. The payer compares it with the allowed amount and
          generally pays based on the lower of the two.
        </li>
        <li value={2}>
          <strong>Deductible:</strong> The deductible is the amount the patient must pay
          out-of-pocket before their insurance coverage begins. Once the deductible is met, the
          insurance company will typically cover a percentage of the remaining costs.
        </li>
        <li value={3}>
          <strong>Coinsurance:</strong> Coinsurance refers to the portion of the medical expenses
          the patient is responsible for paying after the deductible has been satisfied. It is
          usually expressed as a percentage, with the insurance company covering the remaining
          percentage.
        </li>
        <li value={4}>
          <strong>Copayments:</strong> Copayments are fixed amounts that patients must pay for
          certain services, such as office visits or prescription medications. These payments are
          separate from deductibles and coinsurance and are typically established in the insurance
          policy.
        </li>
      </ol>
      <p>
        The patient’s deductible, coinsurance, and copayments are worked out from the allowed
        amount, and the insurance company pays the rest of it. For example, if a provider bills
        $200, the allowed amount is $120, and the patient has met the deductible and owes 20%
        coinsurance, the patient pays $24, the insurer pays $96, and an in-network provider writes
        off the remaining $80 as a contractual adjustment.
      </p>
      <h3>Where You See It on a Remittance</h3>
      <p>
        The payer&apos;s remittance, an <Link href="/what-is-era-in-medical-billing/">ERA</Link> or
        an <Link href="/what-is-eob-in-medical-billing/">EOB</Link>, shows each step of that split
        as an adjustment with a reason code from the{" "}
        <a href="https://x12.org/codes/claim-adjustment-reason-codes" rel="noopener">
          X12 claim adjustment reason code list
        </a>
        . In the example above, the $80 write-off appears under code 45 (&quot;Charge exceeds fee
        schedule/maximum allowable or contracted/legislated fee arrangement&quot;) with group code
        CO, a contractual obligation the practice absorbs. The patient&apos;s share appears under
        group code PR (patient responsibility), with code 1 for a deductible, 2 for coinsurance or 3
        for a copay.
      </p>
      <h2>Billed Amount vs. Allowed Amount</h2>
      <p>
        It’s essential to distinguish between the billed amount and the allowed amount, as they
        serve distinct purposes in the medical billing process:
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Billed Amount:</strong> This is the total charge submitted by the healthcare
          provider for the services rendered. It reflects the standard rates for the services
          provided without consideration for insurance contracts or negotiated rates.
        </li>
        <li value={2}>
          <strong>Allowed Amount:</strong> The allowed amount, on the other hand, represents the
          maximum reimbursement the insurance company will provide for the covered services. It is
          determined based on contractual agreements between the insurer and the healthcare
          provider, often resulting in a discounted rate from the billed amount.
        </li>
      </ul>
      <h2>Implications for Patients</h2>
      <p>
        In-network providers agree not to bill patients for more than the allowed amount, so the
        patient owes only the deductible, coinsurance, or copayment. With an out-of-network
        provider, if the billed amount exceeds the allowed amount, patients may be responsible for
        paying the difference out-of-pocket (
        <a href="https://www.healthcare.gov/glossary/balance-billing/" rel="noopener">
          balance billing
        </a>
        ) on top of any deductibles, coinsurance, or copayments, although the federal{" "}
        <a href="https://www.cms.gov/nosurprises" rel="noopener">
          No Surprises Act
        </a>{" "}
        protects patients from balance bills for most emergency care and for certain out-of-network
        care at in-network facilities.
      </p>
      <p>
        For your front desk, that means a patient&apos;s estimate should start from the allowed
        amount for their plan, and an in-network patient should never be billed the difference
        between your charge and the allowed amount.
      </p>
      <h2>Implications for Healthcare Providers</h2>
      <p>
        A payer can pay less than your contract allows, by mistake or after a fee schedule change,
        and the remittance won&apos;t say so. If the difference is written off as a contractual
        adjustment, nobody notices. Common slips:
      </p>
      <ul className="list-bullet">
        <li value={1}>
          Posting every adjustment as contractual without checking the allowed amount against the
          contract.
        </li>
        <li value={2}>Billing the patient for the write-off on an in-network claim.</li>
        <li value={3}>
          Calculating the patient&apos;s share from the charge rather than the allowed amount.
        </li>
        <li value={4}>
          Not loading updated fee schedules into the billing system when contracts renew.
        </li>
      </ul>
      <p>A short checklist for your billing team:</p>
      <ul className="list-bullet">
        <li value={1}>
          Keep each major payer&apos;s fee schedule for your common codes in your billing system.
        </li>
        <li value={2}>
          When posting, compare the allowed amount on the remittance with the contracted rate.
        </li>
        <li value={3}>Send underpaid lines back to the payer, with the contract as support.</li>
        <li value={4}>
          Look for underpayments that repeat for one payer or one code; they usually have one cause.
        </li>
      </ul>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. Its{" "}
        <Link href="/services/payment-posting/">payment posting service</Link> posts each ERA and
        EOB to its claim and compares what was paid with what your contract or fee schedule allows;
        the page&apos;s tool, &quot;A remittance, explained&quot;, walks through each line. To have
        your own payments looked at, book a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
    </>
  );
}
