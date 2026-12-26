import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "behavioral-health-billing-stop-losing-30-to-denials",
  title: "Behavioral Health Billing Denials: Causes and Fixes",
  seoTitle: "Behavioral Health Billing Denials: Causes and Fixes",
  description:
    "Behavioral health billing denials mostly come from time codes, carve-out plans, telehealth details and thin notes. Here is each cause and how to stop it.",
  publishedAt: "2026-07-26T08:43:38.000Z",
  modifiedAt: "2026-10-15T19:58:32.195Z",
  showUpdated: true,
  related: {
    label: "The specialty",
    title: "Behavioral health billing",
    text: "Psychotherapy billed by its minutes, add-ons for therapy in medication visits, telehealth rules, and benefits often run by a separate company.",
    href: "/specialties/behavioral-health-billing/",
  },
  faqs: [
    {
      q: "Why are mental health claims denied?",
      a: "Most often for a time code the note doesn't support, an add-on billed without its E/M visit, a claim sent to the wrong company, a missing authorization or telehealth detail, a clinician who isn't enrolled, or a note that doesn't show medical necessity.",
    },
    {
      q: "Which code do I bill for a 50-minute therapy session?",
      a: "90834, which covers 38 to 52 minutes of psychotherapy. 90837 needs 53 minutes or more, documented in the note.",
    },
    {
      q: "Can I bill 90837 with an E/M visit on the same day?",
      a: "No. When psychotherapy is part of an E/M visit, it is billed with the add-on codes 90833, 90836 or 90838, chosen by the same time ranges.",
    },
    {
      q: "How quickly should a denied claim be resubmitted?",
      a: "As soon as the cause is fixed, and well inside the payer's deadline for corrected claims or appeals. Waiting risks missing that deadline and losing the claim.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Most behavioral health billing denials come from a short list of causes: a psychotherapy
        code the minutes in the note don&apos;t support, an add-on code billed without its E/M
        visit, a claim sent to the health plan when a separate company manages the mental health
        benefit, a telehealth claim missing what the payer asks for, and notes that don&apos;t show
        time or medical necessity. Each one can be caught before the claim goes out, at the front
        desk or in the note.
      </p>
      <p>
        Here is each cause, the reason code it usually comes back with on your remittance, and what
        to change.
      </p>
      <h2>Psychotherapy is billed by the minute</h2>
      <p>
        The standalone psychotherapy codes are chosen by the time spent in psychotherapy with the
        patient or a family member, not by the length of the appointment:
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Code</p>
              </th>
              <th scope="col">
                <p>Time in psychotherapy</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>90832</p>
              </td>
              <td>
                <p>16 to 37 minutes</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>90834</p>
              </td>
              <td>
                <p>38 to 52 minutes</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>90837</p>
              </td>
              <td>
                <p>53 minutes or more</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Less than 16 minutes isn&apos;t reported as psychotherapy. Medicare&apos;s contractors
        expect the exact time in the record (
        <a href="https://www.CGSMedicare.com/pdf/psychotherapy_checklist.pdf" rel="noopener">
          CGS fact sheet for LCD L34353
        </a>
        ), and any payer that reviews a note will look for it.
      </p>
      <p>Where practices go wrong:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Billing the slot, not the session.</strong> A 45-minute appointment where therapy
          ran 36 minutes is 90832, not 90834.
        </li>
        <li value={2}>
          <strong>Time that isn&apos;t in the note.</strong> No minutes, or the same &quot;45
          minutes&quot; pasted into every note, leaves nothing to support the code if the payer asks
          for records, and a paid claim can be taken back after a review.
        </li>
        <li value={3}>
          <strong>90837 by habit.</strong> The 60-minute code needs 53 minutes documented. A
          clinician who bills it for nearly every session should expect payers to ask for notes.
        </li>
      </ul>
      <h2>Therapy in a medication visit uses the add-on codes</h2>
      <p>
        When a psychiatrist, psychiatric nurse practitioner or other prescriber does an E/M visit
        and psychotherapy in the same visit, the therapy is billed with an add-on code beside the
        E/M code, never with 90832, 90834 or 90837:
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Add-on code</p>
              </th>
              <th scope="col">
                <p>Psychotherapy time</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>90833</p>
              </td>
              <td>
                <p>16 to 37 minutes</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>90836</p>
              </td>
              <td>
                <p>38 to 52 minutes</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>90838</p>
              </td>
              <td>
                <p>53 minutes or more</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Two rules cause most denials here. First, the add-on can&apos;t stand alone: without the E/M
        line on the same claim, it is denied. Second, the two services have to be separate in the
        note. Minutes spent on the E/M work (the medication review, the history, the decisions)
        don&apos;t count toward the psychotherapy time, and therapy minutes don&apos;t count toward
        an E/M level chosen by time.
      </p>
      <p>
        Interactive complexity, 90785, is another add-on, billed with psychotherapy or an evaluation
        when something specific made communication harder, such as using play equipment with a
        child. The note has to say what it was.
      </p>
      <p>
        The behavioral health page&apos;s tool,{" "}
        <Link href="/specialties/behavioral-health-billing/">
          &quot;Find the psychotherapy code&quot;
        </Link>
        , gives the code from the minutes and whether there was an E/M visit.
      </p>
      <h2>Evaluations: 90791 and 90792</h2>
      <p>
        A psychiatric diagnostic evaluation is 90791, or 90792 when a prescriber adds medical
        services such as a medication review or a physical exam. Psychologists, counselors and
        social workers bill 90791; 90792 is for clinicians who can provide medical services.
      </p>
      <p>
        Two rules to know. Under Medicare&apos;s National Correct Coding Initiative, the same
        practitioner doesn&apos;t report either code with an E/M or psychotherapy code on the same
        date (
        <a
          href="https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits/medicare-ncci-policy-manual"
          rel="noopener"
        >
          NCCI Policy Manual, chapter XI
        </a>
        ). And Medicare contractors cover the evaluation once at the start of an illness, with
        exceptions set out in their coverage policy (
        <a href="https://www.CGSMedicare.com/pdf/psychotherapy_checklist.pdf" rel="noopener">
          CGS
        </a>
        ), so a repeat evaluation needs a documented reason. The full comparison is in{" "}
        <Link href="/cpt-90791-vs-cpt-90792/">CPT 90791 vs 90792</Link>.
      </p>
      <h2>The plan on the card may not process the claim</h2>
      <p>
        Many health plans hand their mental health benefits to a separate behavioral health company,
        often called a carve-out. The card names the health plan, but therapy claims go to the other
        company, with its own payer ID and its own network. A claim sent to the medical plan comes
        back with reason code 109: not covered by this payer, send it to the correct one (
        <a href="https://x12.org/codes/claim-adjustment-reason-codes" rel="noopener">
          X12 claim adjustment reason codes
        </a>
        ).
      </p>
      <p>Before the first session, check:</p>
      <ul className="list-bullet">
        <li value={1}>
          Which company manages the behavioral health benefit. A separate behavioral health phone
          number on the card is the usual clue; confirm it with the plan.
        </li>
        <li value={2}>
          Whether this clinician, not just the practice, is in that company&apos;s network.
        </li>
        <li value={3}>
          The copay, coinsurance and deductible for outpatient mental health, in the office and by
          telehealth.
        </li>
        <li value={4}>
          Any limit on sessions, and whether the plan requires authorization for the service.
        </li>
        <li value={5}>
          The coverage dates, so a plan that ended doesn&apos;t surface weeks later as reason code
          27, &quot;expenses incurred after coverage terminated&quot;.
        </li>
      </ul>
      <p>Check again at each new plan year and whenever a patient mentions a new job or plan.</p>
      <h2>Session limits and authorizations</h2>
      <p>
        Some plans limit the number of covered sessions, within what mental health parity law
        allows, or require authorization for certain services, most often intensive outpatient and
        partial hospitalization programs. An authorization covers a set number of sessions between
        two dates.
      </p>
      <p>
        Keep your own log for each patient who has one: the authorization number, sessions approved,
        sessions used and the end date. Ask the plan about more sessions before the last approved
        one, not after. A session past the limit comes back as reason code 119 (benefit maximum
        reached), and one with no authorization as 197.
      </p>
      <h2>Telehealth claims</h2>
      <p>
        Video and phone sessions use the same psychotherapy codes, plus the details each payer asks
        for:
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Place of service.</strong> CMS&apos;s code set has POS 02 for telehealth when the
          patient isn&apos;t at home and POS 10 when they are (
          <a
            href="https://www.cms.gov/medicare/coding-billing/place-of-service-codes/code-sets"
            rel="noopener"
          >
            CMS place of service codes
          </a>
          ). Some payers want the office&apos;s place of service instead, with a telehealth
          modifier.
        </li>
        <li value={2}>
          <strong>Modifier.</strong> Payers that ask for one commonly use 95 for a live video visit,
          and 93 for an audio-only visit where they cover audio-only care.
        </li>
        <li value={3}>
          <strong>The note.</strong> It should say the session was by video or phone and where the
          patient was.
        </li>
      </ul>
      <p>
        The rules differ between Medicare, each state&apos;s Medicaid program and each commercial
        plan, and they have changed often since 2020. Check the payer&apos;s current telehealth
        policy, not last year&apos;s.
      </p>
      <h2>Each clinician enrolled with each plan</h2>
      <p>
        A claim for a clinician who isn&apos;t credentialed with the plan, or with the company that
        runs its behavioral health network, is denied or paid as out of network. Medicare has
        enrolled marriage and family therapists and mental health counselors since January 1, 2024 (
        <a
          href="https://www.cms.gov/medicare/payment/fee-schedules/physician-fee-schedule/marriage-family-therapists-mental-health-counselors"
          rel="noopener"
        >
          CMS
        </a>
        ), so a practice with those clinicians may have Medicare enrollments to set up as well.
        Start{" "}
        <Link href="/services/credentialing-and-enrollment/">credentialing and enrollment</Link>{" "}
        well before a new clinician&apos;s first session.
      </p>
      <h2>Notes that show medical necessity</h2>
      <p>
        Payers pay for psychotherapy that is medically necessary, and the note is the evidence. One
        Medicare contractor&apos;s checklist (
        <a href="https://www.CGSMedicare.com/pdf/psychotherapy_checklist.pdf" rel="noopener">
          CGS
        </a>
        ) asks for the time, the type of therapy and how often, the diagnosis, symptoms, functional
        status, a focused mental status exam, the treatment plan with progress, and the
        clinician&apos;s name, credentials and signature.
      </p>
      <p>
        A note that reads the same every week, with no change in symptoms or goals, is hard to
        defend when a payer reviews ongoing treatment. Medical-necessity denials come back as reason
        code 50.
      </p>
      <h2>Filing deadlines and working denials</h2>
      <p>
        Each payer sets a deadline for filing claims. Medicare&apos;s is 12 months from the date of
        service (
        <a
          href="https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-C/section-424.44"
          rel="noopener"
        >
          42 CFR 424.44
        </a>
        ); commercial plans and behavioral health companies set their own in their contracts, often
        shorter. Late claims come back as reason code 29, and corrections and appeals have deadlines
        of their own.
      </p>
      <p>A simple routine:</p>
      <ol className="list-number">
        <li value={1}>Look at denials every week, not when someone has time.</li>
        <li value={2}>
          Sort them by reason code and payer. The same code from the same payer twice is a process
          problem, not bad luck.
        </li>
        <li value={3}>
          Fix the cause where it starts: the note template, the front-desk check or the
          authorization log.
        </li>
        <li value={4}>Keep each payer&apos;s appeal deadline beside every open denial.</li>
      </ol>
      <h2>Frequently Asked Questions</h2>
      <h3>Why are mental health claims denied?</h3>
      <p>
        Most often for a time code the note doesn&apos;t support, an add-on billed without its E/M
        visit, a claim sent to the wrong company, a missing authorization or telehealth detail, a
        clinician who isn&apos;t enrolled, or a note that doesn&apos;t show medical necessity.
      </p>
      <h3>Which code do I bill for a 50-minute therapy session?</h3>
      <p>
        90834, which covers 38 to 52 minutes of psychotherapy. 90837 needs 53 minutes or more,
        documented in the note.
      </p>
      <h3>Can I bill 90837 with an E/M visit on the same day?</h3>
      <p>
        No. When psychotherapy is part of an E/M visit, it is billed with the add-on codes 90833,
        90836 or 90838, chosen by the same time ranges.
      </p>
      <h3>How quickly should a denied claim be resubmitted?</h3>
      <p>
        As soon as the cause is fixed, and well inside the payer&apos;s deadline for corrected
        claims or appeals. Waiting risks missing that deadline and losing the claim.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team, and{" "}
        <Link href="/specialties/behavioral-health-billing/">behavioral health billing</Link> is one
        of the specialties it handles: benefits checked before the first session, psychotherapy
        coded from the documented time, claims sent to the company that processes them, and{" "}
        <Link href="/services/denial-management/">denial management</Link> that traces each denial
        to its cause. The denial management page&apos;s tool, &quot;The denial decoder&quot;,
        explains the common reason codes in plain words. To have someone look at your own denials,
        book a <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
    </>
  );
}
