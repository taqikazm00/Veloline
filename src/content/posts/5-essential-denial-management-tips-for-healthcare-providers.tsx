import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "5-essential-denial-management-tips-for-healthcare-providers",
  title: "Denial Management Tips Your Practice Can Start This Week",
  seoTitle: "Denial Management Tips Your Practice Can Start This Week",
  description:
    "Practical denial management tips: log denials by reason code, work them by deadline, appeal with evidence, fix the cause, and track four numbers.",
  publishedAt: "2024-12-09T16:28:26.000Z",
  modifiedAt: "2026-10-15T19:58:32.333Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Denial management",
    text: "Every denial traced to its cause, corrected or appealed, and stopped from repeating.",
    href: "/services/denial-management/",
  },
  faqs: [
    {
      q: "What is denial management in healthcare?",
      a: "The work of finding out why a payer refused a claim, correcting or appealing it within the payer's deadline, and fixing the cause so the same denial doesn't come back.",
    },
    {
      q: "What is the difference between a rejected and a denied claim?",
      a: "A rejected claim failed the clearinghouse or payer checks before it was processed, so it is corrected and resent. A denied claim was processed and the payer refused to pay all or part of it, so it needs a correction, a reconsideration or an appeal.",
    },
    {
      q: "How long do we have to appeal a denied claim?",
      a: "For Medicare Part A and Part B, a redetermination must be filed within 120 days of receiving the initial determination. Commercial payers set their own limits in their contracts and provider manuals, so check each one.",
    },
    {
      q: "How often should we review denial trends?",
      a: "Weekly for the working queue and the top reasons, monthly for the four numbers. A monthly review alone lets a new problem run for weeks before anyone sees it.",
    },
    {
      q: "Do we need denial management software?",
      a: "Not to start. A shared log with the columns above, sorted by deadline, covers a small practice. Software helps once the volume makes the spreadsheet hard to keep current.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Good denial management is a weekly routine, not a one-off project. Log every denial with its
        reason code, work the ones with the nearest deadline and the most money first, appeal with
        evidence, and fix the step that caused each denial that repeats. A practice can start all of
        that this week, with the staff and software it already has.
      </p>
      <p>
        It is worth the time.{" "}
        <a
          href="https://www.mgma.com/mgma-stat/days-in-a/r-holds-steady-for-most-practices-but-payer-pressure-persists-in-2026"
          rel="noopener"
        >
          MGMA
        </a>{" "}
        puts practices&apos; first-submission denials at 7% to 8% over the past four years, and says
        practices can push that below 5% with targeted process fixes. If you want to know{" "}
        <em>why</em> claims get denied in the first place, start with{" "}
        <Link href="/top-reasons-medical-claims-denied-how-to-stop-it/">
          the top reasons medical claims are denied
        </Link>
        . This post is about the process that handles them.
      </p>
      <h2>1. Log every denial with its reason code</h2>
      <p>
        You can&apos;t fix what you can&apos;t count. Every denial arrives on the remittance (the
        ERA or paper EOB) with a group code and a claim adjustment reason code (CARC), often with a
        remark code that adds detail. The codes are public and maintained by{" "}
        <a href="https://x12.org/codes/claim-adjustment-reason-codes" rel="noopener">
          X12
        </a>
        .
      </p>
      <p>
        A shared spreadsheet is enough to start. One row per denied claim line, with these columns:
      </p>
      <ul className="list-bullet">
        <li value={1}>Date received and payer</li>
        <li value={2}>
          Claim number (not the patient&apos;s name, so the log stays out of email and chat)
        </li>
        <li value={3}>Group and reason code, plus any remark code</li>
        <li value={4}>Amount denied</li>
        <li value={5}>Appeal or resubmission deadline</li>
        <li value={6}>Who owns it, and the outcome</li>
      </ul>
      <p>A few of the codes you will see most:</p>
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
                <p>Usual next step</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>CO-16</p>
              </td>
              <td>
                <p>The claim is missing information or has a billing error</p>
              </td>
              <td>
                <p>Read the remark code, correct and resubmit</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CO-27</p>
              </td>
              <td>
                <p>The service was after coverage ended</p>
              </td>
              <td>
                <p>Check coverage, bill the right payer or the patient</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CO-4</p>
              </td>
              <td>
                <p>The procedure code doesn&apos;t match its modifier</p>
              </td>
              <td>
                <p>Correct the modifier and resubmit</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CO-97</p>
              </td>
              <td>
                <p>The service is paid as part of another one already paid</p>
              </td>
              <td>
                <p>Check the bundling edit; close it if the payer is right</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CO-29</p>
              </td>
              <td>
                <p>The filing deadline has passed</p>
              </td>
              <td>
                <p>Appeal only with proof of timely filing</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CO-50</p>
              </td>
              <td>
                <p>The payer doesn&apos;t consider it medically necessary</p>
              </td>
              <td>
                <p>Appeal with the documentation that shows it was</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The two letters before the number are the group code: CO is a contractual obligation, PR is
        patient responsibility and OA is any other adjustment. Our denial management page has a
        tool, <strong>The denial decoder</strong>, that explains each common code and how it is
        usually worked:{" "}
        <Link href="/services/denial-management/">see it on the denial management page</Link>.
      </p>
      <h2>2. Work the queue by deadline, then by dollars</h2>
      <p>
        Every denial has a clock. For Medicare, a first appeal (a redetermination) must be filed{" "}
        <a href="https://www.ecfr.gov/current/title-42/section-405.942" rel="noopener">
          within 120 days of receiving the initial determination
        </a>
        . Commercial payers set their own limits in their provider contracts and manuals. Put each
        payer&apos;s appeal and corrected-claim limits at the top of your log.
      </p>
      <p>
        Then sort: nearest deadline first, and within the same week, the largest amounts first. A
        $40 denial with three months left can wait; a $900 one with ten days left can&apos;t.
      </p>
      <p>
        Keep rejections separate. A rejected claim failed the clearinghouse or payer checks and was
        never processed, so there is nothing to appeal: correct it and resend it the same day.
      </p>
      <h2>3. Decide: correct, appeal or close</h2>
      <p>Each denial gets one of three outcomes, and the log should say which and why.</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Correct and resubmit</strong> when the error was yours: a wrong member ID, a
          missing modifier, a missing referring provider.
        </li>
        <li value={2}>
          <strong>Appeal</strong> when the payer got it wrong, or when the notes support what was
          billed: a medical necessity denial on a well-documented visit, or a timely filing denial
          you can disprove.
        </li>
        <li value={3}>
          <strong>Close it, with a reason,</strong> when the payer was right, for example a service
          correctly bundled into another. Writing it off is fine. Writing it off without a recorded
          reason means you&apos;ll never learn from it.
        </li>
      </ul>
      <h2>4. Write appeals that stand on evidence</h2>
      <p>
        An appeal letter should fit on one page: the claim and its identifiers, what was denied, why
        the denial is wrong, and the rule that supports you, such as the payer&apos;s own policy or
        a Medicare coverage determination. Attach only the records that support the claim, not the
        whole chart.
      </p>
      <p>
        Keep proof of everything you send: the portal confirmation, the fax receipt or the mailing
        record. For timely filing appeals, the clearinghouse acceptance report is usually the proof,
        so keep it for every claim.
      </p>
      <h2>5. Fix the cause upstream, every time it repeats</h2>
      <p>
        A denial worked is one claim paid. A cause fixed is every future claim like it. When the
        same reason code shows up again, trace it back to the step that produced it:
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Coverage and registration denials</strong> (CO-27, CO-16 for a bad member ID)
          start at the front desk. Check eligibility before every visit, and scan both sides of the
          insurance card at each one.
        </li>
        <li value={2}>
          <strong>Coding denials</strong> (CO-4, CO-97) go back to whoever codes, with the denial
          and the payer&apos;s rule attached.
        </li>
        <li value={3}>
          <strong>Documentation and medical necessity denials</strong> (CO-50) go back to the
          provider, with the specific note the payer found lacking.
        </li>
      </ul>
      <h2>6. Hold a 30-minute denial review every week</h2>
      <p>
        Get the front desk, whoever codes and whoever bills in the same room or call, once a week.
        Keep to one agenda:
      </p>
      <ol className="list-number">
        <li value={1}>The top three denial reasons since last week, by payer.</li>
        <li value={2}>Any new reason code you haven&apos;t seen before.</li>
        <li value={3}>One fix, assigned to one person, with a date.</li>
      </ol>
      <p>
        Thirty minutes is enough. The point is that the front desk hears about the denials it
        caused, and the fix has a name next to it.
      </p>
      <h2>7. Track four numbers each month</h2>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Denial rate:</strong> claims denied on first submission, divided by claims
          submitted.
        </li>
        <li value={2}>
          <strong>Denials by reason and payer:</strong> where they cluster.
        </li>
        <li value={3}>
          <strong>Appeal success rate:</strong> appeals won, divided by appeals filed.
        </li>
        <li value={4}>
          <strong>Written off to denials:</strong> dollars closed without payment, and why.
        </li>
      </ul>
      <h2>What denials cost: a worked example</h2>
      <p>
        MGMA has put the{" "}
        <a
          href="https://www.mgma.com/mgma-stats/6-keys-to-addressing-denials-in-your-medical-practice-s-revenue-cycle"
          rel="noopener"
        >
          average cost to rework a claim at $25.20
        </a>
        . For example, a practice that sends 1,000 claims a month with a 7.5% denial rate has 75
        denials a month. At $25.20 each, that is $1,890 a month, or $22,680 a year, in rework alone,
        before counting any denial that is never paid. At a 5% denial rate the same practice reworks
        50 claims a month, about $15,120 a year.
      </p>
      <p>
        Our free <Link href="/denial-cost-calculator/">denial cost calculator</Link> does the same
        sum with your own claim volume, denial rate and average payment.
      </p>
      <h2>Your first week: a checklist</h2>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Monday:</strong> start the denial log and enter every denial from the last 30
          days.
        </li>
        <li value={2}>
          <strong>Tuesday:</strong> add each payer&apos;s appeal and corrected-claim deadlines.
        </li>
        <li value={3}>
          <strong>Wednesday:</strong> sort by deadline and amount, and work the top ten.
        </li>
        <li value={4}>
          <strong>Thursday:</strong> find your most frequent reason code and trace it to its step.
        </li>
        <li value={5}>
          <strong>Friday:</strong> hold the first 30-minute review and assign one fix.
        </li>
      </ul>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD&apos;s denial management service reads each denial&apos;s codes, routes it to
        the person who fixes that kind of problem, corrects, resubmits or appeals it, and traces
        repeat denials back to the step that caused them. You see denials by reason and payer, open
        appeals and their deadlines each month. Try <strong>The denial decoder</strong> on our{" "}
        <Link href="/services/denial-management/">denial management page</Link>, or book a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is denial management in healthcare?</h3>
      <p>
        The work of finding out why a payer refused a claim, correcting or appealing it within the
        payer&apos;s deadline, and fixing the cause so the same denial doesn&apos;t come back.
      </p>
      <h3>What is the difference between a rejected and a denied claim?</h3>
      <p>
        A rejected claim failed the clearinghouse or payer checks before it was processed, so it is
        corrected and resent. A denied claim was processed and the payer refused to pay all or part
        of it, so it needs a correction, a reconsideration or an appeal.
      </p>
      <h3>How long do we have to appeal a denied claim?</h3>
      <p>
        For Medicare Part A and Part B, a redetermination must be filed within 120 days of receiving
        the initial determination. Commercial payers set their own limits in their contracts and
        provider manuals, so check each one.
      </p>
      <h3>How often should we review denial trends?</h3>
      <p>
        Weekly for the working queue and the top reasons, monthly for the four numbers. A monthly
        review alone lets a new problem run for weeks before anyone sees it.
      </p>
      <h3>Do we need denial management software?</h3>
      <p>
        Not to start. A shared log with the columns above, sorted by deadline, covers a small
        practice. Software helps once the volume makes the spreadsheet hard to keep current.
      </p>
    </>
  );
}
