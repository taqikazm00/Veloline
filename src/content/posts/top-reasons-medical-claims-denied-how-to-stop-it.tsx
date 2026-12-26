import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "top-reasons-medical-claims-denied-how-to-stop-it",
  title: "Why Medical Claims Get Denied, and How to Stop Each One",
  seoTitle: "Why Medical Claims Get Denied, and How to Stop Each One",
  description:
    "Why medical claims get denied: the common causes, the CARC code each shows on your remittance, and how to fix each one before the claim goes out.",
  publishedAt: "2026-07-26T13:41:01.000Z",
  modifiedAt: "2026-10-15T19:58:32.741Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Denial management",
    text: "Every denial traced to its cause, corrected or appealed, and stopped from repeating.",
    href: "/services/denial-management/",
  },
  faqs: [
    {
      q: "What is the most common reason medical claims get denied?",
      a: "It differs by practice and payer mix, but missing or incorrect information (CO-16), coverage and patient-detail problems (CO-27, CO-31) and coding mismatches (CO-11, CO-4) are among the most common. Your own remittances will tell you which ones lead for you.",
    },
    {
      q: "What's the difference between a denied claim and a rejected claim?",
      a: "A rejected claim failed the clearinghouse or payer checks before processing, usually for missing or invalid data, so it is corrected and sent again. A denied claim was processed and the payer refused to pay it, so it needs a correction, a reconsideration or an appeal.",
    },
    {
      q: "How long do I have to appeal a denied claim?",
      a: "It depends on the payer. For Medicare, the first appeal (a redetermination) must be filed within 120 days of receiving the initial determination. Commercial payers set their own limits, commonly between 30 and 180 days, in their contracts and provider manuals.",
    },
    {
      q: "Should every denial be appealed?",
      a: "No. A denial that was correct, such as a true duplicate or a service that really was bundled, should be closed, not appealed. Appeal when the record supports the claim, and fix the claim when the error was yours.",
    },
    {
      q: "How often should my practice review its denials?",
      a: "Look at new denials every week so none miss an appeal deadline, and review the trend by reason code and payer every month. That monthly review is where repeat causes show up.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Medical claims get denied for a short list of recurring reasons: the patient&apos;s coverage
        or details don&apos;t match the payer&apos;s records, the claim is missing information, it
        was sent twice or too late, the codes don&apos;t fit together, or the payer wanted proof of
        medical necessity or an authorization the claim can&apos;t show. Each denial arrives on your
        remittance with a code that names the cause. Fix the step that produced it, and that denial
        stops coming back.
      </p>
      <p>
        It is not a small problem. In a{" "}
        <a
          href="https://www.premierinc.com/newsroom/blog/trend-alert-private-payers-retain-profits-by-refusing-or-delaying-legitimate-medical-claims"
          rel="noopener"
        >
          2024 Premier survey of hospitals and health systems
        </a>
        , nearly 15% of claims sent to private payers were denied on first submission, and more than
        half of those denials were later overturned and paid. That second number matters: many
        denials are money you are owed, and you only collect it if someone works them.
      </p>
      <h2>How to read a denial on your remittance</h2>
      <p>Every denied line on an electronic remittance (the 835, or ERA) carries three pieces:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>A group code</strong> that says who owes the amount: CO (contractual obligation,
          so the practice can&apos;t bill the patient), PR (patient responsibility), OA (other
          adjustment) or PI (payer-initiated reduction).
        </li>
        <li value={2}>
          <strong>A Claim Adjustment Reason Code (CARC)</strong>, a number from the national list
          kept by{" "}
          <a href="https://x12.org/codes/claim-adjustment-reason-codes" rel="noopener">
            X12
          </a>
          , that says why the line wasn&apos;t paid.
        </li>
        <li value={3}>
          <strong>Often a Remittance Advice Remark Code (RARC)</strong> that adds the detail, such
          as which piece of information was missing.
        </li>
      </ul>
      <p>
        So &quot;CO-16&quot; means a contractual adjustment for reason 16. The group code in front
        can change with the payer and the situation. The number tells you the cause.
      </p>
      <h2>The common denials, code by code</h2>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Code</p>
              </th>
              <th scope="col">
                <p>What the payer is saying</p>
              </th>
              <th scope="col">
                <p>Where it usually starts</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>CO-16</p>
              </td>
              <td>
                <p>Information missing or a billing error</p>
              </td>
              <td>
                <p>Registration, charge entry</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CO-27, CO-26, CO-31</p>
              </td>
              <td>
                <p>Not covered on that date, or patient not found</p>
              </td>
              <td>
                <p>Eligibility</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>OA-18</p>
              </td>
              <td>
                <p>Exact duplicate claim</p>
              </td>
              <td>
                <p>Resubmitting without checking status</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CO-29</p>
              </td>
              <td>
                <p>Filing time limit expired</p>
              </td>
              <td>
                <p>Claims sitting unsent</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CO-11, CO-4</p>
              </td>
              <td>
                <p>Diagnosis or modifier doesn&apos;t fit the procedure</p>
              </td>
              <td>
                <p>Coding</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CO-97</p>
              </td>
              <td>
                <p>Paid as part of another service</p>
              </td>
              <td>
                <p>Bundling rules</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CO-50</p>
              </td>
              <td>
                <p>Not medically necessary, in the payer&apos;s view</p>
              </td>
              <td>
                <p>Documentation, coding</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CO-197</p>
              </td>
              <td>
                <p>Authorization or precertification absent</p>
              </td>
              <td>
                <p>Scheduling</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>CO-16: the claim lacks information or has a billing error</h3>
      <p>
        This is the catch-all. X12 requires a remark code with it, and the remark code tells you
        what was missing: a referring provider, a date, a valid NPI, a subscriber detail. Read the
        remark code before you touch the claim.
      </p>
      <p>
        <strong>Fix at the source:</strong> look at which remark codes repeat over a month. If the
        same field keeps coming back, the gap is in a registration screen or a charge-entry habit,
        and that is where to fix it.
      </p>
      <h3>CO-27, CO-26 and CO-31: coverage and patient details</h3>
      <p>
        CO-27 means the service happened after the patient&apos;s coverage ended. CO-26 means it
        happened before coverage began. CO-31 means the payer can&apos;t identify the patient as its
        member, usually because of a wrong member ID, a misspelled name or the wrong subscriber.
      </p>
      <p>
        <strong>Fix at the source:</strong> check eligibility before every visit, not only the first
        one. Patients change jobs, plans and Medicare status between appointments. Scan the card
        again when the patient says anything changed, and confirm the name and date of birth exactly
        as the plan has them. Our{" "}
        <Link href="/services/eligibility-verification/">eligibility verification</Link> page has a
        tool, &quot;What a check before the visit covers&quot;, that walks through each item.
      </p>
      <h3>OA-18: exact duplicate claim</h3>
      <p>
        The payer already has this claim. It usually happens when someone resends a claim because it
        looks unpaid, without checking whether the payer has it in process.
      </p>
      <p>
        <strong>Fix at the source:</strong> check claim status (on the payer&apos;s portal or with
        an electronic status inquiry) before resending anything. If a claim truly needs changing,
        send it as a corrected claim, not as a new one.
      </p>
      <h3>CO-29: the time limit for filing has expired</h3>
      <p>
        Every payer sets a deadline for receiving a claim. For Medicare it is{" "}
        <a
          href="https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-C/section-424.44"
          rel="noopener"
        >
          12 months from the date of service
        </a>
        . Commercial payers set their own in their contracts, and many are much shorter. A claim
        denied for late filing is rarely recoverable.
      </p>
      <p>
        <strong>Fix at the source:</strong> keep a list of each payer&apos;s filing limit, and run a
        weekly report of visits with no claim sent. A claim that missed the deadline usually sat in
        a queue nobody owned. Keep the clearinghouse&apos;s acceptance report for every claim: if a
        payer says a claim arrived late when it didn&apos;t, that report is your proof on appeal.
      </p>
      <h3>CO-11 and CO-4: codes that don&apos;t fit together</h3>
      <p>
        CO-11 means the diagnosis doesn&apos;t support the procedure billed. CO-4 means the modifier
        doesn&apos;t fit the procedure code: the wrong modifier, or one that doesn&apos;t belong on
        that code.
      </p>
      <p>
        <strong>Fix at the source:</strong> code from the note, not from habit, and link each
        procedure to the diagnosis that justifies it. A claim scrubber that checks
        diagnosis-to-procedure and modifier rules before the claim goes out catches many of these
        while they are still cheap to fix.
      </p>
      <h3>CO-97: paid as part of another service</h3>
      <p>
        The payer considers this service included in another one it has already paid.
        Medicare&apos;s rules for which codes bundle together are its{" "}
        <a
          href="https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits/medicare-ncci-policy-manual"
          rel="noopener"
        >
          National Correct Coding Initiative edits
        </a>
        , and many commercial payers follow similar rules.
      </p>
      <p>
        <strong>Fix at the source:</strong> when two services really were separate, the
        documentation has to show it, and the claim needs the right modifier: modifier 25 for a
        significant, separately identifiable visit on the day of a procedure, or 59 for a distinct
        procedural service. When they weren&apos;t separate, the denial is correct and
        shouldn&apos;t be appealed.
      </p>
      <h3>CO-50: not medically necessary</h3>
      <p>
        The payer decided the record doesn&apos;t show the service was needed. For Medicare, local
        and national coverage policies list which diagnoses support many tests and procedures.
      </p>
      <p>
        <strong>Fix at the source:</strong> check the coverage policy for services that are often
        questioned, and make sure the note states why the service was needed, in the provider&apos;s
        own words. When the record does support the service, a CO-50 denial is worth appealing with
        those notes attached.
      </p>
      <h3>CO-197: authorization or precertification absent</h3>
      <p>
        The plan required an authorization, precertification or notification before the service, and
        the claim can&apos;t show one.
      </p>
      <p>
        <strong>Fix at the source:</strong> check authorization requirements when the visit is
        scheduled, not when it is billed, record the authorization number and its dates, and recheck
        when the service date moves or the number of visits grows. Some payers accept a retroactive
        authorization; where they don&apos;t, an appeal is the only route.
      </p>
      <h2>Where to start this month</h2>
      <p>
        You don&apos;t need to fix everything at once. Pull the last 90 days of denials and sort
        them by reason code. Then:
      </p>
      <ol className="list-number">
        <li value={1}>Take the three codes that cost you the most, in dollars, not count.</li>
        <li value={2}>For each, trace five claims back to the step where the problem started.</li>
        <li value={3}>
          Change that step: a registration field, a scheduling check, a coding habit.
        </li>
        <li value={4}>Watch the same codes next month.</li>
      </ol>
      <p>
        To put a number on it first, the{" "}
        <Link href="/denial-cost-calculator/">denial cost calculator</Link> works out what denials
        cost your practice in a year from your own volume. For running the work week to week, read{" "}
        <Link href="/5-essential-denial-management-tips-for-healthcare-providers/">
          5 essential denial management tips
        </Link>
        .
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. Our{" "}
        <Link href="/services/denial-management/">denial management</Link> work reads each
        denial&apos;s codes, corrects, resubmits or appeals the claim, and traces repeat denials
        back to the step that caused them. The page&apos;s tool, &quot;The denial decoder&quot;,
        explains what each common denial code means and how a denial with that code is usually
        worked. If you&apos;d like us to look at your own denials first, start with a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is the most common reason medical claims get denied?</h3>
      <p>
        It differs by practice and payer mix, but missing or incorrect information (CO-16), coverage
        and patient-detail problems (CO-27, CO-31) and coding mismatches (CO-11, CO-4) are among the
        most common. Your own remittances will tell you which ones lead for you.
      </p>
      <h3>What&apos;s the difference between a denied claim and a rejected claim?</h3>
      <p>
        A rejected claim failed the clearinghouse or payer checks before processing, usually for
        missing or invalid data, so it is corrected and sent again. A denied claim was processed and
        the payer refused to pay it, so it needs a correction, a reconsideration or an appeal.
      </p>
      <h3>How long do I have to appeal a denied claim?</h3>
      <p>
        It depends on the payer. For Medicare, the first appeal (a{" "}
        <a
          href="https://www.cms.gov/medicare/appeals-grievances/fee-for-service/first-level-appeal-redetermination-medicare-contractor"
          rel="noopener"
        >
          redetermination
        </a>
        ) must be filed within 120 days of receiving the initial determination. Commercial payers
        set their own limits, commonly between 30 and 180 days, in their contracts and provider
        manuals.
      </p>
      <h3>Should every denial be appealed?</h3>
      <p>
        No. A denial that was correct, such as a true duplicate or a service that really was
        bundled, should be closed, not appealed. Appeal when the record supports the claim, and fix
        the claim when the error was yours.
      </p>
      <h3>How often should my practice review its denials?</h3>
      <p>
        Look at new denials every week so none miss an appeal deadline, and review the trend by
        reason code and payer every month. That monthly review is where repeat causes show up.
      </p>
    </>
  );
}
