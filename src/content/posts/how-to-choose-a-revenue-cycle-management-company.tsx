import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "how-to-choose-a-revenue-cycle-management-company",
  title: "How to Choose a Revenue Cycle Management Company: 12 Questions to Ask",
  seoTitle: "How to Choose a Revenue Cycle Management Company: 12 Questions to Ask",
  description:
    "How to choose a revenue cycle management company: 12 questions to ask, what good answers sound like, red flags, and a scorecard to compare RCM companies.",
  publishedAt: "2026-11-17T15:00:00.000Z",
  modifiedAt: "2026-11-17T15:35:50.875Z",
  showUpdated: false,
  related: {
    label: "The service",
    title: "Reporting & analytics",
    text: "Clear monthly reporting on collections, denials and A/R.",
    href: "/services/reporting-and-analytics/",
  },
  faqs: [
    {
      q: "What does a revenue cycle management company do?",
      a: "It handles the work between a patient's visit and the last payment: checking coverage, coding, sending claims, posting payments, working denials and following up claims that haven't been paid. Some also handle credentialing and patient statements.",
    },
    {
      q: "What's the difference between a medical billing company and an RCM company?",
      a: 'Often only the name. "Medical billing" sometimes means claims and payments only, while "revenue cycle management" covers everything from the eligibility check to the last collection. Ask which stages a company covers rather than going by its label.',
    },
    {
      q: "How much do revenue cycle management companies charge?",
      a: "Most charge a percentage of collections, a fee per claim or a flat monthly fee. Compare quotes by their effective rate, the yearly fee divided by yearly collections, for the same scope of work.",
    },
    {
      q: "Do we need a business associate agreement with an RCM company?",
      a: "Yes. HIPAA treats a company that handles patient information to bill for you as a business associate, and requires a written business associate agreement with it.",
    },
    {
      q: "Are we responsible for claims an RCM company sends for us?",
      a: "Yes. For Medicare, a practice that bills electronically agrees in its EDI enrollment agreement to be responsible for claims its agents submit. That's why it pays to ask how a company checks its coding.",
    },
    {
      q: "Can we outsource only part of our revenue cycle?",
      a: "Yes. Agree in writing which stages the company covers, and who does each of the others, so nothing falls between you.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Choose the revenue cycle management (RCM) company that fits your practice on four things: it
        has worked your specialty and your payers, it can show you how it works a claim from the
        eligibility check to the last payment, it reports the same few numbers to you every month,
        and its contract lets you leave with your data. Price matters too, but only once you know
        that two quotes buy the same work. Our guide to{" "}
        <Link href="/medical-billing-company-cost/">what medical billing companies charge</Link>{" "}
        covers that side.
      </p>
      <p>
        Most practices compare RCM companies on the sales call and the rate. The questions below get
        at what a sales call tends to skip: who will actually work your claims, what happens to a
        denial, and what you&apos;ll see each month.
      </p>
      <h2>Before you call anyone: know your own numbers</h2>
      <p>
        Pull three numbers from your practice management system for the last three months. They are
        your starting point, and the only way to judge what any company tells you.
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Your denial rate:</strong> claims denied, divided by claims the payers answered.
        </li>
        <li value={2}>
          <strong>Your A/R by age:</strong> how much is still owed 0–30, 31–60, 61–90, 91–120 and
          over 120 days after the date of service.
        </li>
        <li value={3}>
          <strong>Your days in A/R:</strong> your total A/R divided by your average daily charges.
          It shows roughly how many days of billing are waiting to be paid.
        </li>
      </ul>
      <p>
        If you can&apos;t pull these, that&apos;s worth knowing too. A careful RCM company will ask
        for them, or for the reports they come from, before it quotes.
      </p>
      <h2>Decide what you&apos;re handing over</h2>
      <p>
        &quot;Revenue cycle management&quot; can mean the whole path from the eligibility check to
        the last patient payment, or only claims and payments. Write down which stages you want
        covered, then ask each company about each one by name. Our{" "}
        <Link href="/what-is-revenue-cycle-management-us-practice/">
          revenue cycle management guide
        </Link>{" "}
        walks through every stage.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Stage</p>
              </th>
              <th scope="col">
                <p>What it covers</p>
              </th>
              <th scope="col">
                <p>Ask</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Eligibility and benefits</p>
              </td>
              <td>
                <p>Checking coverage before the visit</p>
              </td>
              <td>
                <p>Before every visit, or only for new patients?</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Coding</p>
              </td>
              <td>
                <p>Assigning CPT, ICD-10-CM and HCPCS codes</p>
              </td>
              <td>
                <p>From the provider&apos;s notes, or entering codes your providers pick?</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Charges and claims</p>
              </td>
              <td>
                <p>Building, scrubbing and sending claims</p>
              </td>
              <td>
                <p>Which clearinghouse, and who fixes a rejected claim?</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Payment posting</p>
              </td>
              <td>
                <p>Posting ERAs and EOBs to each claim</p>
              </td>
              <td>
                <p>Do they check each payment against your contracted rate?</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Denials and appeals</p>
              </td>
              <td>
                <p>Correcting or appealing denied claims</p>
              </td>
              <td>
                <p>Is every denial worked, or only those above a dollar amount?</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>A/R follow-up</p>
              </td>
              <td>
                <p>Chasing claims the payer hasn&apos;t paid</p>
              </td>
              <td>
                <p>How often is each unpaid claim checked?</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Patient balances</p>
              </td>
              <td>
                <p>Statements and patients&apos; billing calls</p>
              </td>
              <td>
                <p>Who answers your patients&apos; questions about a bill?</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Credentialing</p>
              </td>
              <td>
                <p>Payer enrollment and revalidation</p>
              </td>
              <td>
                <p>Included, or priced separately?</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        You don&apos;t have to hand over everything. Some practices keep the front desk and coding
        in-house and outsource only the stages that are slipping.
      </p>
      <h2>The 12 questions to ask an RCM company</h2>
      <h3>Fit</h3>
      <p>
        <strong>1. Which practices like ours do you bill for now?</strong> Specialty, size and state
        all change the work. A good answer names the codes, modifiers and payer rules that cause
        denials in your specialty. &quot;We do every specialty&quot; isn&apos;t an answer. You can
        see the specialties we work with on our <Link href="/specialties/">specialties page</Link>.
      </p>
      <p>
        <strong>2. Which of our payers do you know well?</strong> Your Medicare Administrative
        Contractor, your state&apos;s Medicaid plans and your largest commercial payers each have
        their own rules and portals. A good company asks for your payer mix before it quotes,
        because that mix shapes how much work your claims will need.
      </p>
      <p>
        <strong>3. Will you work in our systems, or move us to yours?</strong> Some companies work
        in your practice management system and EHR; others move you to their own software. Either
        can work. What matters is that you keep your own login and can see your claims, payments and
        A/R whenever you want, without asking.
      </p>
      <h3>How they work your claims</h3>
      <p>
        <strong>4. Who will work our account, and who do we call?</strong> Ask for a named contact,
        how many other practices that person handles, and how you&apos;ll reach them when a payer
        stops paying. You want someone who knows your account, not a general inbox.
      </p>
      <p>
        <strong>5. What happens to a denied claim, step by step?</strong> A good answer: each denial
        is logged by its reason code, corrected or appealed before the payer&apos;s deadline, and
        its cause is fixed upstream so it doesn&apos;t come back. Ask whether small balances are
        ever written off without your say. Our{" "}
        <Link href="/5-essential-denial-management-tips-for-healthcare-providers/">
          denial management tips
        </Link>{" "}
        show what that process looks like inside a practice.
      </p>
      <p>
        <strong>6. How do you follow up claims the payer hasn&apos;t answered?</strong> Unpaid
        claims don&apos;t chase themselves. Ask how often each open claim is checked, by portal or
        by phone, and what happens as it ages toward the payer&apos;s filing limit. Our{" "}
        <Link href="/services/ar-follow-up/">A/R follow-up</Link> page shows how we sort that work
        by age and value.
      </p>
      <p>
        <strong>7. What will you need from us, and how quickly?</strong> A billing company can only
        bill what it receives: charges, the provider&apos;s notes, insurance cards and referrals.
        Ask what it needs from your staff each day, and what happens when a note doesn&apos;t
        support the code. The HHS Office of Inspector General&apos;s{" "}
        <a
          href="https://www.govinfo.gov/content/pkg/FR-1998-12-18/html/98-33565.htm"
          rel="noopener"
        >
          compliance guidance for third-party billing companies
        </a>{" "}
        expects a billing company to get clarification from the provider when documentation is
        confusing or doesn&apos;t justify the claim, not to guess.
      </p>
      <h3>Reporting</h3>
      <p>
        <strong>
          8. Which numbers will you report every month, and how do you calculate them?
        </strong>{" "}
        Ask to see a sample report with the names removed. Then ask how each number is calculated,
        because the same name can hide different math. The Healthcare Financial Management
        Association publishes standard definitions for most of them, its{" "}
        <a href="https://www.hfma.org/data-and-insights/map-initiative/map-keys/" rel="noopener">
          MAP Keys
        </a>
        . These are the numbers worth seeing each month:
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Number</p>
              </th>
              <th scope="col">
                <p>What it tells you</p>
              </th>
              <th scope="col">
                <p>How it&apos;s calculated</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Denial rate</p>
              </td>
              <td>
                <p>How often payers turn claims down</p>
              </td>
              <td>
                <p>
                  Claims denied ÷ claims remitted. HFMA leaves out patient-responsibility and
                  non-covered denials, and duplicates
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Clean claim rate</p>
              </td>
              <td>
                <p>How many claims go out right the first time</p>
              </td>
              <td>
                <p>
                  Claims that pass the scrubber&apos;s edits with no manual fix ÷ claims scrubbed
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Days in A/R</p>
              </td>
              <td>
                <p>How long money takes to come in</p>
              </td>
              <td>
                <p>
                  HFMA: net A/R ÷ average daily net revenue over the last three months. Many
                  practices use total A/R and gross charges, so ask which
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>A/R by age</p>
              </td>
              <td>
                <p>How much of what&apos;s owed is getting old</p>
              </td>
              <td>
                <p>
                  Billed A/R in each band (0–30 days through over 120), from the date of service, as
                  a share of the total
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Net collection rate</p>
              </td>
              <td>
                <p>How much of what you&apos;re owed you actually collect</p>
              </td>
              <td>
                <p>
                  Payments ÷ (charges − contractual adjustments). Not an HFMA key; also called the
                  adjusted collection rate
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Watch the trend more than any single month. Our{" "}
        <Link href="/services/reporting-and-analytics/">reporting and analytics</Link> page shows
        what a monthly report should cover.
      </p>
      <p>
        <strong>9. Can we see our own claims at any time?</strong> A good answer is yes, in your
        system or with read-only access to theirs. Reports are a summary; being able to look up any
        claim yourself is how you check them.
      </p>
      <h3>Compliance and the contract</h3>
      <p>
        <strong>
          10. Will you sign a business associate agreement, and can we see your compliance program?
        </strong>{" "}
        A company that handles patient information to bill for you is a business associate under
        HIPAA, and{" "}
        <a href="https://www.law.cornell.edu/cfr/text/45/164.502" rel="noopener">
          45 CFR 164.502(e)
        </a>{" "}
        requires a written agreement with it. Its compliance program matters as much. OIG&apos;s
        guidance for billing companies lists seven elements: written standards of conduct, a
        compliance officer, training, a way to report problems, a process for responding to them,
        audits, and correcting what the audits find. The same guidance says a billing company should
        send a copy of its compliance program to every provider client, so asking for one is a
        reasonable request.
      </p>
      <p>
        <strong>11. If a claim is wrong, who is responsible?</strong> You are. When a practice bills
        Medicare electronically, it signs an EDI enrollment agreement in which it agrees to{" "}
        <a
          href="https://cgsmedicare.com/hhh/edi/pdf/j15_hhh_edi_enroll_agreement_form_and_instructions.pdf"
          rel="noopener"
        >
          be responsible for all Medicare claims
        </a>{" "}
        submitted by itself, its employees or its agents. So ask how the company checks its own
        coding, and what it does when it finds an overpayment. OIG&apos;s guidance expects billing
        companies to report overpayments to both the provider and the health program, and to share
        audit results with their clients.
      </p>
      <p>
        <strong>12. What happens if we leave?</strong> Ask about the notice period, who works the
        claims already sent, and how your claims, payment and A/R history come back to you, and in
        what format. The business associate agreement must also say what happens to patient
        information when the contract ends. Our{" "}
        <Link href="/medical-billing-company-cost/">pricing guide</Link> lists the contract terms to
        read before you sign.
      </p>
      <h2>Red flags</h2>
      <ul className="list-bullet">
        <li value={1}>
          <strong>A promised result before they&apos;ve seen your numbers.</strong> Nobody can tell
          you how much more you&apos;ll collect without looking at your denials and your A/R first.
        </li>
        <li value={2}>
          <strong>Numbers without definitions.</strong> A clean claim rate means little until you
          know what counts as clean.
        </li>
        <li value={3}>
          <strong>No sample report, or no way to see your own claims.</strong>
        </li>
        <li value={4}>
          <strong>Hesitation over a business associate agreement</strong>, or over putting the
          return of your data in the contract.
        </li>
        <li value={5}>
          <strong>A fee on money they didn&apos;t work</strong>, such as a percentage of payments
          your front desk collects, unless that&apos;s what you agreed to.
        </li>
        <li value={6}>
          <strong>&quot;We do every specialty&quot;</strong> with no examples of your codes or your
          payers.
        </li>
      </ul>
      <h2>A scorecard for comparing RCM companies</h2>
      <p>
        Score each company from 1 to 5 on each line, multiply by the weight, and add up the column.
        Change the weights to fit what matters most to your practice.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>What you&apos;re scoring</p>
              </th>
              <th scope="col">
                <p>Weight</p>
              </th>
              <th scope="col">
                <p>Company A</p>
              </th>
              <th scope="col">
                <p>Company B</p>
              </th>
              <th scope="col">
                <p>Company C</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Experience with your specialty and payers</p>
              </td>
              <td>
                <p>3</p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>How they work denials and unpaid claims</p>
              </td>
              <td>
                <p>3</p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Monthly reports, with definitions</p>
              </td>
              <td>
                <p>3</p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Your access to your own claims and data</p>
              </td>
              <td>
                <p>2</p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Business associate agreement and compliance program</p>
              </td>
              <td>
                <p>2</p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Contract: term, notice and data return</p>
              </td>
              <td>
                <p>2</p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Effective rate for the same scope of work</p>
              </td>
              <td>
                <p>2</p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>A named contact who knows your account</p>
              </td>
              <td>
                <p>1</p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        For the effective rate, divide each company&apos;s yearly fee by your yearly collections,
        for the same list of stages. Our{" "}
        <Link href="/medical-billing-company-cost/">pricing guide</Link> shows the arithmetic with
        three sample quotes.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. In a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>, we&apos;ll answer these
        questions for your own practice, starting from your summary reports, with no patient
        information needed. You can hand over the whole revenue cycle, only the stages that are
        slipping, or nothing at all.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What does a revenue cycle management company do?</h3>
      <p>
        It handles the work between a patient&apos;s visit and the last payment: checking coverage,
        coding, sending claims, posting payments, working denials and following up claims that
        haven&apos;t been paid. Some also handle credentialing and patient statements.
      </p>
      <h3>What&apos;s the difference between a medical billing company and an RCM company?</h3>
      <p>
        Often only the name. &quot;Medical billing&quot; sometimes means claims and payments only,
        while &quot;revenue cycle management&quot; covers everything from the eligibility check to
        the last collection. Ask which stages a company covers rather than going by its label.
      </p>
      <h3>How much do revenue cycle management companies charge?</h3>
      <p>
        Most charge a percentage of collections, a fee per claim or a flat monthly fee. Compare
        quotes by their effective rate, the yearly fee divided by yearly collections, for the same
        scope of work.
      </p>
      <h3>Do we need a business associate agreement with an RCM company?</h3>
      <p>
        Yes. HIPAA treats a company that handles patient information to bill for you as a business
        associate, and requires a written business associate agreement with it.
      </p>
      <h3>Are we responsible for claims an RCM company sends for us?</h3>
      <p>
        Yes. For Medicare, a practice that bills electronically agrees in its EDI enrollment
        agreement to be responsible for claims its agents submit. That&apos;s why it pays to ask how
        a company checks its coding.
      </p>
      <h3>Can we outsource only part of our revenue cycle?</h3>
      <p>
        Yes. Agree in writing which stages the company covers, and who does each of the others, so
        nothing falls between you.
      </p>
    </>
  );
}
