import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "place-of-service-pos-11-in-medical-billing",
  title: "POS 11 in Medical Billing: Definition and Billing Rules",
  seoTitle: "POS 11 in Medical Billing: Definition and Billing Rules",
  description:
    "POS 11 in medical billing means care in a physician's office, paid at the non-facility rate. When to use it, common mistakes, and the codes to use instead.",
  publishedAt: "2026-09-03T11:04:46.000Z",
  modifiedAt: "2026-10-15T19:58:31.446Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Claims submission",
    text: "Charges entered, scrubbed and submitted clean, then tracked to a decision.",
    href: "/services/claims-submission/",
  },
  faqs: [
    {
      q: "What is POS 11 in medical billing?",
      a: "POS 11 identifies healthcare services delivered in a physician’s office or independently operated clinic. It signals to insurance payers that care was provided in a non-facility setting rather than a hospital or institutional outpatient facility.",
    },
    {
      q: "When should I use Place of Service Code 11?",
      a: "Use POS 11 when a patient is seen at a provider-owned office or private practice. It applies to routine office visits, consultations, follow-up appointments, and in-person services performed outside a hospital or institutional setting.",
    },
    {
      q: "Can POS 11 be used for telehealth services?",
      a: "In some cases, yes. Certain payers allow POS 11 for telehealth billing when appropriate modifiers — such as Modifier 95 — are included. Requirements vary by payer, state, and policy type. Always verify before submitting telehealth claims under POS 11.",
    },
    {
      q: "How does POS 11 affect reimbursement rates?",
      a: "POS 11 typically qualifies services for the non-facility reimbursement rate, which is higher than the facility rate because the provider bears the overhead costs of the office setting. Reporting an incorrect POS code can result in underpayment, denials, or delayed claim processing.",
    },
    {
      q: "Does POS 11 apply to behavioral health billing?",
      a: "Yes. POS 11 is commonly used for behavioral health services — including counseling, psychotherapy, psychiatric evaluations, and medication management — provided in a private clinic or outpatient therapy practice. Telehealth behavioral health billing requirements may vary by payer and state guidelines.",
    },
    {
      q: "Does POS 11 qualify for the non-facility reimbursement rate?",
      a: "Yes. Under CMS guidelines, POS 11 services qualify for the non-facility reimbursement rate because the provider — not a hospital or facility — bears the operational overhead of the office setting, which is why this rate is typically higher than the facility rate.",
    },
    {
      q: "Does POS 11 apply to urgent care visits?",
      a: "Usually not. CMS has a separate code, POS 20 (Urgent Care Facility), for locations distinct from a hospital emergency room, an office, or a clinic that treat unscheduled, walk-in patients. POS 11 fits only when the walk-in care is given in a physician’s office, and a hospital-based clinic uses a hospital outpatient code (POS 19 or 22). Payer rules vary, so confirm which code each payer expects.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        POS 11 is the place of service code for care given in a physician&apos;s office: a location,
        other than a hospital or another facility, where a health professional routinely sees
        patients on an ambulatory basis. It goes in Box 24B of the claim and tells Medicare and most
        other payers to pay the <strong>non-facility rate</strong>, which is generally higher than
        the facility rate. Use it only when the visit really happened in an office that isn&apos;t
        part of a hospital, because the code changes what you are paid.
      </p>
      <h2>What is Place of Service 11?</h2>
      <p>
        <strong>Place of Service (POS) Code 11</strong> is defined by CMS as the location — other
        than a hospital, skilled nursing facility (SNF), military treatment facility, community
        health center, state or local public health clinic, or intermediate care facility (ICF) —
        where a health professional routinely provides health examinations, diagnosis, and treatment
        of illness or injury on an ambulatory basis.
      </p>
      <p>
        In practice, POS 11 covers most of what a private practice does in its own office: routine
        visits, specialist consultations, follow-ups, minor procedures and preventive care.
      </p>
      <p>
        It is reported for each service line in Box 24B of the{" "}
        <Link href="/hcfa-form-cms-1500-guide/">CMS-1500</Link> (or the matching field of the
        electronic 837P). The payer uses it to decide which fee schedule rate applies, so a wrong
        code means the wrong payment, a denial or a mismatch with the documentation if the claim is
        reviewed.
      </p>
      <h2>When to Use Place of Service Code 11?</h2>
      <p>Use POS 11 in medical billing when:</p>
      <ul className="list-bullet">
        <li value={1}>
          The patient receives care at a{" "}
          <strong>physician-owned office or independently operated clinic</strong>
        </li>
        <li value={2}>
          Services are performed at the provider’s designated office location —{" "}
          <strong>not a hospital department</strong> (a separately maintained physician office on a
          hospital campus can still be POS 11)
        </li>
        <li value={3}>
          The encounter takes place in a <strong>non-facility setting</strong> rather than a
          hospital outpatient department
        </li>
        <li value={4}>
          The visit involves routine care such as{" "}
          <strong>
            evaluations, consultations, follow-up visits, or minor in-office procedures
          </strong>
        </li>
        <li value={5}>
          The office is <strong>not a provider-based department of a hospital</strong> or other
          institutional facility (who owns the practice does not decide it on its own)
        </li>
      </ul>
      <p>
        <strong>For example:</strong> If a patient visits an internal medicine physician’s private
        clinic for a follow-up appointment or annual wellness exam, POS 11 is generally the correct
        place of service code. However, if the same physician sees the patient in a hospital-based
        outpatient clinic, POS 22 (on-campus outpatient hospital), POS 19 (off-campus outpatient
        hospital) or another applicable code may be required depending on facility affiliation and
        payer-specific rules.
      </p>
      <h2>How POS 11 Impacts Reimbursements in Medical Billing</h2>
      <p>
        Medicare, Medicaid and most commercial payers use the POS code to decide whether to pay the{" "}
        <strong>facility rate</strong> or the <strong>non-facility rate</strong>.
      </p>
      <p>
        With POS 11, office-based services are paid at the <strong>non-facility rate</strong>, which
        is generally higher. In an office, the physician, not a facility, bears the cost of running
        the practice: staff, equipment, supplies and space. When the same service is given in a
        hospital outpatient department, the hospital bills its own facility charge on a{" "}
        <Link href="/ub04-form-medical-billing/">UB-04</Link>, and the physician is paid the lower
        facility rate.
      </p>
      <p>That cuts both ways for your practice:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Paid too little:</strong> an office visit sent with a facility code is paid at the
          lower rate, and nobody notices unless someone compares payments with the fee schedule.
        </li>
        <li value={2}>
          <strong>Paid too much:</strong> POS 11 on a service actually given in a hospital
          department is paid at a rate the practice wasn&apos;t owed. That is an overpayment the
          payer can recover, often for many claims at once.
        </li>
      </ul>
      <p>Common services billed under POS 11 include:</p>
      <ul className="list-bullet">
        <li value={1}>Routine office visits and annual wellness exams</li>
        <li value={2}>Specialist consultations and follow-up appointments</li>
        <li value={3}>Minor in-office procedures and diagnostic evaluations</li>
        <li value={4}>
          Behavioral health and therapy sessions in a private clinic or outpatient practice
        </li>
        <li value={5}>Preventive care services delivered at a physician-owned location</li>
      </ul>
      <h2>Common POS 11 Billing Mistakes — And How to Avoid Them</h2>
      <p>
        Most POS errors happen when 11 is used as a default, or when nobody checks where the visit
        actually took place.
      </p>
      <p>
        <strong>Common POS 11 billing mistakes include:</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>
          Using POS 11 for <strong>telehealth services</strong> when POS 02 or POS 10 is required
        </li>
        <li value={2}>
          Reporting POS 11 for{" "}
          <strong>hospital-based or facility-affiliated outpatient services</strong>
        </li>
        <li value={3}>
          Submitting claims where <strong>the documented service location does not match</strong>{" "}
          the reported POS code
        </li>
        <li value={4}>
          Overlooking <strong>payer-specific place of service billing guidelines</strong>
        </li>
        <li value={5}>
          Applying POS 11 as a <strong>default code</strong> across different encounter types
          without location verification
        </li>
        <li value={6}>
          Omitting required telehealth modifiers such as <strong>Modifier 95</strong> when
          applicable
        </li>
        <li value={7}>
          Failing to update the <strong>provider’s office address</strong> in the billing system
          after a practice relocation
        </li>
      </ul>
      <h2>Best Practices for Accurate POS 11 Billing</h2>
      <p>A short checklist for your billing team:</p>
      <ul className="list-bullet">
        <li value={1}>Check where the service happened before assigning POS 11, every time.</li>
        <li value={2}>
          Use POS 11 only for services in a physician&apos;s office or independently operated
          clinic, not a provider-based hospital department.
        </li>
        <li value={3}>
          Make sure the location in the documentation matches the POS code on the claim.
        </li>
        <li value={4}>
          Set telehealth visits up with their own POS code (02 or 10), or the in-person code plus
          modifier 95 only where that payer says so.
        </li>
        <li value={5}>
          If a provider works at both an office and a hospital clinic, check that each location is
          set up separately in your billing system.
        </li>
        <li value={6}>Update the service address in the billing system when an office moves.</li>
        <li value={7}>Review CMS and payer POS rules each year, as they change.</li>
        <li value={8}>
          Spot-check a sample of claims for POS errors, especially for providers who see patients in
          more than one place.
        </li>
      </ul>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. Its{" "}
        <Link href="/services/claims-submission/">claims submission service</Link> checks place of
        service along with codes, modifiers and provider details when it scrubs each claim; the
        page&apos;s tool, &quot;A claim&apos;s journey, stop by stop&quot;, shows where a claim can
        stall. If you&apos;re not sure your POS codes are right, book a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is POS 11 in medical billing?</h3>
      <p>
        POS 11 identifies healthcare services delivered in a physician’s office or independently
        operated clinic. It signals to insurance payers that care was provided in a non-facility
        setting rather than a hospital or institutional outpatient facility.
      </p>
      <h3>When should I use Place of Service Code 11?</h3>
      <p>
        Use POS 11 when a patient is seen at a provider-owned office or private practice. It applies
        to routine office visits, consultations, follow-up appointments, and in-person services
        performed outside a hospital or institutional setting.
      </p>
      <h3>Can POS 11 be used for telehealth services?</h3>
      <p>
        In some cases, yes. Certain payers allow POS 11 for telehealth billing when appropriate
        modifiers — such as Modifier 95 — are included. Requirements vary by payer, state, and
        policy type. Always verify before submitting telehealth claims under POS 11.
      </p>
      <h3>How does POS 11 affect reimbursement rates?</h3>
      <p>
        POS 11 typically qualifies services for the non-facility reimbursement rate, which is higher
        than the facility rate because the provider bears the overhead costs of the office setting.
        Reporting an incorrect POS code can result in underpayment, denials, or delayed claim
        processing.
      </p>
      <h3>Does POS 11 apply to behavioral health billing?</h3>
      <p>
        Yes. POS 11 is commonly used for behavioral health services — including counseling,
        psychotherapy, psychiatric evaluations, and medication management — provided in a private
        clinic or outpatient therapy practice. Telehealth behavioral health billing requirements may
        vary by payer and state guidelines.
      </p>
      <h3>Does POS 11 qualify for the non-facility reimbursement rate?</h3>
      <p>
        Yes. Under CMS guidelines, POS 11 services qualify for the non-facility reimbursement rate
        because the provider — not a hospital or facility — bears the operational overhead of the
        office setting, which is why this rate is typically higher than the facility rate.
      </p>
      <h3>Does POS 11 apply to urgent care visits?</h3>
      <p>
        Usually not. CMS has a separate code, POS 20 (Urgent Care Facility), for locations distinct
        from a hospital emergency room, an office, or a clinic that treat unscheduled, walk-in
        patients. POS 11 fits only when the walk-in care is given in a physician’s office, and a
        hospital-based clinic uses a hospital outpatient code (POS 19 or 22). Payer rules vary, so
        confirm which code each payer expects.
      </p>
    </>
  );
}
