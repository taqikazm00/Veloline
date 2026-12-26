import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "2027-medicare-physician-fee-schedule",
  title: "2027 Medicare Fee Schedule: The Pay Fix and What Changes",
  seoTitle: "2027 Medicare Fee Schedule: The Pay Fix and What Changes",
  description:
    "2027 Medicare fee schedule: Congress offset the 2.31% cut, holding the conversion factor near $33.40. What still changes: same-day visits, G2211, telehealth.",
  publishedAt: "2026-10-15T14:00:00.000Z",
  modifiedAt: "2026-12-24T07:44:29.360Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Reporting & analytics",
    text: "Clear monthly reporting on collections, denials and A/R.",
    href: "/services/reporting-and-analytics/",
  },
  faqs: [
    {
      q: "What is the 2027 Medicare conversion factor?",
      a: "For services from January 1 through March 31, 2027 it is about $33.40 for most practices and about $33.57 for qualifying participants in an Advanced APM, after the increase Congress added in December 2026. CMS's final rule had set $32.63 and $32.95. Those lower figures apply from April 1 unless the second bill Congress passed becomes law.",
    },
    {
      q: "Is Medicare physician pay going down in 2027?",
      a: "Not at the start of the year. A law signed on December 12, 2026 offsets the 2.31% cut through March 31, 2027. A second bill, passed on December 20, would offset it for the rest of the year. Pay for individual services can still change, because each code's relative values change every year.",
    },
    {
      q: "Does the pay fix stop the same-day visit reduction?",
      a: "No. From January 1, 2027, when a modifier 25 office visit and a procedure with a 0-day global period fall on the same day, the higher-paid service is paid in full and the other is paid 20% less.",
    },
    {
      q: "What happens to G2211 in 2027?",
      a: "CMS replaces the G2211 add-on code with a modifier on the visit code that raises the visit's payment by 16%. A second modifier adds 32% for practitioners in Shared Savings Program or LEAD Model ACOs.",
    },
    {
      q: "Can Medicare patients still have telehealth visits at home in 2027?",
      a: "Yes. Under current law, Medicare patients can receive telehealth at home, including audio-only visits, through December 31, 2027. Two new telehealth modifiers, BB and BC, are required from January 1, 2027 where they apply.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Medicare physician pay starts 2027 about level with 2026. CMS&apos;s{" "}
        <a
          href="https://www.cms.gov/newsroom/fact-sheets/calendar-year-cy-2027-medicare-physician-fee-schedule-final-rule"
          rel="noopener"
        >
          final rule
        </a>{" "}
        set a conversion factor of $32.63 for most practices, a cut of 2.31% from $33.40. Then
        Congress stepped in: a{" "}
        <a href="https://www.congress.gov/119/bills/hr1520/BILLS-119hr1520enr.pdf" rel="noopener">
          stopgap law
        </a>{" "}
        signed on December 12, 2026 adds 2.365% to services furnished from January 1 through March
        31, 2027, which brings the figure back to about $33.40.
      </p>
      <p>
        What happens from April 1 depends on a second bill, the Health Care Extenders and
        Improvement Act. Congress passed it on December 20, 2026, attached to an older bill,{" "}
        <a
          href="https://www.congress.gov/bill/119th-congress/house-bill/2290/all-actions"
          rel="noopener"
        >
          H.R. 2290
        </a>
        , and it carries the same increase through December 31, 2027. It was sent to the President
        on December 22 and had not been signed when we last checked, on December 24. If it
        doesn&apos;t become law, the conversion factor drops to $32.63 on April 1.
      </p>
      <p>
        The rest of the final rule still takes effect on January 1, 2027. CMS pays less when an
        office visit and a minor procedure happen on the same day, replaces the G2211 add-on code
        with a modifier on the visit, and tightens the rules for remote monitoring.
      </p>
      <h2>2026 and 2027 side by side</h2>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>
                  <br />
                </p>
              </th>
              <th scope="col">
                <p>2026</p>
              </th>
              <th scope="col">
                <p>2027</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Conversion factor, most practices (not a qualifying APM participant)</p>
              </td>
              <td>
                <p>$33.40</p>
              </td>
              <td>
                <p>
                  About $33.40 through March 31 by law; $32.63 after that unless the second bill is
                  signed
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Conversion factor, qualifying APM participants</p>
              </td>
              <td>
                <p>$33.57</p>
              </td>
              <td>
                <p>
                  About $33.57 through March 31 by law; $32.95 after that unless the second bill is
                  signed
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Temporary increase set by Congress</p>
              </td>
              <td>
                <p>2.5%</p>
              </td>
              <td>
                <p>2.365%, or 1.864% for qualifying APM participants</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Office visit (modifier 25) on the same day as a 0-day global procedure</p>
              </td>
              <td>
                <p>Both paid in full</p>
              </td>
              <td>
                <p>Higher-paid service at 100%, the other at 80%</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Visit complexity add-on</p>
              </td>
              <td>
                <p>Code G2211, added to the visit</p>
              </td>
              <td>
                <p>A modifier on the visit code that adds 16%</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Remote monitoring (RPM, RTM)</p>
              </td>
              <td>
                <p>The 2026 rules</p>
              </td>
              <td>
                <p>Initiating visit required; practice-employed staff only from 2029</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Telehealth to the patient&apos;s home</p>
              </td>
              <td>
                <p>Allowed</p>
              </td>
              <td>
                <p>Allowed through December 31, 2027, by law</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The two &quot;about&quot; figures are our arithmetic: $32.6286 × 1.02365 = $33.40, and
        $32.9548 × 1.01864 = $33.57. We had not seen CMS publish the adjusted conversion factors by
        December 24, 2026, so load the fee schedule your Medicare Administrative Contractor (MAC)
        posts rather than these.
      </p>
      <h2>Why the cut was coming, and what cancels it</h2>
      <p>
        Medicare pays each service by multiplying its relative value units (RVUs) by a dollar
        amount, the conversion factor, then adjusting for local costs. Since 2026 there are two
        conversion factors: one for qualifying participants in an Advanced Alternative Payment Model
        (APM), and one for everyone else.
      </p>
      <p>
        The yearly updates set by law are small: +0.25% for most practices and +0.75% for qualifying
        APM participants. For 2027, CMS also took off an estimated 0.12% for changes to RVUs. The
        cut came from what was due to go away. Congress had raised 2026 payments by 2.5% for one
        year only, and without that increase the conversion factor lands 2.31% lower.
      </p>
      <p>
        The new increase of 2.365% is sized to cancel that. It is temporary too: it keeps 2027 pay
        about where 2026 pay was, and it does not carry into 2028.
      </p>
      <h2>What it means in dollars</h2>
      <p>
        <strong>An illustration.</strong> Say your practice is paid $500,000 a year in Medicare
        allowed amounts, spread evenly, with the same mix of services.
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>If the second bill becomes law,</strong> the conversion factor costs you close to
          nothing in 2027.
        </li>
        <li value={2}>
          <strong>If it doesn&apos;t,</strong> the 2.31% cut applies from April through December:
          $500,000 × 9/12 × 2.31% = about <strong>$8,660</strong>.
        </li>
      </ul>
      <p>
        For a single code, the arithmetic is the same. A code worth 3.00 total RVUs (an example,
        before the local adjustment) pays 3.00 × $33.40 = $100.20 at the higher figure and 3.00 ×
        $32.63 = $97.89 at the lower one.
      </p>
      <p>
        A level conversion factor doesn&apos;t mean level pay. Each code&apos;s RVUs change from
        year to year, so some of your codes go up and some go down. And the other changes below hit
        some practices much harder than others. Reprice your most-billed codes with the 2027 values
        rather than assuming nothing moved.
      </p>
      <h2>Office visit and procedure on the same day</h2>
      <p>
        This is the change with the biggest effect on some practices, and Congress left it in place.
        In 2026, when a physician sees a patient for a significant, separately identifiable problem
        and does a procedure in the same encounter, the visit (billed with modifier 25) and the
        procedure are both paid in full.
      </p>
      <p>
        From January 1, 2027, when a separately identifiable office/outpatient visit billed with
        modifier 25 is furnished on the same day as a procedure with a{" "}
        <strong>0-day global period</strong>, by the same physician or a physician of the same
        specialty in the same group practice, the higher-paid service is paid in full and the other
        services that day are paid 20% less. CMS had proposed a 50% reduction, and to include
        procedures with 10- and 90-day global periods; it dropped both after comments. CMS says it
        believes the older method duplicates payment for work that overlaps.
      </p>
      <p>
        <strong>An illustration, with made-up amounts.</strong> A visit allowed at $110 and a 0-day
        procedure allowed at $200 on the same day were paid $310 in 2026. In 2027 the procedure, as
        the higher-paid service, is paid $200 and the visit $88, for $288. That is $22 less for that
        encounter.
      </p>
      <p>To put a figure on it for your practice:</p>
      <ul className="list-bullet">
        <li value={1}>
          Run a report of the last 12 months of office visits with modifier 25 billed on the same
          day as a procedure with a 0-day global period, by provider.
        </li>
        <li value={2}>
          Total the allowed amount of the lower-paid service on each of those days. A fifth of that
          is roughly what the change takes in a year.
        </li>
        <li value={3}>
          Check the documentation on a sample of those visits. A visit billed beside a procedure
          needs to stand on its own clearly.
        </li>
      </ul>
      <h2>G2211 becomes a modifier</h2>
      <p>
        G2211 was Medicare&apos;s office visit complexity add-on code. Through December 31, 2026 it
        is a separate code billed beside the visit, paid at a flat rate whatever the level of the
        visit.
      </p>
      <p>
        From January 1, 2027, CMS replaces it with a modifier on the visit code itself that raises
        the visit&apos;s payment by 16%, so a higher-level visit gets a larger add-on than a
        lower-level one. A second modifier raises the visit&apos;s payment by 32% for practitioners
        in a Medicare Shared Savings Program ACO (including the ACO Primary Care Flex model) or a
        LEAD Model ACO, and can be used for any of their Medicare patients, not only those assigned
        to the ACO.
      </p>
      <p>
        Check how often your providers billed G2211 in 2026 and on which visit levels, and have your
        charge entry and claim scrubber rules use the modifier for visits from January 1, 2027.
      </p>
      <h2>Remote patient and therapeutic monitoring</h2>
      <p>
        For practices billing remote physiologic monitoring (RPM) or remote therapeutic monitoring
        (RTM), two rules apply from January 1, 2027:
      </p>
      <ul className="list-bullet">
        <li value={1}>RTM is only for established patients.</li>
        <li value={2}>
          A face-to-face initiating visit, in person or by telehealth, is required when RPM or RTM
          starts. The billing practitioner has to discuss the monitoring at that visit, and it has
          to be a visit Medicare pays for separately.
        </li>
      </ul>
      <p>
        CMS also finalized that RPM and RTM will be paid only when the work is done by clinical
        staff employed by the practice, not by contractors, but delayed that rule to January 1,
        2029. Some of the codes&apos; values change as well, so check your 2027 rates. If your
        monitoring program relies on a vendor&apos;s staff, use the two years to plan.
      </p>
      <h2>Telehealth through 2027</h2>
      <p>
        Neither December bill changes Medicare&apos;s telehealth dates. The Consolidated
        Appropriations Act, 2026 had already extended them. According to CMS&apos;s{" "}
        <a
          href="https://www.cms.gov/files/document/telehealth-faq-updated-10-09-2026.pdf"
          rel="noopener"
        >
          telehealth FAQ
        </a>
        , patients can receive telehealth anywhere in the United States, including at home, through
        December 31, 2027, and audio-only visits at home are allowed through the same date. From
        January 1, 2028, outside behavioral health, patients will generally need to be in a medical
        facility in a rural area again.
      </p>
      <p>
        Two new telehealth modifiers are required from January 1, 2027: <strong>BB</strong>, for
        telehealth furnished through a virtual platform the practitioner contracts with or pays to
        use, and <strong>BC</strong>, for telehealth services furnished incident to a
        physician&apos;s or practitioner&apos;s service. They don&apos;t change what Medicare pays,
        but claims need them where they apply.
      </p>
      <h2>Other changes in brief</h2>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Group visits:</strong> new codes and payment for shared medical appointments,
          which can also be furnished by telehealth.
        </li>
        <li value={2}>
          <strong>Advance care planning:</strong> two new codes for planning done by clinical staff
          under direct supervision, with CPT 99497 and 99498 kept for the billing
          practitioner&apos;s own time.
        </li>
        <li value={3}>
          <strong>Outpatient therapy:</strong> the KX modifier threshold rises to $2,540 for
          physical therapy and speech-language pathology combined, and $2,540 for occupational
          therapy.
        </li>
        <li value={4}>
          <strong>Practice expense:</strong> a move away from old specialty survey data in how
          practice expense RVUs are set, phased in over 2027 and 2028.
        </li>
      </ul>
      <p>
        The full list is in the{" "}
        <a
          href="https://www.federalregister.gov/documents/2026/11/09/2026-22743/medicare-and-medicaid-programs-cy-2027-payment-policies-under-the-physician-fee-schedule-and-other"
          rel="noopener"
        >
          final rule in the Federal Register
        </a>
        , published on November 9, 2026.
      </p>
      <h2>What to do now</h2>
      <ol className="list-number">
        <li value={1}>
          <strong>Load the right fee schedule, and be ready to load another.</strong> Payments for
          January through March should match the higher conversion factor. If the second bill
          isn&apos;t signed, a lower one applies to services from April 1.
        </li>
        <li value={2}>
          <strong>Find every contract priced off Medicare.</strong> If any of your commercial or
          Medicare Advantage contracts pay a percentage of the Medicare fee schedule, check which
          year&apos;s schedule each one uses, and whether it follows a mid-year change.
        </li>
        <li value={3}>
          <strong>Size the same-day visit change.</strong> Run the modifier 25 report above for
          0-day procedures, by provider, and put a dollar figure on it.
        </li>
        <li value={4}>
          <strong>Use the modifier in place of G2211</strong> for visits from January 1, 2027.
        </li>
        <li value={5}>
          <strong>Check your monitoring program.</strong> Is there an initiating visit on file for
          each patient who starts RPM or RTM, and who will deliver the work from 2029?
        </li>
        <li value={6}>
          <strong>Add the telehealth modifiers.</strong> Set up BB and BC where they apply.
        </li>
        <li value={7}>
          <strong>Check the first remittances.</strong> Compare January&apos;s paid amounts with the
          fee schedule you loaded, code by code, so an old rate doesn&apos;t go unnoticed.
        </li>
      </ol>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. Our{" "}
        <Link href="/services/reporting-and-analytics/">reporting and analytics</Link> work breaks
        your revenue down by payer, provider and service and compares payments with what you should
        have been paid, which is where a fee schedule change shows up first. The page&apos;s tool,
        &quot;The four numbers to watch&quot;, explains the measures worth tracking each month. To
        look at what 2027 could mean for your own codes and payers, start with a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is the 2027 Medicare conversion factor?</h3>
      <p>
        For services from January 1 through March 31, 2027 it is about $33.40 for most practices and
        about $33.57 for qualifying participants in an Advanced APM, after the increase Congress
        added in December 2026. CMS&apos;s final rule had set $32.63 and $32.95. Those lower figures
        apply from April 1 unless the second bill Congress passed becomes law.
      </p>
      <h3>Is Medicare physician pay going down in 2027?</h3>
      <p>
        Not at the start of the year. A law signed on December 12, 2026 offsets the 2.31% cut
        through March 31, 2027. A second bill, passed on December 20, would offset it for the rest
        of the year. Pay for individual services can still change, because each code&apos;s relative
        values change every year.
      </p>
      <h3>Does the pay fix stop the same-day visit reduction?</h3>
      <p>
        No. From January 1, 2027, when a modifier 25 office visit and a procedure with a 0-day
        global period fall on the same day, the higher-paid service is paid in full and the other is
        paid 20% less.
      </p>
      <h3>What happens to G2211 in 2027?</h3>
      <p>
        CMS replaces the G2211 add-on code with a modifier on the visit code that raises the
        visit&apos;s payment by 16%. A second modifier adds 32% for practitioners in Shared Savings
        Program or LEAD Model ACOs.
      </p>
      <h3>Can Medicare patients still have telehealth visits at home in 2027?</h3>
      <p>
        Yes. Under current law, Medicare patients can receive telehealth at home, including
        audio-only visits, through December 31, 2027. Two new telehealth modifiers, BB and BC, are
        required from January 1, 2027 where they apply.
      </p>
    </>
  );
}
