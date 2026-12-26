import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "physical-therapy-billing-coding-mistakes",
  title: "Physical Therapy Billing Mistakes: How to Spot and Fix Them",
  seoTitle: "Physical Therapy Billing Mistakes: How to Spot and Fix Them",
  description:
    "Seven physical therapy billing mistakes, from the 8-minute rule and GP/KX modifiers to plans of care and 97014, with how to spot and fix each one.",
  publishedAt: "2026-07-26T14:29:09.000Z",
  modifiedAt: "2026-10-15T19:58:32.784Z",
  showUpdated: true,
  related: {
    label: "The specialty",
    title: "Physical therapy billing",
    text: "Timed codes counted into units by the 8-minute rule, plans of care to keep signed, and therapy thresholds that need the KX modifier.",
    href: "/specialties/physical-therapy-billing/",
  },
  faqs: [
    {
      q: "What is the most common physical therapy billing mistake?",
      a: "There's no published ranking for PT alone. Unit counting under the 8-minute rule and missing modifiers (GP, KX, 59 or an X modifier) are decisions made on nearly every PT claim, so an error there repeats on every visit.",
    },
    {
      q: "How much do billing mistakes cost a PT practice?",
      a: "It depends on your payer mix, volume and which mistakes you have. Rather than lean on an industry average, recount a sample of your own claims and see what your denials cost with the denial cost calculator.",
    },
    {
      q: "What is the 8-minute rule in physical therapy billing?",
      a: "It's how Medicare turns time into units for timed therapy codes: add up the timed minutes in the session, then bill one unit for 8 to 22 minutes, two for 23 to 37, and so on in 15-minute steps.",
    },
    {
      q: "Do commercial payers follow the 8-minute rule?",
      a: "Some do. Many count each code on its own instead, billing a unit for any code with at least 8 minutes. Check each payer's policy and set your billing rules by payer.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Most of the money a physical therapy practice loses to billing goes in three places: how a
        session&apos;s minutes become units, which modifiers go on each line, and whether the
        plan-of-care paperwork was current on the date of service. None looks like much on one
        claim. They matter because the same mistake repeats on every visit until someone catches it.
      </p>
      <p>
        Below are seven common mistakes, with how to spot each in your own claims and how to fix it.
        The rules quoted are Medicare&apos;s; check each commercial payer&apos;s own policy.
      </p>
      <h2>The seven at a glance</h2>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Mistake</p>
              </th>
              <th scope="col">
                <p>How it shows up</p>
              </th>
              <th scope="col">
                <p>The fix</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Units counted code by code</p>
              </td>
              <td>
                <p>Medicare claims with fewer (or more) units than the minutes support</p>
              </td>
              <td>
                <p>Count total timed minutes first</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>GP or KX missing</p>
              </td>
              <td>
                <p>
                  Lines returned for a missing modifier, or therapy denied past the yearly threshold
                </p>
              </td>
              <td>
                <p>GP on every line; KX once the threshold is passed and the record supports it</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Code pairs without 59 or an X modifier</p>
              </td>
              <td>
                <p>One line of the pair denied</p>
              </td>
              <td>
                <p>Bill both only when done in separate intervals, with the right modifier</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Untimed codes billed by the minute</p>
              </td>
              <td>
                <p>Extra units on evaluations or group therapy</p>
              </td>
              <td>
                <p>One unit per session for untimed codes</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>97014 on a Medicare claim</p>
              </td>
              <td>
                <p>The e-stim line denied</p>
              </td>
              <td>
                <p>Bill G0283 to Medicare</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Plan of care not certified on time</p>
              </td>
              <td>
                <p>Visits that can&apos;t be paid until the plan is signed</p>
              </td>
              <td>
                <p>Track the signature date like a filing deadline</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Progress report overdue</p>
              </td>
              <td>
                <p>Visits denied on medical review</p>
              </td>
              <td>
                <p>Count treatment days, not weeks</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>1. Counting units code by code instead of by total minutes</h2>
      <p>
        Medicare counts timed units under the 8-minute rule: add up the minutes of every timed
        service in the session, then bill one unit for 8 to 22 minutes, two for 23 to 37, three for
        38 to 52, and so on in 15-minute steps (
        <a
          href="https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c05.pdf"
          rel="noopener"
        >
          Medicare Claims Processing Manual, ch. 5 §20.2
        </a>
        ).
      </p>
      <p>
        The usual mistake is counting each code on its own, the way many commercial payers do. For
        example, a session with 20 minutes of therapeutic exercise (97110) and 7 minutes of manual
        therapy (97140) has 27 timed minutes. Medicare pays two units: one of 97110 and one of
        97140. Counted code by code, the 7 minutes of manual therapy drop off and the claim goes out
        with one unit.
      </p>
      <p>
        The opposite error is riskier: 8 minutes of 97110 and 8 of 97140 make 16 timed minutes, one
        Medicare unit, not two. Billing two is an overpayment.
      </p>
      <p>
        <strong>Spot it:</strong> pull ten recent Medicare visits and recount the units from the
        documented total timed minutes. <strong>Fix it:</strong> count Medicare units from the
        total, and record each commercial payer&apos;s method in your billing rules. The unit table
        and worked examples are in our{" "}
        <Link href="/medicare-8-minute-rule/">guide to the Medicare 8-minute rule</Link>.
      </p>
      <h2>2. Missing GP, KX or CQ</h2>
      <p>
        Medicare wants a therapy modifier on every outpatient therapy line: GP for physical therapy,
        GO for occupational therapy and GN for speech-language pathology. A PT line without GP
        isn&apos;t paid as billed.
      </p>
      <p>
        KX matters once a patient&apos;s therapy for the year passes Medicare&apos;s threshold. For
        2026 the threshold is $2,480 for physical therapy and speech-language pathology combined (
        <a href="https://www.cms.gov/files/document/r13437cp.pdf" rel="noopener">
          CMS transmittal R13437CP
        </a>
        ). Above it, KX says the therapy is still medically necessary and the record shows why.
        Lines above the threshold without KX are denied, and claims past $3,000 in a year can be
        picked for targeted medical review (same source).
      </p>
      <p>
        The threshold counts the patient&apos;s therapy from every provider that year, not only
        yours, so your own visit count can understate it. Medicare&apos;s eligibility response shows
        how much has been used.
      </p>
      <p>
        CQ goes on a service a physical therapist assistant gave in whole or in part. Medicare pays
        those lines at a reduced rate, so leaving CQ off is an overpayment, not a shortcut.
      </p>
      <p>
        <strong>Spot it:</strong> search last month&apos;s Medicare lines for any without GP, and
        list patients near $2,480. <strong>Fix it:</strong> make GP a default on PT charges, and
        check the threshold before the first visit and as visits add up.
      </p>
      <h2>3. Billing code pairs without modifier 59 or an X modifier</h2>
      <p>
        Medicare&apos;s National Correct Coding Initiative (NCCI) edits pair codes it won&apos;t pay
        together on the same day unless they were separate services (
        <a
          href="https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits"
          rel="noopener"
        >
          CMS NCCI edits
        </a>
        ). In PT, a familiar pair is manual therapy (97140) with therapeutic activities (97530).
      </p>
      <p>
        When both were done in separate intervals, the code that the edit would deny needs modifier
        59 or, where one fits, a more specific X modifier: XE (separate encounter), XS (separate
        structure), XP (separate practitioner) or XU (unusual non-overlapping service).
      </p>
      <p>
        The mistake runs both ways. Leave the modifier off and one line is denied. Add it to every
        pair by habit and the claims say the work was separate when the notes may not show it.
      </p>
      <p>
        <strong>Spot it:</strong> look for denials on one line of a pair, and for 59 on nearly every
        visit. <strong>Fix it:</strong> add the modifier only when the notes show separate time for
        each.
      </p>
      <h2>4. Billing untimed codes by the minute</h2>
      <p>
        Some PT codes are billed once per session however long they take: the evaluations (97161,
        97162 and 97163, for low, moderate and high complexity), re-evaluation (97164), group
        therapy (97150) and unattended electrical stimulation. Billing them in units by the minute
        overbills. Billing a timed code as one unit regardless of minutes underbills.
      </p>
      <p>
        Evaluation complexity is its own trap: the same tier for every new patient, rather than the
        one the notes support, invites an audit or leaves money behind.
      </p>
      <p>
        <strong>Spot it:</strong> look for untimed codes with more than one unit.{" "}
        <strong>Fix it:</strong> mark each code as timed or untimed in your fee schedule so the
        system counts units correctly.
      </p>
      <h2>5. Billing 97014 to Medicare</h2>
      <p>
        Medicare doesn&apos;t accept 97014 for unattended electrical stimulation. It uses G0283
        instead (
        <a
          href="https://cms.gov/Regulations-and-Guidance/Guidance/Transmittals/downloads/ab03093.pdf"
          rel="noopener"
        >
          CMS transmittal AB-03-093
        </a>
        ). Many commercial payers still take 97014, so the right code depends on who you bill.
      </p>
      <p>
        <strong>Spot it:</strong> search Medicare claims for 97014. <strong>Fix it:</strong> map
        unattended e-stim to G0283 for Medicare and to the payer&apos;s code for everyone else.
      </p>
      <h2>6. A plan of care that wasn&apos;t certified on time</h2>
      <p>
        Medicare pays outpatient therapy only under a plan of care certified by the physician or
        non-physician practitioner. The certification is due within 30 days of the first treatment,
        and the plan is recertified at least every 90 days, or sooner if it changes significantly (
        <a
          href="https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/Downloads/bp102c15.pdf"
          rel="noopener"
        >
          Medicare Benefit Policy Manual, ch. 15 §220.1
        </a>
        ). A late certification can be accepted with the reason for the delay in the record, but
        that is a recovery, not a process.
      </p>
      <p>
        <strong>Spot it:</strong> list every open plan of care with its signature date and its
        90-day recertification date. <strong>Fix it:</strong> follow up for the signature as soon as
        the plan is sent, and check for it before claims go out.
      </p>
      <h2>7. Progress reports that are overdue</h2>
      <p>
        Medicare needs a progress report at least once every 10 treatment days, written by the
        therapist (same manual, §220.3). It counts treatment days, not calendar weeks: a patient
        seen twice a week is due about every five weeks. Missing reports surface on medical review,
        when the visits after the gap can be denied.
      </p>
      <p>
        <strong>Spot it:</strong> check which patients are within two or three visits of their tenth
        treatment day. <strong>Fix it:</strong> count treatment days in the schedule and prompt the
        therapist before the report is due.
      </p>
      <h2>Two habits that catch the rest</h2>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Check therapy benefits before the first visit.</strong> Many commercial plans
          limit visits per year or need approval before treatment starts. A visit past the limit is
          denied, and it&apos;s hard to recover once it has happened.
        </li>
        <li value={2}>
          <strong>File on time.</strong> Medicare&apos;s limit is 12 months from the date of service
          (
          <a
            href="https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-C/section-424.44"
            rel="noopener"
          >
            42 CFR 424.44
          </a>
          ). Commercial payers set their own limits, often shorter, in your contract.
        </li>
        <li value={3}>
          <strong>Read your denials by reason code.</strong> Sorting last quarter&apos;s denials by
          code shows which of the seven you have. The &quot;Denial decoder&quot; on our{" "}
          <Link href="/services/denial-management/">denial management page</Link> explains each
          code.
        </li>
      </ul>
      <h2>Frequently Asked Questions</h2>
      <h3>What is the most common physical therapy billing mistake?</h3>
      <p>
        There&apos;s no published ranking for PT alone. Unit counting under the 8-minute rule and
        missing modifiers (GP, KX, 59 or an X modifier) are decisions made on nearly every PT claim,
        so an error there repeats on every visit.
      </p>
      <h3>How much do billing mistakes cost a PT practice?</h3>
      <p>
        It depends on your payer mix, volume and which mistakes you have. Rather than lean on an
        industry average, recount a sample of your own claims and see what your denials cost with
        the <Link href="/denial-cost-calculator/">denial cost calculator</Link>.
      </p>
      <h3>What is the 8-minute rule in physical therapy billing?</h3>
      <p>
        It&apos;s how Medicare turns time into units for timed therapy codes: add up the timed
        minutes in the session, then bill one unit for 8 to 22 minutes, two for 23 to 37, and so on
        in 15-minute steps.
      </p>
      <h3>Do commercial payers follow the 8-minute rule?</h3>
      <p>
        Some do. Many count each code on its own instead, billing a unit for any code with at least
        8 minutes. Check each payer&apos;s policy and set your billing rules by payer.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team that bills for
        physical therapy practices: units counted under the 8-minute rule, the GP, KX and CQ
        modifiers, plans of care checked before claims go out, and denials worked to their cause.
        The <Link href="/specialties/physical-therapy-billing/">physical therapy billing page</Link>{" "}
        sets out what we handle, and its tool, &quot;Count a session&apos;s units&quot;, works
        through any session. If you&apos;d like a second look at your own claims, book a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
    </>
  );
}
