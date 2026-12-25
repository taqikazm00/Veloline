import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "what-is-era-in-medical-billing",
  title: "What Is ERA in Medical Billing? The 835 Remittance Explained",
  seoTitle: "What Is ERA in Medical Billing? The 835 Remittance Explained",
  description:
    "What is ERA in medical billing? The payer's electronic remittance (X12 835) explaining each payment, how it is posted, and how to set ERAs up.",
  publishedAt: "2024-05-21T10:18:44.000Z",
  modifiedAt: "2026-10-15T19:58:32.106Z",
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
        An ERA (electronic remittance advice) is the payer&apos;s electronic explanation of a
        payment: which claims it covers, what was paid on each line, and a code for every amount
        that differs from what you billed. It is the electronic version of the paper remittance,
        sent in the HIPAA-standard X12 835 format, so your billing system can post it automatically
        instead of someone keying it in by hand.
      </p>
      <p>
        If your practice is still posting paper remittances from payers that offer ERAs, you are
        doing slower, more error-prone work than you need to.
      </p>
      <h2>Understanding ERA: An Overview</h2>
      <p>
        ERA stands for Electronic Remittance Advice: a payer&apos;s explanation of a payment, sent
        to the provider as an electronic file. It lists each claim in the payment, what was paid,
        and every adjustment, with the reason for it.
      </p>
      <p>
        The ERA replaces the traditional paper remittance advice, often called the provider&apos;s
        Explanation of Benefits (EOB), with a standard electronic format (the X12 835 transaction).
        Most hospitals and practices now receive ERAs. The patient-facing{" "}
        <Link href="/what-is-eob-in-medical-billing/">EOB</Link> is a different document: it goes to
        the patient and covers one claim.
      </p>
      <h2>What is Included in an ERA?</h2>
      <p>An ERA carries what you need to post and reconcile each payment:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Claim details:</strong> patient, service dates and the services paid.
        </li>
        <li value={2}>
          <strong>Payment details:</strong> the amount paid on each line, and the payment&apos;s
          total.
        </li>
        <li value={3}>
          <strong>Adjustment codes:</strong> a group code showing who is responsible for each
          adjustment (for example, CO for contractual obligation, PR for patient responsibility),
          paired with a Claim Adjustment Reason Code (CARC) explaining why the amount was denied,
          reduced or adjusted.
        </li>
        <li value={4}>
          <strong>Remark codes:</strong> Remittance Advice Remark Codes (RARCs) that add detail to
          an adjustment, so you know what to fix.
        </li>
      </ul>
      <p>
        For example, a line that reads CO-45 means the charge was more than the payer allows, and
        the difference is written off. A line that reads PR-1 is the patient&apos;s deductible,
        which you bill to the patient. The codes are{" "}
        <a href="https://x12.org/codes/claim-adjustment-reason-codes" rel="noopener">
          published lists
        </a>
        , and reading them correctly is most of what accurate posting comes down to.
      </p>
      <h2>The ERA Process: From Submission to Reconciliation</h2>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Claim submission:</strong> your practice submits claims electronically in the
          standard format.
        </li>
        <li value={2}>
          <strong>Payer processing:</strong> the payer decides what to pay, based on your contract,
          the patient&apos;s coverage and its own rules.
        </li>
        <li value={3}>
          <strong>ERA generation and transmission:</strong> the payer sends the ERA, usually through
          your clearinghouse.
        </li>
        <li value={4}>
          <strong>ERA receipt and posting:</strong> your billing system posts the payments and
          adjustments to each patient&apos;s account.
        </li>
        <li value={5}>
          <strong>Reconciliation and follow-up:</strong> your team matches the ERA to the bank
          deposit, and works the denials, underpayments and adjustments that need attention. This is
          the step that is most often skipped.
        </li>
      </ul>
      <p>
        Auto-posting is not the end of the job. A system will happily post a zero-paid line as a
        closed claim, or an underpayment as a normal contractual adjustment. Someone still has to
        read what was posted.
      </p>
      <h2>The Benefits of ERAs in Medical Billing</h2>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Accuracy:</strong> payments post from the payer&apos;s own data, so there is no
          retyping and fewer keying errors.
        </li>
        <li value={2}>
          <strong>Faster posting:</strong> ERAs speed up posting. Paired with electronic funds
          transfer (EFT), the money also arrives sooner than a paper check.
        </li>
        <li value={3}>
          <strong>Searchable records:</strong> every payment is on file electronically, which makes
          reporting and finding a payment easier.
        </li>
        <li value={4}>
          <strong>Lower administrative cost:</strong> less paper to open, scan and key.
        </li>
        <li value={5}>
          <strong>Clearer denials:</strong> each denied or reduced line arrives with its reason
          code, so it can go straight to{" "}
          <Link href="/services/denial-management/">denial management</Link>.
        </li>
      </ul>
      <h2>Challenges and Solutions for Implementing ERA</h2>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Integration with existing systems.</strong> Your practice management system has to
          accept and post 835 files, and map the payer&apos;s codes correctly. <em>Solution:</em>{" "}
          confirm with your software vendor and clearinghouse that ERAs from each payer post
          correctly, and test with a few payments before switching over.
        </li>
        <li value={2}>
          <strong>Data security and compliance.</strong> ERAs carry patient information, so they
          fall under HIPAA. <em>Solution:</em> limit who can access remittance files, receive them
          only through secure channels, and include them in your HIPAA risk analysis and staff
          training.
        </li>
        <li value={3}>
          <strong>Training and adaptation.</strong> Staff used to paper need to learn to read the
          codes and to review what auto-posting did. <em>Solution:</em> train posting staff on the
          common group codes and CARCs, and have someone review zero-paid and reduced lines every
          week.
        </li>
      </ul>
      <h2>Setting Up ERAs: A Checklist</h2>
      <ol className="list-number">
        <li value={1}>
          <strong>List your payers</strong> and note which send ERAs and which still send paper.
        </li>
        <li value={2}>
          <strong>Enroll for ERA with each payer</strong>, usually through your clearinghouse or the
          payer&apos;s portal. For Medicare, ERA enrollment goes through your Medicare
          Administrative Contractor (MAC).
        </li>
        <li value={3}>
          <strong>Enroll for EFT at the same time.</strong> For Medicare that is the{" "}
          <a
            href="https://www.cms.gov/medicare/cms-forms/cms-forms/downloads/cms588.pdf"
            rel="noopener"
          >
            CMS-588 form
          </a>
          .{" "}
          <a
            href="https://www.cms.gov/about-cms/what-we-do/administrative-simplification/operating-rules/eft-remittance-advice"
            rel="noopener"
          >
            CMS encourages providers
          </a>{" "}
          to enroll for both EFT and ERA with each health plan.
        </li>
        <li value={4}>
          <strong>Match each deposit to its ERA.</strong> The EFT carries a trace number that should
          be the same as the one in its ERA (
          <a
            href="https://www.cms.gov/about-cms/what-we-do/administrative-simplification/operating-rules/eft-remittance-advice"
            rel="noopener"
          >
            CMS
          </a>{" "}
          calls this reassociation). A deposit with no ERA, or an ERA with no deposit, needs a call
          to the payer.
        </li>
        <li value={5}>
          <strong>Review what auto-posting did.</strong> Zero-paid lines, reductions below your
          contract rate and unfamiliar codes all need a person.
        </li>
      </ol>
      <h2>The Future of ERA and Medical Billing</h2>
      <p>
        More payers and more practice systems will automate the steps around the ERA: matching
        payments, flagging underpayments and sorting denials by cause. Whatever the tools, the
        ERA&apos;s codes stay the standard lists, and someone still has to decide what to do about
        the lines that weren&apos;t paid as expected.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD&apos;s <Link href="/services/payment-posting/">payment posting</Link> service
        posts ERAs and paper EOBs to the claims they pay, checks each payment against what your
        contract allows, and reconciles what was posted with your deposits. The page&apos;s tool,
        &quot;A remittance, explained&quot;, takes one remittance apart line by line. If your
        payments and deposits don&apos;t agree, start with a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
    </>
  );
}
