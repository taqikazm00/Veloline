import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "medicare-8-minute-rule",
  title: "Medicare 8-Minute Rule: How to Bill Timed Therapy Units",
  seoTitle: "Medicare 8-Minute Rule: How to Bill Timed Therapy Units",
  description:
    "The Medicare 8-minute rule: how to count timed therapy units, the unit chart from the CMS manual, worked examples, and the documentation Medicare requires.",
  publishedAt: "2026-03-16T15:53:44.000Z",
  modifiedAt: "2026-10-15T19:58:31.996Z",
  showUpdated: true,
  related: {
    label: "The specialty",
    title: "Physical therapy billing",
    text: "Timed codes counted into units by the 8-minute rule, plans of care to keep signed, and therapy thresholds that need the KX modifier.",
    href: "/specialties/physical-therapy-billing/",
  },
  faqs: [
    {
      q: "What is the 8-minute rule in Medicare?",
      a: "The 8-minute rule is a billing guideline that allows providers to bill one unit of therapy if at least 8 minutes of service is provided.",
    },
    {
      q: "How many minutes equal one unit?",
      a: "A unit stands for 15 minutes; a total of 8 to 22 timed minutes bills one unit.",
    },
    {
      q: "Can you bill for less than 8 minutes?",
      a: "No, services under 8 minutes are not billable under Medicare rules when only one service is provided that day.",
    },
    {
      q: "What is the difference between 8 min rule and rule of eights?",
      a: "The Medicare rule combines total time, while the rule of eights applies time separately to each service.",
    },
    {
      q: "Does the 8-minute rule apply to all CPT codes?",
      a: "No, it only applies to time-based CPT codes, not service-based codes.",
    },
    {
      q: "What happens if you misuse the 8-minute rule?",
      a: "Incorrect billing can lead to claim denials, audits, and financial penalties.",
    },
    {
      q: "Can multiple services be combined?",
      a: "Yes, total time across services can be combined to calculate billable units.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Under the Medicare 8-minute rule, you add up all the minutes of timed therapy services given
        to a patient in one day, then bill one 15-minute unit for each full 15 minutes. If 8 or more
        minutes are left over, they count as one more unit. Fewer than 8 minutes of a single timed
        service in a day can&apos;t be billed.
      </p>
      <p>
        The rule decides how many units a PT, OT or speech therapy visit is paid for, so a counting
        error repeats on every claim. Below are the unit chart, CMS&apos;s own examples and the
        mistakes to check for.
      </p>
      <h2>What Is the Medicare 8-Minute Rule?</h2>
      <p>
        {
          "The Medicare 8-minute rule is how the Centers for Medicare & Medicaid Services counts units for time-based therapy codes. It is set out in the"
        }{" "}
        <a
          href="https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c05.pdf"
          rel="noopener"
        >
          Medicare Claims Processing Manual, Chapter 5, Section 20.2
        </a>
        .
      </p>
      <p>It applies mainly to outpatient therapy:</p>
      <ul className="list-bullet">
        <li value={1}>Physical therapy</li>
        <li value={2}>Occupational therapy</li>
        <li value={3}>Speech-language pathology</li>
      </ul>
      <p>The core idea:</p>
      <ul className="list-bullet">
        <li value={1}>
          A provider must spend at least 8 minutes of direct, one-on-one therapy with a patient to
          bill one unit of a time-based CPT code.
        </li>
      </ul>
      <p>
        Each unit stands for 15 minutes of treatment, and the units billed rise with the total timed
        minutes.
      </p>
      <h2>How the 8-Minute Rule Works</h2>
      <h3>Time-Based Unit Calculation</h3>
      <p>The chart in the CMS manual:</p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Total timed minutes</p>
              </th>
              <th scope="col">
                <p>Units billed</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Less than 8</p>
              </td>
              <td>
                <p>0 (not billable, when only one service is provided that day)</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>8 to 22</p>
              </td>
              <td>
                <p>1</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>23 to 37</p>
              </td>
              <td>
                <p>2</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>38 to 52</p>
              </td>
              <td>
                <p>3</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>53 to 67</p>
              </td>
              <td>
                <p>4</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>68 to 82</p>
              </td>
              <td>
                <p>5</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>This pattern continues in 15-minute increments.</p>
      <h3>Key Principle</h3>
      <p>
        To bill an additional unit, the minutes left over after the full 15-minute units must total
        at least 8.
      </p>
      <h2>Example of the 8-Minute Rule</h2>
      <ul className="list-bullet">
        <li value={1}>20 minutes of timed therapy falls within 8 to 22 minutes: 1 billable unit</li>
        <li value={2}>30 timed minutes falls within 23 to 37 minutes: 2 billable units</li>
      </ul>
      <h2>What Services Follow the 8-Minute Rule?</h2>
      <p>The rule applies only to time-based CPT codes, also called constant attendance codes.</p>
      <h3>Examples of Time-Based Services:</h3>
      <ul className="list-bullet">
        <li value={1}>Therapeutic exercise (97110)</li>
        <li value={2}>Manual therapy (97140)</li>
        <li value={3}>Neuromuscular re-education (97112)</li>
        <li value={4}>Gait training (97116)</li>
      </ul>
      <p>These services require direct, one-on-one patient contact to count.</p>
      <h3>Services That Do NOT Follow the Rule</h3>
      <p>
        Some services are untimed or service-based, which means they are billed once regardless of
        how long they took. Examples:
      </p>
      <ul className="list-bullet">
        <li value={1}>Initial evaluations</li>
        <li value={2}>Hot or cold packs</li>
        <li value={3}>Unattended electrical stimulation</li>
      </ul>
      <h2>Combining Multiple Services</h2>
      <p>Most mistakes happen when more than one timed service is given in a session.</p>
      <h3>Key Rule</h3>
      <ul className="list-bullet">
        <li value={1}>Total time from all time-based services is combined</li>
        <li value={2}>Units are calculated from the total time</li>
        <li value={3}>The units go to the services that took the most time</li>
        <li value={4}>Any service performed for 15 minutes or more gets at least one unit</li>
      </ul>
      <p>
        For example, 10 minutes of therapeutic exercise and 10 minutes of manual therapy total 20
        minutes: 1 unit billed. Because both services took the same time, bill one unit of either
        code. If one service took longer, the unit goes to the service with the greater time.
      </p>
      <h3>Worked Examples From the CMS Manual</h3>
      <p>These come from Section 20.2&apos;s own examples:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>
            33 minutes of therapeutic exercise (97110) and 7 minutes of manual therapy (97140), 40
            minutes in total.
          </strong>{" "}
          40 minutes is 3 units. Bill 2 units of 97110 and 1 unit of 97140: the first 30 minutes of
          97110 make two full units, and the 7 minutes of 97140 beat the 3 minutes of 97110 left
          over.
        </li>
        <li value={2}>
          <strong>
            20 minutes of neuromuscular re-education (97112) and 20 minutes of therapeutic exercise
            (97110), 40 minutes in total.
          </strong>{" "}
          3 units. Each service ran at least 15 minutes, so each gets at least one unit. Bill 2
          units of either code and 1 of the other, never 3 of one.
        </li>
        <li value={3}>
          <strong>
            18 minutes of 97110, 13 minutes of 97140, 10 minutes of gait training (97116) and 8
            minutes of ultrasound (97035), 49 minutes in total.
          </strong>{" "}
          Only 3 units, because 49 minutes is below 53. Bill 1 unit each of 97110, 97116 and 97140.
          The ultrasound isn&apos;t billed, but it is still documented.
        </li>
      </ul>
      <p>
        The last example is the one to remember: the total minutes cap the units, however many
        services were given.
      </p>
      <h2>Who Uses the Medicare 8-Minute Rule?</h2>
      <p>The Medicare 8-minute rule is used in outpatient settings, including:</p>
      <ul className="list-bullet">
        <li value={1}>Private therapy practices</li>
        <li value={2}>Rehabilitation centers</li>
        <li value={3}>Skilled nursing facilities</li>
        <li value={4}>Hospital outpatient departments</li>
        <li value={5}>Home health services under Medicare Part B</li>
      </ul>
      <p>It applies to timed therapy services involving direct, one-on-one patient interaction.</p>
      <h2>Documentation Requirements</h2>
      <p>If the note doesn&apos;t support the minutes, the units can be taken back on review.</p>
      <h3>Required Documentation Includes:</h3>
      <ul className="list-bullet">
        <li value={1}>Total timed code treatment minutes</li>
        <li value={2}>Total treatment time (timed and untimed minutes)</li>
        <li value={3}>
          Start and end times (good practice, though Medicare does not require the time for each
          intervention, only the totals)
        </li>
        <li value={4}>Type of therapy performed</li>
        <li value={5}>One-on-one interaction confirmation</li>
        <li value={6}>Medical necessity</li>
      </ul>
      <h2>Common Mistakes to Avoid</h2>
      <h3>1. Billing Less Than 8 Minutes</h3>
      <p>
        A single timed service under 8 minutes, with nothing else timed that day, can&apos;t be
        billed.
      </p>
      <h3>2. Confusing Timed and Untimed Codes</h3>
      <p>Counting an evaluation&apos;s minutes toward timed units overbills.</p>
      <h3>3. Not Combining Total Time</h3>
      <p>
        Counting each service on its own, instead of totaling the minutes, can lose a unit you were
        entitled to.
      </p>
      <h3>4. Poor Documentation</h3>
      <p>Missing totals or unclear notes can lead to denials and audits.</p>
      <h3>5. Overestimating Units</h3>
      <p>
        Billing a unit for every service performed, when the total minutes don&apos;t support that
        many, is the error in the four-service example above.
      </p>
      <h3>6. Leaving Off the Therapy Modifier</h3>
      <p>
        Medicare requires the therapy modifier for the plan of care on these codes: GP for physical
        therapy, GO for occupational therapy, GN for speech-language pathology (same manual, Section
        20.2).
      </p>
      <p>
        Before a claim goes out, check one more thing: whether the payer follows Medicare&apos;s
        method or the Rule of Eights below.
      </p>
      <h2>8-Minute Rule vs Rule of Eights</h2>
      <p>Some providers confuse the Medicare rule with the Rule of Eights.</p>
      <h3>Medicare 8-Minute Rule</h3>
      <ul className="list-bullet">
        <li value={1}>Combines total time across services</li>
        <li value={2}>Based on CMS guidelines</li>
      </ul>
      <h3>Rule of Eights (AMA)</h3>
      <ul className="list-bullet">
        <li value={1}>Applies time separately to each service</li>
        <li value={2}>Does not combine leftover minutes</li>
      </ul>
      <p>
        The Rule of Eights is the common name for CPT&apos;s own counting method, and many
        commercial payers use it. Check each payer&apos;s policy: the same visit can bill a
        different number of units under the two methods. Our post on{" "}
        <Link href="/physical-therapy-billing-coding-mistakes/">
          physical therapy billing mistakes
        </Link>{" "}
        covers this and other common errors.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD bills for physical therapy practices: it counts units from the minutes in your
        notes, checks the modifiers and payer method before submission, and follows up on
        what&apos;s denied. The{" "}
        <Link href="/specialties/physical-therapy-billing/">physical therapy billing</Link> page has
        a tool to &quot;Count a session&apos;s units&quot; from your own minutes. For a second look
        at your therapy claims, start with a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is the 8-minute rule in Medicare?</h3>
      <p>
        The 8-minute rule is a billing guideline that allows providers to bill one unit of therapy
        if at least 8 minutes of service is provided.
      </p>
      <h3>How many minutes equal one unit?</h3>
      <p>A unit stands for 15 minutes; a total of 8 to 22 timed minutes bills one unit.</p>
      <h3>Can you bill for less than 8 minutes?</h3>
      <p>
        No, services under 8 minutes are not billable under Medicare rules when only one service is
        provided that day.
      </p>
      <h3>What is the difference between 8 min rule and rule of eights?</h3>
      <p>
        The Medicare rule combines total time, while the rule of eights applies time separately to
        each service.
      </p>
      <h3>Does the 8-minute rule apply to all CPT codes?</h3>
      <p>No, it only applies to time-based CPT codes, not service-based codes.</p>
      <h3>What happens if you misuse the 8-minute rule?</h3>
      <p>Incorrect billing can lead to claim denials, audits, and financial penalties.</p>
      <h3>Can multiple services be combined?</h3>
      <p>Yes, total time across services can be combined to calculate billable units.</p>
    </>
  );
}
