import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "icd-10-code-for-dizziness-and-giddiness",
  title: "Understanding ICD-10 Code R42 for Dizziness and Giddiness",
  seoTitle: "Understanding ICD-10 Code R42 for Dizziness and Giddiness",
  description:
    "ICD-10 R42, dizziness and giddiness: what the code covers, when to use it, its Excludes1 notes, and when a confirmed diagnosis must replace it.",
  publishedAt: "2026-02-23T15:29:00.000Z",
  modifiedAt: "2026-10-15T19:58:32.385Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Medical coding",
    text: "CPT, ICD-10 and HCPCS codes matched to the documentation and the payer’s rules.",
    href: "/services/medical-coding/",
  },
  faqs: [
    {
      q: "What does ICD-10 code R42 mean?",
      a: "ICD-10 code R42 is dizziness and giddiness, used when a patient has these symptoms without a confirmed underlying diagnosis.",
    },
    {
      q: "Is R42 a billable code?",
      a: "Yes, R42 is a valid and billable ICD-10-CM code used for medical documentation and insurance claims.",
    },
    {
      q: "Can R42 be used with vertigo diagnosis?",
      a: "No. If a specific vertigo condition is diagnosed, a more specific ICD-10 code is used instead of R42. Vertiginous syndromes (H81.-) are an Excludes1 note under R42.",
    },
    {
      q: "What symptoms are included under R42?",
      a: "R42 includes dizziness, giddiness, lightheadedness and vertigo NOS. Faintness (R55), unsteadiness on feet (R26.81) and nausea (R11.-) have codes of their own.",
    },
    {
      q: "When should R42 not be used?",
      a: "R42 should not be used when the cause of the dizziness is confirmed or when an excluded condition applies.",
    },
    {
      q: "Is dizziness a disease or a symptom?",
      a: "Dizziness is a symptom, not a disease, which is why it is coded in ICD-10-CM's symptom chapter.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        R42 is the ICD-10-CM code for dizziness and giddiness. Use it when dizziness is the reason
        for the visit and the provider hasn&apos;t confirmed what is causing it. Once the provider
        documents a definitive diagnosis, such as a vestibular disorder, that diagnosis is coded
        instead.
      </p>
      <h2>What is ICD-10 Code R42?</h2>
      <p>
        ICD-10 code R42 is &quot;Dizziness and giddiness,&quot; a code for a symptom rather than a
        confirmed condition. It sits in Chapter 18 of ICD-10-CM (R00–R99), the chapter for symptoms,
        signs and abnormal findings not classified elsewhere. It is a valid, billable code.
      </p>
      <p>
        The official guidelines allow symptom codes like this one when a related definitive
        diagnosis has not been established by the provider (
        <a
          href="https://www.cms.gov/files/document/fy-2027-icd-10-cm-coding-guidelines.pdf"
          rel="noopener"
        >
          ICD-10-CM Official Guidelines, FY 2027, Section I.B.4
        </a>
        ).
      </p>
      <h2>Clinical Definition and Scope</h2>
      <p>Its inclusion terms in the ICD-10-CM Tabular List are:</p>
      <ul className="list-bullet">
        <li value={1}>Lightheadedness</li>
        <li value={2}>Vertigo NOS (not otherwise specified)</li>
      </ul>
      <p>
        Related symptoms have their own codes: near-fainting or fainting goes to R55 (Syncope and
        collapse), and unsteadiness on feet to R26.81.
      </p>
      <h2>Common Symptoms Associated with R42</h2>
      <p>
        Patients coded under R42 often describe one or more of these. Symptoms other than dizziness,
        lightheadedness and vertigo are coded separately when they are documented and not routinely
        part of the diagnosis:
      </p>
      <ul className="list-bullet">
        <li value={1}>Sensation of spinning or motion (vertigo)</li>
        <li value={2}>Unsteadiness while walking (R26.81)</li>
        <li value={3}>Near-fainting or fainting episodes (R55)</li>
        <li value={4}>Nausea or vomiting (R11.-)</li>
        <li value={5}>General disorientation</li>
      </ul>
      <p>
        Patients describe dizziness in different ways, so the note should record what the patient
        actually reported. &quot;Room spinning&quot; and &quot;felt faint&quot; point to different
        codes.
      </p>
      <h2>Causes of Dizziness and Giddiness</h2>
      <p>
        R42 doesn&apos;t name a cause. When the provider does confirm one, the cause is coded
        instead of R42. Common examples:
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Vestibular disorders</strong>, such as benign paroxysmal positional vertigo (BPPV)
          or vestibular neuritis, which code to the vertiginous syndromes (H81.-).
        </li>
        <li value={2}>
          <strong>Cardiovascular problems</strong>, such as low blood pressure or an arrhythmia.
        </li>
        <li value={3}>
          <strong>Neurological conditions</strong>, such as migraine.
        </li>
        <li value={4}>
          <strong>Medication side effects.</strong>
        </li>
        <li value={5}>
          <strong>Dehydration or anemia.</strong> For anemia codes, see our post on{" "}
          <Link href="/anemia-icd-10-codes/">anemia ICD-10 codes</Link>.
        </li>
      </ul>
      <h2>When Should You Use ICD-10 Code R42?</h2>
      <p>Use R42 when:</p>
      <ul className="list-bullet">
        <li value={1}>The patient&apos;s main complaint is dizziness or giddiness</li>
        <li value={2}>The provider has not yet confirmed the underlying cause</li>
        <li value={3}>The symptom is the focus of the visit</li>
      </ul>
      <p>
        Don&apos;t use R42 when a specific condition has been identified. If the patient is
        diagnosed with a defined vestibular disorder, code that disorder.
      </p>
      <p>
        In an office or outpatient visit, a diagnosis the provider writes as &quot;probable,&quot;
        &quot;suspected,&quot; &quot;rule out&quot; or &quot;working diagnosis&quot; is not coded.
        You code the symptom instead (
        <a
          href="https://www.cms.gov/files/document/fy-2027-icd-10-cm-coding-guidelines.pdf"
          rel="noopener"
        >
          Official Guidelines, Section IV.H
        </a>
        ). So a note that says &quot;dizziness, rule out BPPV&quot; is coded R42, not H81.1-.
        Hospital inpatient coding follows a different rule.
      </p>
      <h2>Coding Guidelines and Exclusions</h2>
      <h3>Excludes1 Conditions</h3>
      <p>R42 has two Excludes1 notes, which means it is not reported together with:</p>
      <ul className="list-bullet">
        <li value={1}>Vertiginous syndromes (H81.-)</li>
        <li value={2}>Vertigo caused by infrasound (T75.23)</li>
      </ul>
      <h3>Key Coding Tips</h3>
      <ul className="list-bullet">
        <li value={1}>Use R42 only when the symptom is not yet linked to a confirmed diagnosis.</li>
        <li value={2}>
          Don&apos;t add R42 next to a diagnosis that already explains the dizziness. Signs and
          symptoms routinely part of a disease process aren&apos;t coded separately (
          <a
            href="https://www.cms.gov/files/document/fy-2027-icd-10-cm-coding-guidelines.pdf"
            rel="noopener"
          >
            Section I.B.5
          </a>
          ).
        </li>
        <li value={3}>
          Do code other symptoms that aren&apos;t routinely part of the diagnosis when they&apos;re
          documented (Section I.B.6).
        </li>
        <li value={4}>
          Make sure the note supports the code: the complaint, what was examined and the plan.
        </li>
      </ul>
      <h2>Common Billing Mistakes with R42</h2>
      <p>These are the patterns that get R42 claims denied or questioned:</p>
      <ol className="list-number">
        <li value={1}>
          <strong>R42 carried forward after a diagnosis.</strong> The first visit was coded R42, the
          follow-up confirmed BPPV, and the claim still says R42. Each visit is coded from that
          visit&apos;s note.
        </li>
        <li value={2}>
          <strong>R42 billed with H81.-.</strong> The Excludes1 note says they don&apos;t go
          together, and payer edits catch it.
        </li>
        <li value={3}>
          <strong>A &quot;rule out&quot; diagnosis coded as if confirmed.</strong> In the office,
          code the symptom.
        </li>
        <li value={4}>
          <strong>R42 used for faintness or unsteadiness.</strong> Those are R55 and R26.81.
        </li>
        <li value={5}>
          <strong>R42 as the only reason for an expensive test</strong> without checking the
          payer&apos;s policy. Some payers cover certain imaging and lab tests only for the
          diagnoses their coverage policy lists, so check it before the claim goes out.
        </li>
      </ol>
      <h2>Documentation That Supports R42</h2>
      <p>Before the claim goes out, check that the note has:</p>
      <ul className="list-bullet">
        <li value={1}>
          The patient&apos;s own description of the symptom (spinning, lightheaded, off balance)
        </li>
        <li value={2}>When it started and how often it happens</li>
        <li value={3}>What the provider examined or ordered to find the cause</li>
        <li value={4}>The assessment, worded as confirmed or not yet confirmed</li>
        <li value={5}>Any other symptoms that need their own codes</li>
      </ul>
      <p>
        If the note is unclear on whether a cause was confirmed, ask the provider before coding
        rather than guessing. Our{" "}
        <Link href="/what-is-medical-coding/">guide to medical coding</Link> explains how diagnosis
        and procedure codes work together on a claim.
      </p>
      <h2>Diagnostic Approach to Dizziness</h2>
      <p>
        How a provider works up dizziness is a clinical decision, and this post doesn&apos;t give
        clinical advice. For coding, what matters is the result: after the exam and any tests, the
        note either confirms a cause, which is then coded, or it doesn&apos;t, and R42 stays.
      </p>
      <h2>Treatment Options</h2>
      <p>
        Treatment is also the provider&apos;s call. For billing, R42 is often temporary. It is the
        right code while the cause is being found and is replaced once a cause is documented.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD codes each visit from the provider&apos;s note, checks the codes against payer
        edits before the claim goes out, and asks the provider when the documentation is unclear.
        Our <Link href="/services/medical-coding/">medical coding service</Link> shows how, with a
        tool, &quot;One claim line, taken apart.&quot; If you&apos;d like a second look at how your
        diagnosis codes are holding up, start with a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>FAQs: What People Also Ask</h2>
      <h3>What does ICD-10 code R42 mean?</h3>
      <p>
        ICD-10 code R42 is dizziness and giddiness, used when a patient has these symptoms without a
        confirmed underlying diagnosis.
      </p>
      <h3>Is R42 a billable code?</h3>
      <p>
        Yes, R42 is a valid and billable ICD-10-CM code used for medical documentation and insurance
        claims.
      </p>
      <h3>Can R42 be used with vertigo diagnosis?</h3>
      <p>
        No. If a specific vertigo condition is diagnosed, a more specific ICD-10 code is used
        instead of R42. Vertiginous syndromes (H81.-) are an Excludes1 note under R42.
      </p>
      <h3>What symptoms are included under R42?</h3>
      <p>
        R42 includes dizziness, giddiness, lightheadedness and vertigo NOS. Faintness (R55),
        unsteadiness on feet (R26.81) and nausea (R11.-) have codes of their own.
      </p>
      <h3>When should R42 not be used?</h3>
      <p>
        R42 should not be used when the cause of the dizziness is confirmed or when an excluded
        condition applies.
      </p>
      <h3>Is dizziness a disease or a symptom?</h3>
      <p>
        Dizziness is a symptom, not a disease, which is why it is coded in ICD-10-CM&apos;s symptom
        chapter.
      </p>
    </>
  );
}
