import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "what-is-point-of-care-cna-in-nursing-homes",
  title: "Point of Care CNA: POC Login, Charting and Common Mistakes",
  seoTitle: "Point of Care CNA: POC Login, Charting and Common Mistakes",
  description:
    "What point of care (POC) means for CNAs: how to sign in to PointClickCare POC, what to chart each shift, and the charting mistakes to avoid.",
  publishedAt: "2026-03-23T16:03:35.000Z",
  modifiedAt: "2026-11-22T10:20:40.773Z",
  showUpdated: true,
  related: {
    label: "The specialty",
    title: "Home health billing",
    text: "30-day payment periods grouped from OASIS data, a notice of admission due within five days, and a signed plan of care before the final claim.",
    href: "/specialties/home-health-billing/",
  },
  faqs: [
    {
      q: "What is point of care for a CNA?",
      a: "Point of care is where a CNA gives care, usually at the resident's side. Point of care charting means recording that care there and then, on a kiosk, tablet or phone, instead of later from memory.",
    },
    {
      q: "Is POC CNA a certification?",
      a: 'No. There is no separate point of care certification. Nurse aides in certified nursing homes complete a state-approved training program of at least 75 hours and are listed on their state\'s nurse aide registry. "Point of care" describes how they chart.',
    },
    {
      q: "How do I log in to PointClickCare POC?",
      a: "Use your facility's kiosk or PointClickCare link, or PointClickCare's sign-in page at login.pointclickcare.com, with the username and password your facility gave you. If you're locked out, your facility's PointClickCare administrator resets it.",
    },
    {
      q: "What should a CNA chart in POC?",
      a: "The tasks on each resident's care plan: activities of daily living and how much help was needed, vital signs and weights, meals and fluids, bowel and bladder, observations, and any refusals.",
    },
    {
      q: "What should a CNA do if a resident refuses care?",
      a: 'Chart the refusal in POC, not "not done", and tell the nurse. Refusals are part of the record and may need a care plan change.',
    },
    {
      q: "Why does CNA charting affect nursing home payment?",
      a: "Aide documentation is one of the sources for the resident's MDS assessment, and Medicare's payment for skilled stays (PDPM), and many states' Medicaid rates, are set largely from the MDS.",
    },
    {
      q: "Can Veloline MD reset my POC password?",
      a: "No. Veloline MD is a billing and credentialing company with no access to PointClickCare. Your facility's PointClickCare administrator can reset it.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Point of care (POC) is wherever a certified nursing assistant (CNA) gives care: the
        resident&apos;s room, the bathroom, the dining room. A &quot;point of care CNA&quot; charts
        that care there and then, on a kiosk, tablet or phone, instead of from memory at the end of
        the shift. In most nursing homes the software is PointClickCare, and its CNA charting module
        is called Point of Care, so &quot;POC&quot; is also the name of the app.
      </p>
      <blockquote>
        <strong>Looking for the POC login?</strong> Veloline MD isn&apos;t PointClickCare and
        can&apos;t see or reset your account. Sign in through your facility&apos;s own kiosk or
        PointClickCare link, or at PointClickCare&apos;s sign-in page,{" "}
        <a href="https://login.pointclickcare.com/home/userLogin.xhtml" rel="noopener">
          login.pointclickcare.com
        </a>
        . Your username and password come from your facility, so if you&apos;re locked out, ask the
        nurse on duty or your facility&apos;s PointClickCare administrator.
      </blockquote>
      <h2>What &quot;point of care&quot; means for a CNA</h2>
      <p>
        &quot;Point of care&quot; describes how and where the work is charted. It is not a job title
        or a credential. There is no separate &quot;POC CNA&quot; certification: every nurse aide in
        a Medicare- or Medicaid-certified nursing home completes a state-approved training program
        of at least 75 hours and is listed on the state&apos;s nurse aide registry (
        <a href="https://www.law.cornell.edu/cfr/text/42/483.35" rel="noopener">
          42 CFR 483.35(d)
        </a>{" "}
        and{" "}
        <a href="https://www.law.cornell.edu/cfr/text/42/483.152" rel="noopener">
          § 483.152
        </a>
        ). What changes with point of care is the timing. The care and the record of it happen
        together, at the resident&apos;s side.
      </p>
      <h2>How CNAs sign in to POC</h2>
      <p>Each facility sets POC up its own way, and decides which devices you use:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>A kiosk on the unit:</strong> a touch screen on the wall, signed in with your own
          username and password.
        </li>
        <li value={2}>
          <strong>A tablet or phone:</strong> a facility device, or the mobile app where the
          facility allows it.
        </li>
        <li value={3}>
          <strong>Your own login, always.</strong> Never chart under a co-worker&apos;s account, and
          sign out before you walk away. The record shows who charted what, and when.
        </li>
      </ul>
      <p>
        If your password has expired or your account is locked, ask your facility: its
        PointClickCare administrator sets up accounts and resets them.
      </p>
      <h2>What CNAs chart in POC</h2>
      <p>
        What appears on your POC screen comes from each resident&apos;s care plan, so the task list
        differs from resident to resident. Typical entries are:
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Activities of daily living (ADLs):</strong> bed mobility, transfers, walking,
          eating, toileting, personal hygiene, bathing and dressing. For each, how much help the
          resident needed and how many staff gave it.
        </li>
        <li value={2}>
          <strong>Measurements:</strong> vital signs, weights, meal and fluid intake, and output.
        </li>
        <li value={3}>
          <strong>Bowel and bladder:</strong> continence and toileting.
        </li>
        <li value={4}>
          <strong>Observations:</strong> mood, behavior, pain, and skin changes you saw, then
          reported to the nurse.
        </li>
        <li value={5}>
          <strong>Refusals:</strong> if a resident refuses care, chart the refusal and tell the
          nurse. &quot;Refused&quot; and &quot;not done&quot; are different answers.
        </li>
      </ul>
      <h2>The charting mistakes that cause problems</h2>
      <ol className="list-number">
        <li value={1}>
          <strong>Charting at the end of the shift.</strong> Memory blurs twelve residents into one.
          Chart each task when you finish it.
        </li>
        <li value={2}>
          <strong>Copying the last answer.</strong> Picking the same support level every shift,
          whatever happened, makes the record useless to the nurse and the assessor.
        </li>
        <li value={3}>
          <strong>Charting care before you give it, or care you didn&apos;t give.</strong> A record
          must match what happened, when it happened.
        </li>
        <li value={4}>
          <strong>Leaving gaps.</strong> A blank is usually read as &quot;not done&quot;.
        </li>
        <li value={5}>
          <strong>Guessing the support level.</strong> If the resident did most of a transfer
          themselves, don&apos;t chart that you did it for them, and the other way round. The level
          drives the care plan and the facility&apos;s assessments.
        </li>
        <li value={6}>
          <strong>Charting instead of telling.</strong> POC records a change in a resident&apos;s
          condition, but the nurse still needs to hear it from you, straight away.
        </li>
      </ol>
      <h2>Why CNA charting affects what a facility is paid</h2>
      <p>
        <strong>In a nursing home,</strong> the nurse assessor uses aide documentation over the
        look-back period as one of the sources for the resident&apos;s Minimum Data Set (MDS)
        assessment, including its functional items in Section GG (
        <a href="https://www.law.cornell.edu/cfr/text/42/483.20" rel="noopener">
          42 CFR § 483.20
        </a>
        ). For skilled stays, Medicare pays through the Patient Driven Payment Model (PDPM), which
        classifies each resident largely from the MDS, functional scores included (
        <a
          href="https://www.cms.gov/medicare/payment/prospective-payment-systems/skilled-nursing-facility-snf"
          rel="noopener"
        >
          CMS: Skilled Nursing Facility PPS
        </a>
        ). Many state Medicaid programs set nursing home rates from MDS data too. Charting that
        understates the help a resident needs can understate the assessment, and charting that
        overstates it is a finding waiting to happen in an audit.
      </p>
      <p>
        <strong>In home care and home health,</strong> the aide&apos;s visit note is the record of
        the visit. Medicaid-funded personal care and home health visits must also be checked by
        electronic visit verification (EVV): under the 21st Century Cures Act, states had to require
        EVV for personal care services by January 2020 and for home health services by January 2023
        (
        <a
          href="https://www.medicaid.gov/medicaid/home-community-based-services/home-community-based-services-guidance-additional-resources/electronic-visit-verification"
          rel="noopener"
        >
          Medicaid.gov: Electronic Visit Verification
        </a>
        ). A visit whose note and EVV record don&apos;t match is a claim a payer can question or
        deny.
      </p>
      <h2>For agency owners and administrators: a documentation checklist</h2>
      <ul className="list-bullet">
        <li value={1}>
          Every aide signs in with their own login, and a login is switched off the day its owner
          leaves.
        </li>
        <li value={2}>
          Visit notes match the EVV record: the date, start and end times, the service and the
          place.
        </li>
        <li value={3}>
          A written rule for when charting is done: before leaving the home, or by the end of the
          shift.
        </li>
        <li value={4}>
          A nurse or supervisor reviews aide notes every week for gaps, copied entries and refusals
          no one followed up.
        </li>
        <li value={5}>
          The care plan and the aide&apos;s task list match, and a change goes into both.
        </li>
        <li value={6}>
          Each aide&apos;s training, registry or certification status, and competency checks are on
          file and current.
        </li>
        <li value={7}>
          Your Medicaid and Medicare enrollments, licenses and NPI records are current. A lapsed
          enrollment stops payment however good the charting is.
        </li>
      </ul>
      <p>
        For the full version to print for your office, with the rule behind each item and a section
        for Medicare home health,{" "}
        <Link href="/home-care-documentation-checklist/">
          get the free home care documentation checklist
        </Link>
        .
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing and credentialing company, not a software vendor, and we
        don&apos;t support PointClickCare or any EHR. We work with home health and home care
        agencies on enrolling with Medicaid and other payers, and on billing. See{" "}
        <Link href="/specialties/home-health-billing/">home health billing</Link> and{" "}
        <Link href="/services/credentialing-and-enrollment/">credentialing and enrollment</Link>. If
        your agency&apos;s claims keep coming back over documentation or enrollment problems, a{" "}
        <Link href="/free-billing-audit/">free consultation</Link> is a good place to start.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is point of care for a CNA?</h3>
      <p>
        Point of care is where a CNA gives care, usually at the resident&apos;s side. Point of care
        charting means recording that care there and then, on a kiosk, tablet or phone, instead of
        later from memory.
      </p>
      <h3>Is POC CNA a certification?</h3>
      <p>
        No. There is no separate point of care certification. Nurse aides in certified nursing homes
        complete a state-approved training program of at least 75 hours and are listed on their
        state&apos;s nurse aide registry. &quot;Point of care&quot; describes how they chart.
      </p>
      <h3>How do I log in to PointClickCare POC?</h3>
      <p>
        Use your facility&apos;s kiosk or PointClickCare link, or PointClickCare&apos;s sign-in page
        at login.pointclickcare.com, with the username and password your facility gave you. If
        you&apos;re locked out, your facility&apos;s PointClickCare administrator resets it.
      </p>
      <h3>What should a CNA chart in POC?</h3>
      <p>
        The tasks on each resident&apos;s care plan: activities of daily living and how much help
        was needed, vital signs and weights, meals and fluids, bowel and bladder, observations, and
        any refusals.
      </p>
      <h3>What should a CNA do if a resident refuses care?</h3>
      <p>
        Chart the refusal in POC, not &quot;not done&quot;, and tell the nurse. Refusals are part of
        the record and may need a care plan change.
      </p>
      <h3>Why does CNA charting affect nursing home payment?</h3>
      <p>
        Aide documentation is one of the sources for the resident&apos;s MDS assessment, and
        Medicare&apos;s payment for skilled stays (PDPM), and many states&apos; Medicaid rates, are
        set largely from the MDS.
      </p>
      <h3>Can Veloline MD reset my POC password?</h3>
      <p>
        No. Veloline MD is a billing and credentialing company with no access to PointClickCare.
        Your facility&apos;s PointClickCare administrator can reset it.
      </p>
    </>
  );
}
