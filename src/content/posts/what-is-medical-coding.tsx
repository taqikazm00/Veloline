import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "what-is-medical-coding",
  title: "What Is Medical Coding? A Guide for Healthcare Providers",
  seoTitle: "What Is Medical Coding? A Guide for Healthcare Providers",
  description:
    "What is medical coding? It turns a provider's notes into the ICD-10, CPT and HCPCS codes a claim is paid on. How it works and where it goes wrong.",
  publishedAt: "2026-05-11T12:11:24.000Z",
  modifiedAt: "2026-10-15T19:58:31.585Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Medical coding",
    text: "CPT, ICD-10 and HCPCS codes matched to the documentation and the payer’s rules.",
    href: "/services/medical-coding/",
  },
  faqs: [
    {
      q: "What is medical coding in healthcare?",
      a: "Medical coding is converting a provider's documentation of diagnoses, procedures, treatments and services into standard codes (ICD-10-CM, CPT and HCPCS) that payers use to process claims.",
    },
    {
      q: "Why is medical coding important?",
      a: "Payers decide what to pay from the codes, not from the notes. Accurate codes get a practice paid for the care it documented; wrong codes lead to denials, underpayment or money taken back in an audit.",
    },
    {
      q: "What are the three main coding systems?",
      a: "ICD-10-CM for diagnoses, CPT for procedures and professional services, and HCPCS Level II for supplies, equipment and services CPT doesn't include.",
    },
    {
      q: "Is medical coding the same as medical billing?",
      a: "No. Medical coding translates documentation into codes; medical billing uses those codes to create and submit claims and follow them until they're paid.",
    },
    {
      q: "What causes coding errors?",
      a: "Incomplete documentation, codes that changed in the latest update, the wrong code or visit level, missing modifiers and services the payer bundles together.",
    },
    {
      q: "How does accurate coding improve revenue?",
      a: "It doesn't make a service worth more. It makes sure you're paid for what was documented: fewer lines denied, fewer visits under-coded, and less money at risk in an audit.",
    },
    {
      q: "Can medical coding be automated?",
      a: "Partly. Computer-assisted coding and AI tools can suggest codes, but a person still has to check them against the documentation and payer rules before the claim goes out.",
    },
    {
      q: "Why should healthcare providers outsource medical coding?",
      a: "Practices outsource coding when they can't keep a trained coder fully busy and covered, when code changes and payer rules take more time than they have, or when coding denials keep coming back. Compare it with doing it in-house on your own numbers: Why Veloline MD does that comparison.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Medical coding is turning what a provider documented about a visit into standard codes:
        ICD-10-CM codes for why the patient was seen, and CPT or HCPCS codes for what was done.
        Payers read those codes, not the notes, to decide whether to pay and how much. When a code
        is wrong, or the notes don&apos;t support it, the claim is denied, underpaid or open to
        being taken back in an audit.
      </p>
      <h2>What Is Medical Coding?</h2>
      <p>
        Take an established patient seen for type 2 diabetes and high blood pressure. From the
        provider&apos;s note, the coder reports:
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>99213</strong>, an established patient office visit (CPT), if the note supports
          that level
        </li>
        <li value={2}>
          <strong>E11.9</strong>, Type 2 diabetes mellitus without complications (ICD-10-CM)
        </li>
        <li value={3}>
          <strong>I10</strong>, Essential (primary) hypertension (ICD-10-CM)
        </li>
      </ul>
      <p>
        On the claim, the visit code points to the diagnoses that justify it. The payer then checks
        the pairing: is this service covered for these diagnoses, and does anything else on the
        claim conflict with it?
      </p>
      <p>
        Coding sits between the visit and the claim. Billing is the next step: it builds the claim
        from these codes, sends it and follows it until it&apos;s paid.
      </p>
      <h2>How Medical Coding Works</h2>
      <ol className="list-number">
        <li value={1}>
          <strong>The provider documents the visit:</strong> symptoms, diagnoses, what was examined
          and done, tests ordered, the plan.
        </li>
        <li value={2}>
          <strong>The coder reads the note</strong> and finds every diagnosis and service that can
          be reported.
        </li>
        <li value={3}>
          <strong>The coder assigns the codes,</strong> with modifiers where a service needs one,
          following the official coding guidelines and the payer&apos;s rules.
        </li>
        <li value={4}>
          <strong>Where the note doesn&apos;t support a code, the coder asks the provider</strong>{" "}
          rather than guessing.
        </li>
        <li value={5}>
          <strong>Billing builds the claim</strong> from the codes and submits it.
        </li>
        <li value={6}>
          <strong>The payer checks the codes</strong> against its edits and coverage rules, and
          pays, adjusts or denies each line.
        </li>
      </ol>
      <p>A mistake at step 3 usually shows up weeks later, at step 6, as a denial.</p>
      <h2>The Three Main Types of Medical Codes</h2>
      <h3>1. ICD-10-CM Codes</h3>
      <p>
        ICD-10-CM (International Classification of Diseases, Tenth Revision, Clinical Modification)
        codes describe <strong>why</strong> the patient was seen: diseases, conditions, symptoms,
        injuries and their causes. For example:
      </p>
      <ul className="list-bullet">
        <li value={1}>E11.9 – Type 2 diabetes mellitus without complications</li>
        <li value={2}>I10 – Essential (primary) hypertension</li>
        <li value={3}>J45.909 – Unspecified asthma, uncomplicated</li>
      </ul>
      <p>
        A code is only as specific as the note behind it. Our guides to{" "}
        <Link href="/anemia-icd-10-codes/">anemia ICD-10 codes</Link> and{" "}
        <Link href="/icd-10-codes-for-skin-tags/">skin tag codes</Link> show how much the choice
        depends on what the provider writes.
      </p>
      <h3>2. CPT Codes</h3>
      <p>
        CPT (Current Procedural Terminology) codes, published by the American Medical Association,
        describe <strong>what</strong> was done: visits, procedures, tests and other professional
        services. For example:
      </p>
      <ul className="list-bullet">
        <li value={1}>99213 – Established patient office visit</li>
        <li value={2}>93000 – Electrocardiogram (ECG), with interpretation and report</li>
        <li value={3}>71046 – Chest X-ray, 2 views</li>
      </ul>
      <p>
        <Link href="/what-is-a-cpt-billing-code/">What is a CPT code</Link> explains the code
        categories and how each one sits on a claim.
      </p>
      <h3>3. HCPCS Codes</h3>
      <p>
        HCPCS (Healthcare Common Procedure Coding System) Level II codes cover what CPT doesn&apos;t
        include: supplies, durable medical equipment such as wheelchairs and oxygen equipment,
        ambulance services and some other services, which Medicare in particular requires (
        <a
          href="https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system"
          rel="noopener"
        >
          CMS
        </a>
        ). CPT itself is HCPCS Level I.
      </p>
      <p>
        ICD-10-CM codes change every October 1 (sometimes with an April 1 update as well), and CPT
        codes every January 1. A code that was right last year can be deleted or replaced.
      </p>
      <h2>What Does a Medical Coder Do?</h2>
      <p>
        A coder reads the provider&apos;s documentation and assigns the ICD-10-CM, CPT and HCPCS
        codes and modifiers a claim is built from. The job is to report what the record supports: no
        more, no less. When the note is unclear or missing something a code needs, a good coder asks
        the provider and tracks the answer, and feeds patterns back so later notes are documented to
        support their codes.
      </p>
      <h2>Medical Coding vs Medical Billing</h2>
      <p>
        Coding turns the visit into codes. Billing turns the codes into a claim, sends it to the
        payer and follows it until the payer and the patient have paid. In a small practice one
        person often does both; what matters is that a coding denial found by billing goes back to
        whoever coded it.{" "}
        <Link href="/medical-billing-vs-medical-coding-difference/">
          Medical billing vs medical coding
        </Link>{" "}
        compares the two side by side.
      </p>
      <h2>Common Medical Coding Challenges</h2>
      <p>These are common coding reasons payers deny claims.</p>
      <h3>Diagnoses That Don&apos;t Support the Service</h3>
      <p>
        If the ICD-10-CM code doesn&apos;t show why the service was needed, the payer can deny the
        line for medical necessity, even when the care was appropriate. A vague or unspecified
        diagnosis is a common cause.
      </p>
      <h3>Under-Coding and Over-Coding</h3>
      <p>
        Office visit levels are chosen by medical decision making or by the provider&apos;s total
        time on the date of the visit (
        <a
          href="https://www.cms.gov/files/document/mln006764-evaluation-management-services.pdf"
          rel="noopener"
        >
          CMS, E/M services guide
        </a>
        ). Reporting a lower level than the note supports loses money you earned. Reporting a higher
        level than the note supports is what audits take back.
      </p>
      <h3>Missing or Wrong Modifiers</h3>
      <p>
        A modifier tells the payer something the code alone can&apos;t, for example modifier 25 for
        a significant, separately identifiable visit on the same day as a procedure. Leave it off
        and a correct service is denied; use it where it doesn&apos;t apply and the claim is wrong.
      </p>
      <h3>Bundled Services</h3>
      <p>
        Some codes aren&apos;t paid together. Medicare&apos;s National Correct Coding Initiative
        (NCCI) edits list pairs of codes that are bundled unless a modifier applies (
        <a
          href="https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits"
          rel="noopener"
        >
          CMS
        </a>
        ), and most commercial payers run similar edits.
      </p>
      <h3>Frequent Coding Updates</h3>
      <p>
        ICD-10-CM changes every October 1 and CPT every January 1. Claims for visits after those
        dates that still carry a deleted code are rejected or denied.
      </p>
      <h3>Incomplete Documentation</h3>
      <p>
        A code can&apos;t be more specific than the note. Unsigned notes, missing laterality, or a
        diagnosis that&apos;s implied but never written all leave the coder choosing between
        guessing and an unspecified code.
      </p>
      <h2>What to Check in Your Own Practice</h2>
      <ul className="list-bullet">
        <li value={1}>Notes are complete and signed before they&apos;re coded.</li>
        <li value={2}>
          Diagnoses are as specific as the note allows, and every service line points to a diagnosis
          that supports it.
        </li>
        <li value={3}>
          Your visit levels match a sample of notes. If nearly every visit is billed at one level,
          check a few against the documentation.
        </li>
        <li value={4}>
          Your fee schedule and templates are updated after each January 1 and October 1 change.
        </li>
        <li value={5}>
          Coding denials are tracked by reason and go back to whoever coded the claim.
        </li>
      </ul>
      <h2>The Future of Medical Coding</h2>
      <p>
        Computer-assisted coding and AI tools now suggest codes from the note. They can speed up
        routine work, but someone still has to check each suggestion against the documentation and
        the payer&apos;s rules, because the practice is responsible for what it bills, not the
        software.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD&apos;s <Link href="/services/medical-coding/">medical coding service</Link>{" "}
        assigns CPT, ICD-10 and HCPCS codes from your providers&apos; notes and checks them against
        payer rules before each claim goes out, and asks the provider when a note doesn&apos;t
        support a code. The tool on that page, &quot;One claim line, taken apart&quot;, shows how a
        single line is built. If you&apos;d like your coding looked at first, start with a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions (FAQs)</h2>
      <h3>What is medical coding in healthcare?</h3>
      <p>
        Medical coding is converting a provider&apos;s documentation of diagnoses, procedures,
        treatments and services into standard codes (ICD-10-CM, CPT and HCPCS) that payers use to
        process claims.
      </p>
      <h3>Why is medical coding important?</h3>
      <p>
        Payers decide what to pay from the codes, not from the notes. Accurate codes get a practice
        paid for the care it documented; wrong codes lead to denials, underpayment or money taken
        back in an audit.
      </p>
      <h3>What are the three main coding systems?</h3>
      <p>
        ICD-10-CM for diagnoses, CPT for procedures and professional services, and HCPCS Level II
        for supplies, equipment and services CPT doesn&apos;t include.
      </p>
      <h3>Is medical coding the same as medical billing?</h3>
      <p>
        No. Medical coding translates documentation into codes; medical billing uses those codes to
        create and submit claims and follow them until they&apos;re paid.
      </p>
      <h3>What causes coding errors?</h3>
      <p>
        Incomplete documentation, codes that changed in the latest update, the wrong code or visit
        level, missing modifiers and services the payer bundles together.
      </p>
      <h3>How does accurate coding improve revenue?</h3>
      <p>
        It doesn&apos;t make a service worth more. It makes sure you&apos;re paid for what was
        documented: fewer lines denied, fewer visits under-coded, and less money at risk in an
        audit.
      </p>
      <h3>Can medical coding be automated?</h3>
      <p>
        Partly. Computer-assisted coding and AI tools can suggest codes, but a person still has to
        check them against the documentation and payer rules before the claim goes out.
      </p>
      <h3>Why should healthcare providers outsource medical coding?</h3>
      <p>
        Practices outsource coding when they can&apos;t keep a trained coder fully busy and covered,
        when code changes and payer rules take more time than they have, or when coding denials keep
        coming back. Compare it with doing it in-house on your own numbers:{" "}
        <Link href="/why-veloline/">Why Veloline MD</Link> does that comparison.
      </p>
    </>
  );
}
