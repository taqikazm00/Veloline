import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "prior-authorization-rules-2026-2027",
  title: "Prior Authorization Rules 2026–27: What Practices Must Know",
  seoTitle: "Prior Authorization Rules 2026–27: What Practices Must Know",
  description:
    "CMS prior authorization rule 2026: the 72-hour and 7-day decision deadlines, specific denial reasons, the 2027 API, WISeR in six states, and what to do now.",
  publishedAt: "2026-10-15T14:00:00.000Z",
  modifiedAt: "2026-12-01T11:02:00.234Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Denial management",
    text: "Every denial traced to its cause, corrected or appealed, and stopped from repeating.",
    href: "/services/denial-management/",
  },
  faqs: [
    {
      q: "Does the 7-day prior authorization rule apply to commercial insurance?",
      a: "No. The 72-hour and 7-day decision times in CMS-0057-F apply to Medicare Advantage plans, Medicaid and CHIP fee-for-service programs, and Medicaid and CHIP managed care plans. Employer-sponsored and other commercial plans aren't covered by the rule, and Qualified Health Plans on the federal exchanges are excluded from the decision times.",
    },
    {
      q: "When do payers have to offer the Prior Authorization API?",
      a: "Covered payers must have it in place beginning January 1, 2027, with exact compliance dates varying by payer type. Your practice will use it through your EHR or practice management system, so ask your vendor about its plans.",
    },
    {
      q: "Does CMS-0057-F apply to prescription drugs?",
      a: "No. None of the rule's prior authorization policies, including the decision times and the denial-reason requirement, apply to prior authorization for drugs.",
    },
    {
      q: "What is the WISeR model, and which states does it cover?",
      a: "WISeR is a CMS model that adds prior authorization, or pre-payment review, for selected services in Original Medicare from January 1, 2026 to December 31, 2031. It covers Arizona, New Jersey, Ohio, Oklahoma, Texas and Washington, and doesn't apply to Medicare Advantage patients.",
    },
    {
      q: "What should we do when a prior authorization is denied?",
      a: "Read the specific reason the payer gave and sort it: send missing documentation and resubmit, correct a wrong code or site of service, or ask for reconsideration or appeal when the record supports the service. Record the appeal deadline from the denial notice in your log the same day.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Since January 1, 2026, the{" "}
        <a
          href="https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f"
          rel="noopener"
        >
          CMS Interoperability and Prior Authorization final rule (CMS-0057-F)
        </a>{" "}
        has required Medicare Advantage plans, Medicaid and CHIP fee-for-service programs, and
        Medicaid and CHIP managed care plans to decide prior authorization requests within 72 hours
        for urgent requests and seven calendar days for standard ones, and to give a specific reason
        whenever they deny one. By January 1, 2027, those payers must also offer a Prior
        Authorization API that lets your systems see what needs authorization and send requests
        electronically. Separately, Original Medicare began requiring prior authorization or
        pre-payment review for a short list of services in six states under a model called WISeR.
      </p>
      <p>
        None of this applies to every patient you see. The rule names its payers, and
        employer-sponsored and other commercial plans aren&apos;t among them. Prescription drugs are
        left out entirely. So the first job for your practice is knowing which of your
        patients&apos; plans the rules cover, and then using what they give you: a deadline you can
        hold the plan to, and a denial reason you can act on.
      </p>
      <h2>Why it matters to a small practice</h2>
      <p>
        Prior authorization is one of the heaviest administrative loads a practice carries. In the{" "}
        <a
          href="https://www.ama-assn.org/press-center/ama-press-releases/ama-survey-prior-authorization-reform-pledge-falls-short-physicians"
          rel="noopener"
        >
          2025 AMA Prior Authorization Physician Survey
        </a>{" "}
        of 1,000 practicing physicians, respondents reported completing an average of 40 prior
        authorizations per physician each week, spending an average of 13 hours of physician and
        staff time on them weekly, and 40% said they employ staff who work only on prior
        authorization. Nearly one in three (32%) said requests are often or always denied.
      </p>
      <p>
        The CMS rule doesn&apos;t reduce how many authorizations you need. It sets deadlines and
        requires explanations, which gives your staff something firm to track and follow up on.
      </p>
      <h2>Who the CMS rule covers</h2>
      <p>
        CMS calls the payers covered by the rule &quot;impacted payers&quot;. Here is what applies
        to each, from the{" "}
        <a
          href="https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f"
          rel="noopener"
        >
          CMS fact sheet
        </a>
        :
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Payer</p>
              </th>
              <th scope="col">
                <p>72-hour / 7-day decisions</p>
              </th>
              <th scope="col">
                <p>Specific denial reason</p>
              </th>
              <th scope="col">
                <p>Public metrics</p>
              </th>
              <th scope="col">
                <p>Prior Authorization API</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Medicare Advantage plans</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Medicaid and CHIP fee-for-service programs</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Medicaid managed care plans and CHIP managed care entities</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Qualified Health Plans on the federally facilitated exchanges</p>
              </td>
              <td>
                <p>No</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>Not covered by the rule:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Employer-sponsored and other commercial plans</strong> outside that list. Their
          prior authorization rules come from the plan, the contract and any state law that applies,
          not from CMS-0057-F.
        </li>
        <li value={2}>
          <strong>Original Medicare.</strong> It isn&apos;t one of the rule&apos;s impacted payers.
          WISeR, covered below, is a separate program.
        </li>
        <li value={3}>
          <strong>Drugs.</strong> None of the rule&apos;s prior authorization policies apply to
          prior authorization for drugs, on any plan.
        </li>
      </ul>
      <h2>The dates</h2>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Date</p>
              </th>
              <th scope="col">
                <p>What changed or changes</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>January 1, 2026</p>
              </td>
              <td>
                <p>
                  Decisions within 72 hours (expedited) or 7 calendar days (standard); a specific
                  reason for every denial
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>March 31, 2026</p>
              </td>
              <td>
                <p>
                  Payers&apos; first public prior authorization metrics due, posted on their
                  websites
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>January 1, 2027</p>
              </td>
              <td>
                <p>
                  Prior Authorization API required, plus prior authorization data in the
                  payers&apos; other data-sharing APIs (compliance dates vary by payer type)
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>2027 and 2028 performance years</p>
              </td>
              <td>
                <p>
                  New MIPS measure, &quot;Electronic Prior Authorization&quot;: optional to report
                  for 2027; from 2028, clinicians attest to at least one electronic request through
                  a payer&apos;s API, or claim an exclusion
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>The 72-hour and 7-day decisions</h3>
      <p>
        An expedited (urgent) request must get a decision within 72 hours, and a standard request
        within seven calendar days. Calendar days include weekends and holidays. If a covered plan
        goes past those limits on a request you sent, note it in your log and raise it with the
        plan. Your record of when you sent the request is what makes that conversation possible, so
        keep the confirmation each portal, fax or electronic submission gives you.
      </p>
      <h3>A specific reason for every denial</h3>
      <p>
        Since 2026, covered payers must give a specific reason when they deny a prior authorization
        request, however the request was sent and however the decision comes back: portal, fax,
        email, mail or phone. CMS says the point is to let providers fix and resubmit a request when
        that&apos;s possible. The rule doesn&apos;t replace the denial notices some payers already
        have to send to patients or providers; those continue.
      </p>
      <h3>Public metrics</h3>
      <p>
        Each covered payer must post prior authorization metrics on its website every year, with the
        first set due March 31, 2026. It is worth looking up the figures for the plans that cover
        most of your patients, so you know what to expect from each.
      </p>
      <h3>The Prior Authorization API, January 2027</h3>
      <p>
        By January 1, 2027, each covered payer must run a Prior Authorization API that lists the
        items and services needing authorization, identifies the documentation each one requires,
        and accepts a request and returns a response. The response must say whether the request is
        approved (and when the approval ends), denied (with a specific reason) or needs more
        information.
      </p>
      <p>
        Your practice reaches that API through your EHR or practice management software, not on its
        own. Ask your vendor now whether, and when, it will connect to your main covered
        payers&apos; APIs. Until it does, the portals and fax lines you use today remain the way in.
      </p>
      <h2>WISeR: prior authorization comes to Original Medicare in six states</h2>
      <p>
        The{" "}
        <a href="https://www.cms.gov/priorities/innovation/innovation-models/wiser" rel="noopener">
          WISeR (Wasteful and Inappropriate Service Reduction) Model
        </a>{" "}
        runs from January 1, 2026 to December 31, 2031 in Original Medicare. It uses technology
        companies, with review by licensed clinicians, to check whether selected services meet
        Medicare&apos;s existing coverage rules. Examples CMS gives are skin and tissue substitutes,
        electrical nerve stimulator implants, and knee arthroscopy for knee osteoarthritis.
        Inpatient-only services, emergency services and services that would put the patient at
        substantial risk if delayed are excluded.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>State</p>
              </th>
              <th scope="col">
                <p>Medicare Administrative Contractor (MAC)</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Arizona</p>
              </td>
              <td>
                <p>JF Noridian</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>New Jersey</p>
              </td>
              <td>
                <p>JL Novitas</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Ohio</p>
              </td>
              <td>
                <p>J15 CGS</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Oklahoma</p>
              </td>
              <td>
                <p>JH Novitas</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Texas</p>
              </td>
              <td>
                <p>JH Novitas</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Washington</p>
              </td>
              <td>
                <p>JF Noridian</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        For a selected service in one of these states, the provider chooses: send a prior
        authorization request (to the model participant directly, or through the MAC, which forwards
        it), or skip it and have the claim go through medical review before it is paid. WISeR
        doesn&apos;t change what Medicare covers or what it pays for a covered service, and it
        doesn&apos;t apply to Medicare Advantage patients. CMS says providers with a record of
        compliance may be exempted from WISeR review in the future.
      </p>
      <p>
        If you deliver any of the selected services to Original Medicare patients in these states,
        read CMS&apos;s{" "}
        <a
          href="https://www.cms.gov/priorities/innovation/files/wiser-provider-supplier-guide.pdf"
          rel="noopener"
        >
          WISeR provider and supplier operational guide
        </a>{" "}
        and decide, service by service, which route you will take.
      </p>
      <h2>Build a prior authorization log</h2>
      <p>
        The new deadlines and denial reasons are only useful if someone tracks them. A shared log,
        one line per request, is enough to start:
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Column</p>
              </th>
              <th scope="col">
                <p>Why it&apos;s there</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Internal account number and visit date</p>
              </td>
              <td>
                <p>Links the request to the visit and the claim</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Payer and plan type (MA, Medicaid, exchange, employer, Original Medicare)</p>
              </td>
              <td>
                <p>Tells you which rules apply</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Service and codes requested</p>
              </td>
              <td>
                <p>So the claim matches what was approved</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Urgent or standard</p>
              </td>
              <td>
                <p>Sets the decision deadline</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Date and method sent, with confirmation</p>
              </td>
              <td>
                <p>Your proof of when the clock started</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Decision due date</p>
              </td>
              <td>
                <p>
                  72 hours or 7 calendar days for covered payers; the plan&apos;s own terms for
                  others
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Decision and date received</p>
              </td>
              <td>
                <p>Shows whether the plan met its deadline</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Authorization number, approved units and valid dates</p>
              </td>
              <td>
                <p>So the claim can show it, and a date change triggers a recheck</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Denial reason, word for word</p>
              </td>
              <td>
                <p>Drives the next step</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Next step, owner and due date</p>
              </td>
              <td>
                <p>So nothing waits on a desk</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Keep patient details in your practice management system and use the account number in the
        log. Review open requests every day, and look at the month&apos;s denials by payer and
        reason once a month.
      </p>
      <h2>What to do with a denial reason</h2>
      <p>Read the reason before doing anything else, then sort it:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Missing or incomplete documentation.</strong> Send what the plan named and
          resubmit the request. This is the case the denial-reason requirement was meant to help.
        </li>
        <li value={2}>
          <strong>Wrong code, units or site of service.</strong> Correct the request to match what
          the provider is actually ordering and resubmit.
        </li>
        <li value={3}>
          <strong>The plan&apos;s criteria aren&apos;t met.</strong> Compare the plan&apos;s
          published criteria with the note. If the record supports the service, ask for the
          reconsideration or appeal the denial notice describes, or a peer-to-peer review if the
          plan offers one, and attach the notes that answer the stated reason. If the record
          doesn&apos;t support it, the provider and patient decide what happens next.
        </li>
        <li value={4}>
          <strong>Not a covered benefit.</strong> This one is about the plan, not the paperwork. The
          patient needs to know before the service, not after.
        </li>
      </ul>
      <p>
        The denial notice, or the plan&apos;s provider manual, sets out how and by when to challenge
        a denial. Copy that deadline into the log the day the denial arrives.
      </p>
      <p>
        If a service is performed without a required authorization, the claim is likely to come back
        denied with reason code{" "}
        <a href="https://x12.org/codes/claim-adjustment-reason-codes" rel="noopener">
          197
        </a>{" "}
        (&quot;Precertification/authorization/notification/pre-treatment absent&quot;). Our post on{" "}
        <Link href="/top-reasons-medical-claims-denied-how-to-stop-it/">
          why medical claims get denied
        </Link>{" "}
        covers what to do with that and other common denials.
      </p>
      <h2>Start with the eligibility check</h2>
      <p>
        Most prior authorization problems begin before anyone asks for one. An eligibility check
        before the visit tells you who the patient&apos;s payer really is and what kind of plan it
        is: Medicare Advantage or Original Medicare, Medicaid managed care or fee-for-service, an
        exchange plan or an employer plan. That answer tells you which rules apply, whether WISeR
        could apply, and whether the plan requires a referral or authorization for the service at
        all.
      </p>
      <p>
        Check again when the patient says anything has changed, when a visit moves to a new date, or
        when the number of visits grows past what was approved.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. Our{" "}
        <Link href="/services/eligibility-verification/">eligibility verification</Link> work checks
        coverage before the visit and flags to your team any referral or authorization the plan
        requires. Our <Link href="/services/denial-management/">denial management</Link> work reads
        each claim denial&apos;s codes, corrects, resubmits or appeals the claim, and traces repeat
        denials back to the step that caused them; its tool, &quot;The denial decoder&quot;,
        explains the common codes. To look at your own denials first, start with a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>Does the 7-day prior authorization rule apply to commercial insurance?</h3>
      <p>
        No. The 72-hour and 7-day decision times in CMS-0057-F apply to Medicare Advantage plans,
        Medicaid and CHIP fee-for-service programs, and Medicaid and CHIP managed care plans.
        Employer-sponsored and other commercial plans aren&apos;t covered by the rule, and Qualified
        Health Plans on the federal exchanges are excluded from the decision times.
      </p>
      <h3>When do payers have to offer the Prior Authorization API?</h3>
      <p>
        Covered payers must have it in place beginning January 1, 2027, with exact compliance dates
        varying by payer type. Your practice will use it through your EHR or practice management
        system, so ask your vendor about its plans.
      </p>
      <h3>Does CMS-0057-F apply to prescription drugs?</h3>
      <p>
        No. None of the rule&apos;s prior authorization policies, including the decision times and
        the denial-reason requirement, apply to prior authorization for drugs.
      </p>
      <h3>What is the WISeR model, and which states does it cover?</h3>
      <p>
        WISeR is a CMS model that adds prior authorization, or pre-payment review, for selected
        services in Original Medicare from January 1, 2026 to December 31, 2031. It covers Arizona,
        New Jersey, Ohio, Oklahoma, Texas and Washington, and doesn&apos;t apply to Medicare
        Advantage patients.
      </p>
      <h3>What should we do when a prior authorization is denied?</h3>
      <p>
        Read the specific reason the payer gave and sort it: send missing documentation and
        resubmit, correct a wrong code or site of service, or ask for reconsideration or appeal when
        the record supports the service. Record the appeal deadline from the denial notice in your
        log the same day.
      </p>
    </>
  );
}
