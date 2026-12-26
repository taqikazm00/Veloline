import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "90837-vs-90834",
  title: "90837 vs 90834: Billing Therapy Time Without Audits",
  seoTitle: "90837 vs 90834: Billing Therapy Time Without Audits",
  description:
    "90837 vs 90834: 90834 covers 38 to 52 minutes of psychotherapy, 90837 covers 53 or more. The time bands, worked examples and the notes that hold up.",
  publishedAt: "2026-10-15T16:00:00.000Z",
  modifiedAt: "2026-10-15T19:58:33.104Z",
  showUpdated: false,
  related: {
    label: "The specialty",
    title: "Behavioral health billing",
    text: "Psychotherapy billed by its minutes, add-ons for therapy in medication visits, telehealth rules, and benefits often run by a separate company.",
    href: "/specialties/behavioral-health-billing/",
  },
  faqs: [
    {
      q: "What is the time requirement for 90837?",
      a: "53 minutes or more of face-to-face psychotherapy with the patient. Medicare contractor billing guidance tells you to choose the code closest to the actual time, so 53 minutes and up is closer to 90837's 60 minutes than to 90834's 45. The note must show start and stop times or the total time.",
    },
    {
      q: "What is the difference between 90832 and 90834?",
      a: "90832 is psychotherapy of 16 to 37 minutes, with a nominal time of 30 minutes. 90834 is 38 to 52 minutes, with a nominal time of 45. Under 16 minutes, neither is billed.",
    },
    {
      q: "Can I bill 90837 for a 50-minute session?",
      a: "No. 50 minutes falls in the 38 to 52 minute band, which is 90834. 90837 needs at least 53 minutes of psychotherapy documented in the note.",
    },
    {
      q: "Do I need start and stop times for psychotherapy?",
      a: "Medicare's billing guidance accepts either start and stop times or the total time, but one of them must be in the note for 90832, 90834 and 90837. In the OIG's 2023 audit, missing time was the most common problem it found. Commercial payers may set their own rules, so check each payer's policy.",
    },
    {
      q: "Can 90837 be billed with an E/M visit?",
      a: "Not as 90837. When a prescriber does an E/M visit and psychotherapy in the same encounter, the psychotherapy is billed with an add-on code: 90833, 90836 or 90838, chosen by the psychotherapy time alone. The E/M time doesn't count toward it.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        <strong>CPT 90834</strong> is psychotherapy of 38 to 52 minutes. <strong>CPT 90837</strong>{" "}
        is psychotherapy of 53 minutes or more. The code comes from the psychotherapy time
        documented in the note, not from the length of the appointment slot. A 50-minute session is
        a 90834, even when the calendar says it was an hour.
      </p>
      <p>
        Medicare billing guidance spells this out. First Coast Service Options, the Medicare
        contractor for Florida, Puerto Rico and the U.S. Virgin Islands, says in its billing article{" "}
        <a
          href="https://www.cms.gov/medicare-coverage-database/view/article.aspx?articleId=57520"
          rel="noopener"
        >
          A57520
        </a>{" "}
        that psychotherapy codes are time-based, that start and stop times or total time &quot;must
        be documented&quot; for 90832, 90834 and 90837, and that you &quot;choose the code closest
        to the actual time.&quot; Missing time was also the most common problem in the HHS Inspector
        General&apos;s 2023 audit of Medicare psychotherapy claims, so the time in the note is where
        to start.
      </p>
      <h2>The time bands</h2>
      <p>
        Each psychotherapy code has a nominal time: 30 minutes for 90832, 45 for 90834 and 60 for
        90837. The billing article gives the ranges that map to each one:
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Psychotherapy time</p>
              </th>
              <th scope="col">
                <p>Psychotherapy only</p>
              </th>
              <th scope="col">
                <p>With an E/M visit (add-on)</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Under 16 minutes</p>
              </td>
              <td>
                <p>Not billed as psychotherapy</p>
              </td>
              <td>
                <p>Not billed as psychotherapy</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>16 to 37 minutes</p>
              </td>
              <td>
                <p>90832</p>
              </td>
              <td>
                <p>90833</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>38 to 52 minutes</p>
              </td>
              <td>
                <p>90834</p>
              </td>
              <td>
                <p>90836</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>53 minutes or more</p>
              </td>
              <td>
                <p>90837</p>
              </td>
              <td>
                <p>90838</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The bands follow from the &quot;closest to the actual time&quot; rule. 37.5 minutes is
        halfway between 30 and 45, so 38 minutes is closer to 45 and takes 90834. 52.5 is halfway
        between 45 and 60, so 53 minutes takes 90837. The same bands appear in the HHS Office of
        Inspector General&apos;s{" "}
        <a
          href="https://oig.hhs.gov/documents/audit/9636/A-09-21-03021-Complete%20Report.pdf"
          rel="noopener"
        >
          2023 national audit of Medicare psychotherapy
        </a>
        , which cites them from the AMA&apos;s CPT code set. The article is also direct about short
        sessions: &quot;Do not report psychotherapy of less than 16 minutes duration.&quot;
      </p>
      <h2>What counts as psychotherapy time</h2>
      <p>The article sets three rules for the minutes:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Face-to-face time with the patient.</strong> The patient must be present for all
          or some of the service.
        </li>
        <li value={2}>
          <strong>Start and stop times, or total time.</strong> Either is acceptable. &quot;10:02 to
          10:57&quot; works. So does &quot;55 minutes of psychotherapy&quot;. &quot;Session
          held&quot; does not.
        </li>
        <li value={3}>
          <strong>E/M time is not psychotherapy time.</strong> When a psychiatrist or other
          prescriber does an E/M visit and psychotherapy in the same encounter, the psychotherapy
          time is counted on its own, and the two services have to be separately identifiable in the
          note.
        </li>
      </ul>
      <p>
        A booked hour is not an hour of psychotherapy. Time the patient spends on intake forms,
        checking in, or waiting isn&apos;t face-to-face psychotherapy. Time the clinician spends
        writing the note after the patient leaves isn&apos;t either.
      </p>
      <h2>Worked session examples</h2>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Session</p>
              </th>
              <th scope="col">
                <p>Code</p>
              </th>
              <th scope="col">
                <p>Why</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>50 minutes of psychotherapy</p>
              </td>
              <td>
                <p>90834</p>
              </td>
              <td>
                <p>50 is inside 38 to 52</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>52 minutes</p>
              </td>
              <td>
                <p>90834</p>
              </td>
              <td>
                <p>One minute short of 53</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>53 minutes</p>
              </td>
              <td>
                <p>90837</p>
              </td>
              <td>
                <p>Meets the 53-minute threshold</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>55 minutes</p>
              </td>
              <td>
                <p>90837</p>
              </td>
              <td>
                <p>Closest to 60</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>35 minutes</p>
              </td>
              <td>
                <p>90832</p>
              </td>
              <td>
                <p>35 is inside 16 to 37</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>12 minutes</p>
              </td>
              <td>
                <p>None</p>
              </td>
              <td>
                <p>Under 16 minutes isn&apos;t billed as psychotherapy</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>E/M visit, then 30 minutes of psychotherapy</p>
              </td>
              <td>
                <p>E/M code + 90833</p>
              </td>
              <td>
                <p>Psychotherapy time counted without the E/M time</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>95 minutes, no E/M</p>
              </td>
              <td>
                <p>90837, plus a prolonged service code</p>
              </td>
              <td>
                <p>Allowed when the session is 90 minutes or longer</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>A few of these deserve a closer look.</p>
      <h3>The 50-minute hour</h3>
      <p>
        Many practices schedule a &quot;therapy hour&quot; of about 50 minutes. Coded by its
        minutes, that is a 90834. If a clinician&apos;s sessions do run 53 minutes or more, 90837 is
        correct, but each note has to show that session&apos;s own time. A note template that prints
        the same &quot;60 minutes&quot; on every visit proves nothing about any one of them.
      </p>
      <h3>Under-billing is an error too</h3>
      <p>
        The OIG audit found a provider that billed 90834 for a session whose note recorded 55
        minutes of psychotherapy. The right code was 90837, so the provider had been paid at the
        lower code&apos;s rate. Code from the minutes, in both directions.
      </p>
      <h3>One session, one code, one unit</h3>
      <p>
        The same audit found a provider whose billing system had turned the minutes into units: one
        session was billed as 30 units of 90832. A psychotherapy session is reported once, with the
        code whose band the time falls in. Check how your practice management system builds the
        claim line.
      </p>
      <h3>Sessions of 90 minutes or more</h3>
      <p>
        The article lets a physician or other qualified health care professional add a prolonged
        service code to 90837 when the psychotherapy, not performed with an E/M service, is 90
        minutes or longer with direct patient contact. Prolonged services can&apos;t be reported
        with the E/M add-ons 90833, 90836 or 90838. Confirm with each payer which prolonged service
        code it accepts.
      </p>
      <h2>The add-on codes</h2>
      <h3>90833, 90836 and 90838: psychotherapy with an E/M visit</h3>
      <p>
        These are the add-on versions of 90832, 90834 and 90837, used when a prescriber does an E/M
        visit and psychotherapy in the same encounter. They use the same time bands, counted on the
        psychotherapy time alone. The OIG audit found claims where the note gave only the total time
        of the encounter, with no split between the E/M and the psychotherapy, and treated the
        psychotherapy as unsupported. Record the psychotherapy minutes separately.
      </p>
      <h3>90785: interactive complexity</h3>
      <p>
        90785 is an add-on for sessions where specific communication factors make the service harder
        to deliver. The article lists it with 90791 and 90792, with 90832, 90834 and 90837, with
        psychotherapy performed alongside an E/M service, and with group psychotherapy (90853). It
        should not be billed when the patient can&apos;t communicate by any means. When it&apos;s
        billed with a time-based code, the note must show the time spent on the interactive
        complexity.
      </p>
      <p>
        The related coverage policy,{" "}
        <a
          href="https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?lcdId=33252"
          rel="noopener"
        >
          LCD L33252
        </a>
        , asks for the record to name the communication factor present. It lists four: managing
        maladaptive communication among participants; caregiver emotions or behaviors that interfere
        with the treatment plan; a sentinel event with a mandated report to a third party; or the
        use of play equipment, devices, an interpreter or a translator. The note must also describe
        the adaptations used in the session.
      </p>
      <h2>Why 90837 gets reviewed</h2>
      <p>
        90837 pays more than 90834, so it&apos;s the code where a wrong time costs the most, and
        Medicare has found the time is often missing. In its{" "}
        <a
          href="https://oig.hhs.gov/reports/all/2023/medicare-improperly-paid-providers-for-some-psychotherapy-services-including-those-provided-via-telehealth-during-the-first-year-of-the-covid-19-public-health-emergency/"
          rel="noopener"
        >
          2023 audit
        </a>{" "}
        of the first year of the COVID-19 public health emergency, the OIG found that of 216 sampled
        patient days, 128 didn&apos;t meet Medicare requirements. It estimated $580 million in
        improper payments out of the $1 billion Medicare paid for psychotherapy in that period. The
        most common finding was missing time: on 60 sampled days, providers hadn&apos;t documented
        the psychotherapy time. In 54 of them the note had neither start and stop times nor a total,
        and in 6 it gave only the total time of a combined E/M and psychotherapy encounter. The next
        most common, on 43 days, was a treatment plan that was missing or incomplete. The OIG
        recommended that CMS add system edits for psychotherapy claims and strengthen provider
        education.
      </p>
      <p>
        That audit followed earlier OIG audits of four psychotherapy providers, which found improper
        payment rates of 88 to 99 percent. Commercial plans and Medicaid programs set their own
        documentation rules, so check each payer&apos;s policy as well. If you see a run of 90837
        claims downcoded to 90834, or a records request for a batch of 90837 sessions, read the
        notes before you answer: the time either supports the code or it doesn&apos;t.
      </p>
      <h2>A documentation checklist that holds up in a review</h2>
      <p>From the billing article and the LCD:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Time:</strong> start and stop times, or total psychotherapy minutes, for every
          session.
        </li>
        <li value={2}>
          <strong>With an E/M visit:</strong> psychotherapy minutes recorded separately from the
          E/M, and both services clearly separate in the note.
        </li>
        <li value={3}>
          <strong>Every page:</strong> legible, with the patient&apos;s full name and the date of
          service, and the legible signature of the clinician who provided the care.
        </li>
        <li value={4}>
          <strong>The session itself:</strong> a summary of the session with the therapeutic
          interventions used, the patient&apos;s participation and response, and progress toward
          goals. The LCD says statements such as &quot;supportive psychotherapy given&quot;
          &quot;are not adequate.&quot;
        </li>
        <li value={5}>
          <strong>Treatment plan:</strong> measurable, objective goals, the interventions, session
          frequency and the estimated duration of treatment, updated &quot;generally at least every
          three months.&quot;
        </li>
        <li value={6}>
          <strong>90785:</strong> the communication factor present and the adaptations used, plus
          the time spent on them.
        </li>
        <li value={7}>
          <strong>Diagnosis:</strong> a code the record supports.
        </li>
      </ul>
      <p>
        Before the claim goes out, check that the code matches the minutes in the note. It&apos;s a
        short check, and it&apos;s the one the audits keep failing.
      </p>
      <p>
        For the evaluation that comes before therapy starts, our post on{" "}
        <Link href="/cpt-90791-vs-cpt-90792/">CPT 90791 vs 90792</Link> covers which evaluation code
        to use and what can&apos;t be billed with it on the same day.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. For behavioral
        health practices it codes psychotherapy from the time and content in the clinician&apos;s
        notes, checks each claim against payer edits before it goes out, and works the denials that
        come back. Our{" "}
        <Link href="/specialties/behavioral-health-billing/">behavioral health billing</Link> page
        has a tool to &quot;Find the psychotherapy code&quot; for a session. If you&apos;d like a
        second look at your therapy claims, start with a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is the time requirement for 90837?</h3>
      <p>
        53 minutes or more of face-to-face psychotherapy with the patient. Medicare contractor
        billing guidance tells you to choose the code closest to the actual time, so 53 minutes and
        up is closer to 90837&apos;s 60 minutes than to 90834&apos;s 45. The note must show start
        and stop times or the total time.
      </p>
      <h3>What is the difference between 90832 and 90834?</h3>
      <p>
        90832 is psychotherapy of 16 to 37 minutes, with a nominal time of 30 minutes. 90834 is 38
        to 52 minutes, with a nominal time of 45. Under 16 minutes, neither is billed.
      </p>
      <h3>Can I bill 90837 for a 50-minute session?</h3>
      <p>
        No. 50 minutes falls in the 38 to 52 minute band, which is 90834. 90837 needs at least 53
        minutes of psychotherapy documented in the note.
      </p>
      <h3>Do I need start and stop times for psychotherapy?</h3>
      <p>
        Medicare&apos;s billing guidance accepts either start and stop times or the total time, but
        one of them must be in the note for 90832, 90834 and 90837. In the OIG&apos;s 2023 audit,
        missing time was the most common problem it found. Commercial payers may set their own
        rules, so check each payer&apos;s policy.
      </p>
      <h3>Can 90837 be billed with an E/M visit?</h3>
      <p>
        Not as 90837. When a prescriber does an E/M visit and psychotherapy in the same encounter,
        the psychotherapy is billed with an add-on code: 90833, 90836 or 90838, chosen by the
        psychotherapy time alone. The E/M time doesn&apos;t count toward it.
      </p>
    </>
  );
}
