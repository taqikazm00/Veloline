import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "medical-billing-company-cost",
  title: "How Much Do Medical Billing Companies Charge?",
  seoTitle: "How Much Do Medical Billing Companies Charge?",
  description:
    "How much do medical billing companies charge? The three pricing models, what each fee leaves out, a worked comparison, and the contract terms to check.",
  publishedAt: "2026-10-15T15:00:00.000Z",
  modifiedAt: "2026-10-15T19:58:33.062Z",
  showUpdated: false,
  related: {
    label: "The service",
    title: "Claims submission",
    text: "Charges entered, scrubbed and submitted clean, then tracked to a decision.",
    href: "/services/claims-submission/",
  },
  faqs: [
    {
      q: "What percentage do medical billing companies take?",
      a: "There is no standard rate. A guide from Tebra says many billing teams quote 4–10% of collections. Your rate depends on your specialty, volume and what the fee includes, so compare quotes on the same basis.",
    },
    {
      q: "Is percentage-of-collections or per-claim billing cheaper?",
      a: "It depends on your volume and your payers. Convert each quote into an effective rate, yearly fee divided by yearly collections, and check that each covers the same work. A per-claim quote that leaves out denial work can cost more than a percentage quote that includes it.",
    },
    {
      q: "Can a billing company charge a percentage for Medicare claims?",
      a: "Yes, with one limit. Under 42 CFR 424.73(b)(3), if the billing company receives your Medicare payments itself, its pay can't be tied to the amounts billed or collected. When Medicare pays into your own account and the company doesn't receive or negotiate those payments, Medicare's claims processing manual says the conditions don't apply.",
    },
    {
      q: "What is usually not included in a billing company's fee?",
      a: "It varies by company. Credentialing, patient statement printing and postage, work on old A/R from a previous biller, setup fees and the clearinghouse are the items most worth asking about. Ask for the list of what's included in writing.",
    },
    {
      q: "What should happen to our data if we leave a billing company?",
      a: "You should get your claims, payment and A/R history back in a usable format, and the business associate agreement must provide for patient information to be returned or destroyed where feasible.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Medical billing companies charge in one of three ways: a{" "}
        <strong>percentage of what they collect</strong> for you, a{" "}
        <strong>fee for each claim</strong> they send, or a <strong>flat monthly fee</strong>, often
        set per provider.{" "}
        <a
          href="https://www.tebra.com/theintake/practice-operations/billing-companies/how-much-should-i-charge-for-medical-billing-services"
          rel="noopener"
        >
          Tebra&apos;s guide to billing rates
        </a>{" "}
        says many billing teams quote 4–10% of collections and per-claim fees of $3 to $10, and its
        billing industry report found that 24.5% of billing companies using the percentage model
        charged 6–7% in 2022. Those are commonly quoted ranges, not a price list. What you&apos;ll
        pay depends on your specialty, your volume and, above all, what the fee covers.
      </p>
      <p>
        So the useful question isn&apos;t only &quot;what&apos;s the rate?&quot; It&apos;s
        &quot;what does this fee pay for, what does it leave out, and what will it cost us in a
        year?&quot;
      </p>
      <h2>The three pricing models, and what each one rewards</h2>
      <p>What a model pays for tells you where the billing company&apos;s attention will go.</p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Model</p>
              </th>
              <th scope="col">
                <p>You pay</p>
              </th>
              <th scope="col">
                <p>What it rewards</p>
              </th>
              <th scope="col">
                <p>Watch for</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Percentage of collections</p>
              </td>
              <td>
                <p>A share of the money collected each month</p>
              </td>
              <td>
                <p>Collecting money: follow-up, denials, old claims</p>
              </td>
              <td>
                <p>Which payments count, and a monthly minimum</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Per claim</p>
              </td>
              <td>
                <p>A fixed amount for each claim sent</p>
              </td>
              <td>
                <p>Sending claims</p>
              </td>
              <td>
                <p>Whether denial work and resubmissions are included</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Flat monthly or per provider</p>
              </td>
              <td>
                <p>The same amount each month</p>
              </td>
              <td>
                <p>Predictable work for both sides</p>
              </td>
              <td>
                <p>What happens when volume grows or work falls outside the scope</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>Percentage of collections</h3>
      <p>
        The billing company takes a share of what it collects for you each month. Its pay rises when
        your collections rise, so it has a reason to chase unpaid claims, work denials and appeal
        underpayments. That is the model&apos;s strength.
      </p>
      <p>
        Its weakness: your fee grows with your revenue even when the work doesn&apos;t. Read exactly
        which money the percentage applies to. Insurance payments only, or patient payments too,
        including those taken at your front desk?
      </p>
      <h3>Per claim</h3>
      <p>
        You pay a fixed amount for each claim the company sends. It&apos;s simple to budget, and
        your fee doesn&apos;t rise when a payer raises its rates.
      </p>
      <p>
        The catch is that the fee pays for sending claims, not for collecting on them. Ask whether a
        corrected claim, a resubmission or an appeal counts as a new claim. If follow-up and denial
        work cost extra, or aren&apos;t included at all, the low per-claim number may cover only
        part of the job.
      </p>
      <h3>Flat monthly or per provider</h3>
      <p>
        You pay the same fee each month, sometimes set per provider. It&apos;s the easiest to
        forecast. The questions are about scope: how many claims, providers and locations the fee
        assumes, and what triggers a price change.
      </p>
      <h2>Collections versus charges: what the percentage is a percentage of</h2>
      <p>A percentage quote means nothing until you know the base.</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Charges</strong> are what you bill, at your own fee schedule.
        </li>
        <li value={2}>
          <strong>Collections</strong> are what actually comes in: what payers allow under their own
          rates and contracts, less denials and unpaid patient balances.
        </li>
      </ul>
      <p>
        The same rate on a different base is a very different fee. If a practice bills $90,000 in a
        month and collects $40,000, 6% of collections is $2,400, but 6% of charges would be $5,400.
        Confirm the base in writing, and confirm whether refunds and payer take-backs reduce it.
      </p>
      <h2>What&apos;s included, and what often costs extra</h2>
      <p>
        Two quotes at the same rate can buy very different services. Ask about each of these by
        name:
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Eligibility checks</strong> before visits.
        </li>
        <li value={2}>
          <strong>Coding</strong> from the provider&apos;s notes, or only claim entry from codes
          your providers pick.
        </li>
        <li value={3}>
          <strong>Denial management and appeals.</strong>
        </li>
        <li value={4}>
          <strong>A/R follow-up</strong> on unpaid claims, by phone and portal.
        </li>
        <li value={5}>
          <strong>Patient statements</strong>, including printing and postage, and whether the
          company takes patients&apos; billing calls.
        </li>
        <li value={6}>
          <strong>Credentialing and payer enrollment</strong>, for new providers and revalidations.
        </li>
        <li value={7}>
          <strong>Old A/R</strong> left from your previous biller: whether they&apos;ll work it, and
          whether it&apos;s priced the same as new claims.
        </li>
        <li value={8}>
          <strong>Setup or onboarding fees</strong>, and any monthly minimum.
        </li>
        <li value={9}>
          <strong>Software and the clearinghouse</strong>: whether you keep paying for your own, or
          the company&apos;s are included.
        </li>
        <li value={10}>
          <strong>Reports</strong>: what you&apos;ll see each month without asking. Our page on{" "}
          <Link href="/services/reporting-and-analytics/">reporting and analytics</Link> lists the
          numbers worth seeing.
        </li>
      </ul>
      <h2>A worked example: the same practice, three quotes</h2>
      <p>
        These figures are an <strong>illustration</strong>, not market prices or Veloline MD&apos;s
        prices. They show how to compare quotes once you&apos;ve converted them to the same basis.
      </p>
      <p>
        Say a two-provider practice sends <strong>400 claims a month</strong> and collects{" "}
        <strong>$40,000 a month</strong> ($480,000 a year). It has three quotes, each covering the
        same work:
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Quote</p>
              </th>
              <th scope="col">
                <p>Monthly fee</p>
              </th>
              <th scope="col">
                <p>A year</p>
              </th>
              <th scope="col">
                <p>As a share of collections</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>A: 6% of collections</p>
              </td>
              <td>
                <p>$2,400</p>
              </td>
              <td>
                <p>$28,800</p>
              </td>
              <td>
                <p>6.0%</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>B: $5 per claim</p>
              </td>
              <td>
                <p>$2,000</p>
              </td>
              <td>
                <p>$24,000</p>
              </td>
              <td>
                <p>5.0%</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>C: $1,200 per provider, flat</p>
              </td>
              <td>
                <p>$2,400</p>
              </td>
              <td>
                <p>$28,800</p>
              </td>
              <td>
                <p>6.0%</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The last column is the one to compute for every quote you get:{" "}
        <strong>yearly fee ÷ yearly collections</strong>. It&apos;s your effective rate, and it lets
        you compare a per-claim or flat quote against a percentage quote fairly.
      </p>
      <p>Now change the practice:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Collections rise to $50,000 a month on the same 400 claims</strong> (better
          follow-up, or a payer raising its rates). Quote A rises to $3,000 a month. B stays at
          $2,000 and C at $2,400.
        </li>
        <li value={2}>
          <strong>Volume grows to 500 claims and $50,000 a month without a new provider.</strong> A
          rises to $3,000, B to $2,500, and C stays at $2,400.
        </li>
        <li value={3}>
          <strong>Collections fall to $32,000 a month</strong> while a big payer is slow. A falls to
          $1,920. B and C don&apos;t move.
        </li>
      </ul>
      <p>
        None of the three is cheapest in every case. Percentage pricing shares your ups and downs.
        Per-claim and flat pricing cost the same whether the money comes in or not, so check who is
        responsible for chasing it.
      </p>
      <p>
        Before you choose on price alone, check that the quotes really are for the same work. If
        quote B charges extra for denial work and patient statements, its 5.0% may turn out to be
        the most expensive of the three.
      </p>
      <h2>Comparing a quote with keeping billing in-house</h2>
      <p>
        Your in-house team has a cost too, and the same arithmetic applies:{" "}
        <strong>yearly in-house billing cost ÷ yearly collections</strong> gives your break-even
        rate. A quote below it costs less on paper.
      </p>
      <p>
        For a reference point on wages, the Bureau of Labor Statistics puts the{" "}
        <a
          href="https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm"
          rel="noopener"
        >
          median pay for medical records specialists
        </a>
        , the occupation that includes medical coders, at $51,140 a year in May 2025. For the
        example practice above, one employee at that wage would be 10.7% of its $480,000 in
        collections, before benefits, software and the clearinghouse. Your own payroll is the better
        number, and count who does the work when that person is out.
      </p>
      <p>
        The tool on our <Link href="/why-veloline/">Why Veloline MD page</Link> does this comparison
        with your own staff, salaries, benefits, software and collections. Our post on{" "}
        <Link href="/how-outsourced-medical-billing-services-increase-revenue-for-us-practices-in-2026/">
          when outsourced billing pays off
        </Link>{" "}
        walks through a full break-even example.
      </p>
      <h2>Medicare&apos;s rule on percentage fees</h2>
      <p>
        Percentage pricing is common, but Medicare limits it in one specific arrangement: when the
        billing company receives your Medicare payments itself.
      </p>
      <p>
        Under{" "}
        <a href="https://www.law.cornell.edu/cfr/text/42/424.73" rel="noopener">
          42 CFR 424.73(b)(3)
        </a>
        , Medicare may pay an agent that provides billing and collection services only if, among
        other conditions, the agent&apos;s compensation &quot;is not related in any way to the
        dollar amounts billed or collected&quot; and doesn&apos;t depend on actual collection.
        Payment is always made in the provider&apos;s name, and the provider must be able to change
        or revoke the agent&apos;s payment instructions at any time.{" "}
        <a href="https://www.law.cornell.edu/cfr/text/42/424.80" rel="noopener">
          42 CFR 424.80(b)(5)
        </a>{" "}
        applies the same conditions to suppliers, which Medicare{" "}
        <a href="https://www.law.cornell.edu/cfr/text/42/400.202" rel="noopener">
          defines
        </a>{" "}
        to include physicians and other practitioners.
      </p>
      <p>
        The{" "}
        <a
          href="https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c01.pdf"
          rel="noopener"
        >
          Medicare Claims Processing Manual, chapter 1, section 30.2.4
        </a>{" "}
        explains the limit: those conditions do not apply when the agent &quot;merely prepares
        bills&quot; and does not receive and negotiate the checks payable to the provider. Section
        30.2.5 adds that Medicare payments may go to a bank account in the provider&apos;s name
        only, under the provider&apos;s sole instructions.
      </p>
      <p>In practice, that means:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>
            A billing company paid a percentage should not be the one receiving your Medicare money.
          </strong>{" "}
          Medicare&apos;s payments should go into your practice&apos;s own account, and your
          practice should control it.
        </li>
        <li value={2}>
          <strong>A company that receives Medicare payments on your behalf</strong> has to be paid
          in a way that isn&apos;t tied to what is billed or collected.
        </li>
        <li value={3}>
          <strong>Medicaid has a parallel rule.</strong> Under{" "}
          <a href="https://www.ecfr.gov/current/title-42/section-447.10" rel="noopener">
            42 CFR 447.10(f)
          </a>
          , a billing agent that receives Medicaid payments in the provider&apos;s name must be paid
          based on the cost of processing the billing, not a percentage of the amount billed or
          collected.
        </li>
      </ul>
      <p>
        The government has also flagged a risk in percentage fees. In its{" "}
        <a
          href="https://www.govinfo.gov/content/pkg/FR-1998-12-18/html/98-33565.htm"
          rel="noopener"
        >
          1998 compliance guidance for third-party billing companies
        </a>
        , the HHS Office of Inspector General noted a longstanding concern that percentage billing
        arrangements may increase the risk of upcoding. That&apos;s a reason to keep reviewing how
        your claims are coded, whichever company bills them. For a contract you&apos;re unsure
        about, ask a healthcare attorney.
      </p>
      <h2>Medical billing contract terms to read before you sign</h2>
      <p>These terms decide what staying, or leaving, will cost.</p>
      <ol className="list-number">
        <li value={1}>
          <strong>Term and renewal.</strong> How long the first term runs, and whether it renews
          automatically.
        </li>
        <li value={2}>
          <strong>Termination.</strong> How much notice either side must give, and whether
          there&apos;s a fee for leaving early.
        </li>
        <li value={3}>
          <strong>Who works open claims after a switch.</strong> When you leave, claims already sent
          are still being paid and denied. Agree in writing who works them, for how long, and
          whether the old company is still paid a share of what comes in.
        </li>
        <li value={4}>
          <strong>Your data.</strong> You should get your claims, payment and A/R history back in a
          usable format when the contract ends. A billing company handles patient information for
          you, so{" "}
          <a href="https://www.law.cornell.edu/cfr/text/45/160.103" rel="noopener">
            HIPAA treats it as a business associate
          </a>{" "}
          and{" "}
          <a href="https://www.law.cornell.edu/cfr/text/45/164.502" rel="noopener">
            requires a written business associate agreement
          </a>
          . That agreement has to say what happens to patient information at termination: under{" "}
          <a href="https://www.law.cornell.edu/cfr/text/45/164.504" rel="noopener">
            45 CFR 164.504(e)(2)(ii)(J)
          </a>
          , it is returned or destroyed where feasible.
        </li>
        <li value={5}>
          <strong>Where payments go.</strong> Payers should pay into your practice&apos;s account.
          Check who can see and move the money.
        </li>
        <li value={6}>
          <strong>What triggers a price change.</strong> A new provider, a new location, a volume
          threshold, an annual increase.
        </li>
        <li value={7}>
          <strong>Reporting.</strong> Which reports you&apos;ll receive each month, and whether you
          can see your claims in the system yourself.
        </li>
      </ol>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team that handles
        eligibility, coding, claims, denials, A/R follow-up, payment posting, credentialing, audits
        and reporting. Our <Link href="/services/claims-submission/">claims submission</Link> page
        shows each stop a claim makes on its way to the payer. We don&apos;t publish a price list: a
        quote for your practice comes from the{" "}
        <Link href="/free-billing-audit/">free consultation</Link>, where we look at your volume,
        payers and what you need covered.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What percentage do medical billing companies take?</h3>
      <p>
        There is no standard rate. A guide from Tebra says many billing teams quote 4–10% of
        collections. Your rate depends on your specialty, volume and what the fee includes, so
        compare quotes on the same basis.
      </p>
      <h3>Is percentage-of-collections or per-claim billing cheaper?</h3>
      <p>
        It depends on your volume and your payers. Convert each quote into an effective rate, yearly
        fee divided by yearly collections, and check that each covers the same work. A per-claim
        quote that leaves out denial work can cost more than a percentage quote that includes it.
      </p>
      <h3>Can a billing company charge a percentage for Medicare claims?</h3>
      <p>
        Yes, with one limit. Under 42 CFR 424.73(b)(3), if the billing company receives your
        Medicare payments itself, its pay can&apos;t be tied to the amounts billed or collected.
        When Medicare pays into your own account and the company doesn&apos;t receive or negotiate
        those payments, Medicare&apos;s claims processing manual says the conditions don&apos;t
        apply.
      </p>
      <h3>What is usually not included in a billing company&apos;s fee?</h3>
      <p>
        It varies by company. Credentialing, patient statement printing and postage, work on old A/R
        from a previous biller, setup fees and the clearinghouse are the items most worth asking
        about. Ask for the list of what&apos;s included in writing.
      </p>
      <h3>What should happen to our data if we leave a billing company?</h3>
      <p>
        You should get your claims, payment and A/R history back in a usable format, and the
        business associate agreement must provide for patient information to be returned or
        destroyed where feasible.
      </p>
    </>
  );
}
