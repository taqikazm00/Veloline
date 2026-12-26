import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "how-to-reduce-accounts-receivable-days-in-medical-billing-services",
  title: "How to Reduce AR Days in Medical Billing: A Practical Plan",
  seoTitle: "How to Reduce AR Days in Medical Billing: A Practical Plan",
  description:
    "How to reduce AR days: calculate days in A/R with a worked example, see what pushes it up, and follow a plan that works unpaid claims by age.",
  publishedAt: "2026-07-26T11:26:18.000Z",
  modifiedAt: "2026-10-15T19:58:32.651Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "A/R follow-up",
    text: "Unpaid claims worked by age and value until they are paid or closed.",
    href: "/services/ar-follow-up/",
  },
  faqs: [
    {
      q: "What is a good number for days in A/R?",
      a: "It depends on your specialty, payer mix and patient balances, so there's no single target. Compare yourself with MGMA's figures for your specialty if you have access, and above all with your own trend. The share of A/R over 90 and over 120 days is worth tracking beside it.",
    },
    {
      q: "How often should we review our A/R aging report?",
      a: "Work it every week, so claims are followed while they're young and none slip past a payer's deadline. Calculate days in A/R once a month, the same way each time.",
    },
    {
      q: "What is the biggest cause of high A/R days?",
      a: "It differs by practice. The usual culprits are claims sent late, claims rejected or denied and not worked, and payer requests for information left unanswered. Your aging buckets show which one it is for you.",
    },
    {
      q: "Does writing off old balances lower A/R days?",
      a: "Yes, and that's why the number alone can mislead. Write-offs reduce A/R without collecting anything. Track write-offs, with a reason for each, next to days in A/R.",
    },
    {
      q: "How do patient balances affect A/R days?",
      a: "Balances owed by patients are usually the slowest to collect. Estimating what a patient owes before the visit and collecting copays at check-in keeps less of it in A/R.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        To reduce AR days, you do three things: get claims out soon after the visit, get them right
        the first time, and work every unpaid claim by age before it gets near the payer&apos;s
        deadline. Days in A/R is the number that tells you whether it&apos;s working. It is your
        total accounts receivable divided by your average daily charges, and it shows roughly how
        many days of billing are sitting uncollected.
      </p>
      <p>
        The rest of this post shows how to calculate it, what drives it up, and a plan you can start
        on Monday.
      </p>
      <h2>How to calculate days in A/R</h2>
      <p>
        <strong>Days in A/R = total accounts receivable ÷ average daily charges</strong>
      </p>
      <ol className="list-number">
        <li value={1}>
          Add up your charges for a recent period, for example the last three months.
        </li>
        <li value={2}>
          Divide by the number of days in that period. That is your average daily charges.
        </li>
        <li value={3}>
          Take your total A/R today: everything billed and not yet collected, from insurers and
          patients.
        </li>
        <li value={4}>Divide the A/R by the average daily charges.</li>
      </ol>
      <p>
        <strong>A worked example.</strong> Say a practice billed $450,000 in the last 90 days. Its
        average daily charges are $450,000 ÷ 90 = $5,000. Its open A/R today is $210,000. Days in
        A/R = $210,000 ÷ $5,000 = <strong>42 days</strong>.
      </p>
      <p>
        Now say the same practice brings its A/R down to $175,000 while billing the same amount.
        Days in A/R falls to 35, and the $35,000 difference is cash in the bank instead of claims in
        a queue.
      </p>
      <p>Two things keep the number honest:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Use the same method every month.</strong> Some practices use gross charges, others
          charges net of contractual adjustments (MGMA&apos;s surveys use adjusted charges). Either
          works if you don&apos;t switch, because it&apos;s the trend you&apos;re watching.
        </li>
        <li value={2}>
          <strong>Watch what&apos;s in the total, not just the total.</strong> Days in A/R can fall
          for the wrong reason: writing off balances lowers it without collecting a dollar. Look at
          write-offs beside it.
        </li>
      </ul>
      <h2>What a good number looks like</h2>
      <p>
        There isn&apos;t one number that fits every practice. Days in A/R depends on your specialty,
        your payer mix and how much of your revenue is owed by patients. A practice that bills
        mostly Medicare will look different from one with many commercial plans and high
        deductibles.
      </p>
      <p>
        MGMA publishes medians by specialty in its DataDive surveys, which are available to members
        and subscribers. One figure it has published openly: in its{" "}
        <a
          href="https://www.mgma.com/articles/data-mine-measuring-success-finding-the-right-metrics-to-optimize-the-revenue-cycle"
          rel="noopener"
        >
          2021 cost and revenue survey
        </a>{" "}
        (2020 data, multispecialty groups), its better-performing practices had only 8.1% of their
        A/R more than 120 days old. That share of very old A/R is often more telling than the
        headline days figure, because it shows how much money is close to uncollectible.
      </p>
      <p>
        The most useful benchmark is your own: days in A/R and the share over 90 and over 120 days,
        measured the same way each month.
      </p>
      <h2>Read your A/R by age</h2>
      <p>
        Sort open claims into aging buckets by how long they have been open. Each bucket points to a
        different problem.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Bucket (days open)</p>
              </th>
              <th scope="col">
                <p>What to ask</p>
              </th>
              <th scope="col">
                <p>What&apos;s usually wrong</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>0–30</p>
              </td>
              <td>
                <p>Is the claim on file?</p>
              </td>
              <td>
                <p>The payer never received it, or has it under the wrong patient or provider</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>31–60</p>
              </td>
              <td>
                <p>Is the payer waiting on something?</p>
              </td>
              <td>
                <p>
                  A request for records, an itemized bill or the patient&apos;s other coverage went
                  unanswered
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>61–90</p>
              </td>
              <td>
                <p>Was it denied, or paid short?</p>
              </td>
              <td>
                <p>A denial nobody worked, or an underpayment that looks settled</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Over 90</p>
              </td>
              <td>
                <p>How close is the deadline?</p>
              </td>
              <td>
                <p>Filing and appeal limits are getting near</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Our <Link href="/services/ar-follow-up/">A/R follow-up</Link> page has a tool, &quot;Your
        A/R, by age&quot;, that walks through each bucket and what to look for.
      </p>
      <h2>What pushes A/R days up</h2>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Charge lag.</strong> Days between the visit and the claim going out. Every day a
          claim waits to be sent is another day before it can be paid.
        </li>
        <li value={2}>
          <strong>Claims that bounce.</strong> Rejections from the clearinghouse or payer, for
          missing or invalid data, that sit in a work queue.
        </li>
        <li value={3}>
          <strong>Denials nobody works.</strong> A denial on a remittance that nobody reads until
          the appeal window has closed.
        </li>
        <li value={4}>
          <strong>Payer requests left unanswered.</strong> The payer pends the claim and asks for
          records or other coverage details, and the letter goes to a pile.
        </li>
        <li value={5}>
          <strong>Underpayments.</strong> A claim paid below the contracted rate looks closed unless
          someone compares it with the contract.
        </li>
        <li value={6}>
          <strong>Patient balances.</strong> Deductibles and coinsurance billed after the visit are
          usually the slowest part of A/R to collect.
        </li>
      </ul>
      <h2>A plan to bring it down</h2>
      <p>
        <strong>Every working day</strong>
      </p>
      <ol className="list-number">
        <li value={1}>
          Send yesterday&apos;s claims. Measure your charge lag in days and set a target your team
          can hold.
        </li>
        <li value={2}>
          Clear the clearinghouse rejections. A rejected claim never reached the payer, so nothing
          happens to it until someone fixes and resends it.
        </li>
        <li value={3}>
          Check eligibility before each visit, so the claim goes to the right payer with the right
          member details. Our{" "}
          <Link href="/services/eligibility-verification/">eligibility verification</Link> page
          covers what that check includes.
        </li>
      </ol>
      <p>
        <strong>Every week</strong>
      </p>
      <ol className="list-number">
        <li value={4}>
          Work the A/R by bucket, oldest and largest first. Check each claim&apos;s status with the
          payer, by portal, electronic status inquiry or phone, and record the real reason it&apos;s
          unpaid.
        </li>
        <li value={5}>
          Answer every payer request for records or information the week it arrives.
        </li>
        <li value={6}>
          Work new denials by reason code, and fix the step that caused them. Our post on{" "}
          <Link href="/top-reasons-medical-claims-denied-how-to-stop-it/">
            why medical claims get denied
          </Link>{" "}
          lists the common codes and their fixes.
        </li>
      </ol>
      <p>
        <strong>Every month</strong>
      </p>
      <ol className="list-number">
        <li value={7}>
          Calculate days in A/R and the share over 90 and over 120 days, the same way as last month.
        </li>
        <li value={8}>
          Compare payments with your contracted rates for your largest payers, and follow up on
          underpayments.
        </li>
        <li value={9}>
          Review write-offs. Each should have a recorded reason, so a falling A/R number reflects
          money collected.
        </li>
      </ol>
      <p>
        <strong>At the front desk</strong>
      </p>
      <ol className="list-number">
        <li value={10}>
          Tell patients what they&apos;re likely to owe before the visit, collect copays at
          check-in, and send statements promptly afterward.
        </li>
      </ol>
      <h2>Why the over-90 bucket can&apos;t wait</h2>
      <p>
        Older claims run into hard deadlines. Medicare&apos;s limit for filing a claim is{" "}
        <a
          href="https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-C/section-424.44"
          rel="noopener"
        >
          12 months from the date of service
        </a>
        , and its first appeal, a{" "}
        <a
          href="https://www.cms.gov/medicare/appeals-grievances/fee-for-service/first-level-appeal-redetermination-medicare-contractor"
          rel="noopener"
        >
          redetermination
        </a>
        , must be filed within 120 days of receiving the initial determination. Commercial payers
        set their own filing and appeal limits in their contracts and provider manuals, and many are
        shorter. Keep a list of each payer&apos;s limits next to your aging report, so the oldest
        claims are worked while they can still be paid.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. Our{" "}
        <Link href="/services/ar-follow-up/">A/R follow-up</Link> work sorts your open claims by age
        and value, finds out why each one is unpaid, fixes what&apos;s stopping it, and follows it
        until it is paid or closed with a reason you can see. To see what&apos;s sitting in your own
        A/R, start with a <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is a good number for days in A/R?</h3>
      <p>
        It depends on your specialty, payer mix and patient balances, so there&apos;s no single
        target. Compare yourself with MGMA&apos;s figures for your specialty if you have access, and
        above all with your own trend. The share of A/R over 90 and over 120 days is worth tracking
        beside it.
      </p>
      <h3>How often should we review our A/R aging report?</h3>
      <p>
        Work it every week, so claims are followed while they&apos;re young and none slip past a
        payer&apos;s deadline. Calculate days in A/R once a month, the same way each time.
      </p>
      <h3>What is the biggest cause of high A/R days?</h3>
      <p>
        It differs by practice. The usual culprits are claims sent late, claims rejected or denied
        and not worked, and payer requests for information left unanswered. Your aging buckets show
        which one it is for you.
      </p>
      <h3>Does writing off old balances lower A/R days?</h3>
      <p>
        Yes, and that&apos;s why the number alone can mislead. Write-offs reduce A/R without
        collecting anything. Track write-offs, with a reason for each, next to days in A/R.
      </p>
      <h3>How do patient balances affect A/R days?</h3>
      <p>
        Balances owed by patients are usually the slowest to collect. Estimating what a patient owes
        before the visit and collecting copays at check-in keeps less of it in A/R.
      </p>
    </>
  );
}
