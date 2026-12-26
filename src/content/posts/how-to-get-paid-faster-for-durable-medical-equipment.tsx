import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "how-to-get-paid-faster-for-durable-medical-equipment",
  title: "How to Get Paid Faster for DME: Why Claims Stall",
  seoTitle: "How to Get Paid Faster for DME: Why Claims Stall",
  description:
    "DME billing payment speed comes down to records: the order, proof of delivery, face-to-face visits and modifiers. What to fix in each, before you bill.",
  publishedAt: "2026-07-26T11:16:40.000Z",
  modifiedAt: "2026-10-15T19:58:32.602Z",
  showUpdated: true,
  related: {
    label: "The specialty",
    title: "DME billing",
    text: "A HCPCS code and modifiers for every item, rental months to track, and orders and proof of delivery on file before a claim goes out.",
    href: "/specialties/dme-billing/",
  },
  faqs: [
    {
      q: "How long does it take to get paid for DME claims?",
      a: "Medicare pays a clean electronic claim no sooner than day 14 after it's received and within 30 days. Other payers set their timing by contract and state prompt-payment law. Claims that stall usually do so for one of the reasons above.",
    },
    {
      q: "What is the most common reason DME claims get denied?",
      a: "Many DME denials trace back to the record: an incomplete order, missing proof of delivery, or notes that don't show the coverage criteria in the item's policy. Modifier errors and same-or-similar equipment are the next things to check.",
    },
    {
      q: "Does Medicare require prior authorization for all DME?",
      a: "No. Medicare requires it only for items on its Required Prior Authorization List, such as power mobility devices and some orthoses. The list grows, so check the current CMS list before delivery.",
    },
    {
      q: "Can I bill DME as a rental and later convert it to a purchase?",
      a: "Not by choice. Many items follow Medicare's capped rental rules: monthly rental payments for up to 13 continuous months, after which ownership passes to the patient. Billing a capped rental item as an outright purchase is a common cause of denials.",
    },
    {
      q: "How can a DME billing company help?",
      a: "A billing team can code each item with its HCPCS code and modifiers, check orders and proof of delivery before claims go out, send rental claims each month, and work denials and open claims. Gathering the clinical records and prior authorization still sits with the supplier and the prescriber.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        DME claims stall for a short list of reasons, and most of them are settled before the claim
        goes out: an order missing an element, no signed proof of delivery, a face-to-face visit or
        prior authorization Medicare needed before delivery, the wrong modifier for a rental month,
        or a claim sent to the wrong contractor. Get those right and a clean electronic Medicare
        claim is paid on Medicare&apos;s own schedule: no sooner than the 14th day after it&apos;s
        received, and within 30 days (
        <a
          href="https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/Downloads/clm104c01.pdf"
          rel="noopener"
        >
          Medicare Claims Processing Manual, ch. 1 §80.2
        </a>
        ).
      </p>
      <p>
        Below is each cause, what Medicare requires and what you can check before you bill. Medicaid
        and commercial plans set their own rules, so check each payer&apos;s policy too.
      </p>
      <h2>What has to be on file, and when</h2>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Record</p>
              </th>
              <th scope="col">
                <p>What Medicare needs</p>
              </th>
              <th scope="col">
                <p>When</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Standard written order (SWO)</p>
              </td>
              <td>
                <p>Six elements, signed by the treating practitioner</p>
              </td>
              <td>
                <p>Before the claim; before delivery for listed items</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Face-to-face encounter</p>
              </td>
              <td>
                <p>A practitioner visit within six months before the order, documented</p>
              </td>
              <td>
                <p>Before the order, for listed items</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Prior authorization</p>
              </td>
              <td>
                <p>An affirmed decision</p>
              </td>
              <td>
                <p>Before the item is furnished, for listed items</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Proof of delivery</p>
              </td>
              <td>
                <p>Signed by the patient or their designee</p>
              </td>
              <td>
                <p>At delivery; kept for seven years</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Medical record</p>
              </td>
              <td>
                <p>Shows the coverage criteria in the item&apos;s policy</p>
              </td>
              <td>
                <p>Before the claim</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>1. An order missing an element</h2>
      <p>
        Medicare replaced the detailed written order (DWO) with the standard written order (SWO) for
        dates of service from January 1, 2020. It must show the patient&apos;s name or Medicare
        number, a description of the item, the quantity where it applies, the treating
        practitioner&apos;s name or NPI, the order date and the practitioner&apos;s signature, and
        it must be in hand before you submit the claim (
        <a
          href="https://cms.gov/data-research/monitoring-programs/medicare-fee-service-compliance-programs/medical-review-and-education/dmepos-order-requirements"
          rel="noopener"
        >
          CMS, DMEPOS order requirements
        </a>
        ). The treating practitioner doesn&apos;t have to be a physician.
      </p>
      <p>
        The usual gaps are an unsigned or undated order, a description too vague to match the HCPCS
        code, or no quantity on a supply order. <strong>Check at intake:</strong> the six elements,
        and that the item ordered is the item you&apos;re delivering.
      </p>
      <h2>2. A face-to-face visit and order needed before delivery</h2>
      <p>
        For items on CMS&apos;s Required Face-to-Face Encounter and Written Order Prior to Delivery
        List, two more things apply. The treating practitioner must have seen the patient within the
        six months before the order, and the visit must be documented in the record. The complete
        order must also reach you before delivery, not just before billing (same CMS page).
      </p>
      <p>
        This one can&apos;t be fixed afterward: an order dated after delivery doesn&apos;t cure a
        listed item. CMS has added items to this list during 2026, so check every HCPCS code against
        the current list rather than relying on memory.
      </p>
      <h2>3. Prior authorization Medicare required</h2>
      <p>
        For items on Medicare&apos;s Required Prior Authorization List, prior authorization is a
        condition of payment. The list covers power mobility devices, pressure-reducing support
        surfaces, certain orthoses, lower limb prosthetics, pneumatic compression devices and a
        manual wheelchair base, and CMS added codes to it in 2026 (
        <a
          href="https://www.cms.gov/data-research/monitoring-programs/medicare-fee-service-compliance-programs/prior-authorization-and-pre-claim-review-initiatives/prior-authorization-process-certain-durable-medical-equipment-prosthetics-orthotics-and-supplies"
          rel="noopener"
        >
          CMS, prior authorization for certain DMEPOS items
        </a>
        ). Most DME isn&apos;t on it.
      </p>
      <p>
        The request goes to the DME contractor before the item is furnished, and a listed item
        delivered without an affirmed decision isn&apos;t payable. Medicaid and commercial plans
        keep their own lists. <strong>Check at intake:</strong> look up each code on the
        payer&apos;s current list, and don&apos;t schedule delivery of a listed item until the
        decision is on file.
      </p>
      <h2>4. Proof of delivery missing or incomplete</h2>
      <p>
        Medicare&apos;s own denial reasons for DME include no proof of delivery, a missing or
        illegible signature, a missing patient name or delivery address, and a signature date that
        doesn&apos;t match the date of service (
        <a
          href="https://www.cms.gov/files/document/generic-dme-reason-codes-statements.pdf"
          rel="noopener"
        >
          CMS generic DME reason codes
        </a>
        ). When you deliver directly, the date of service is the delivery date. When you ship, the
        shipping date can be the date of service, and your records must link the package to the
        delivery service&apos;s tracking.
      </p>
      <p>
        Proof of delivery has to be kept for seven years from the date of service, whatever the
        delivery method (
        <a
          href="https://www.cms.gov/files/document/cert-dme-proof-delivery-requirements-mac-message.pdf"
          rel="noopener"
        >
          CMS, DME proof of delivery requirements
        </a>
        ). <strong>Check before billing:</strong> name, address, item and quantity, date and
        signature, all present and legible.
      </p>
      <h2>5. The wrong modifier</h2>
      <p>DME modifiers say how an item was supplied and what the record shows:</p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Modifier</p>
              </th>
              <th scope="col">
                <p>Meaning</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>NU</p>
              </td>
              <td>
                <p>New equipment, purchased</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>UE</p>
              </td>
              <td>
                <p>Used equipment, purchased</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>RR</p>
              </td>
              <td>
                <p>Rental</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>KH</p>
              </td>
              <td>
                <p>Capped rental, first month</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>KI</p>
              </td>
              <td>
                <p>Capped rental, second and third months</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>KJ</p>
              </td>
              <td>
                <p>Capped rental, months four to thirteen</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>KX</p>
              </td>
              <td>
                <p>The item&apos;s coverage criteria are met and documented</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>GA</p>
              </td>
              <td>
                <p>A signed advance beneficiary notice is on file</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>GY</p>
              </td>
              <td>
                <p>The item isn&apos;t a Medicare benefit</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Capped rental items, such as hospital beds and many wheelchairs, are paid monthly for up to
        13 continuous months, after which the patient owns the item (
        <a
          href="https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-414/subpart-D/section-414.229"
          rel="noopener"
        >
          42 CFR 414.229
        </a>
        ). The supplier doesn&apos;t choose when to convert a rental to a purchase. Claims go each
        month with RR and the month&apos;s modifier, and the usual errors are a month billed with
        the wrong modifier, a capped item billed as a purchase, or KX added when the record
        doesn&apos;t show the criteria. The{" "}
        <Link href="/specialties/dme-billing/">DME billing page</Link> has a tool to &quot;Follow a
        capped rental&quot; month by month.
      </p>
      <h2>6. Same or similar equipment</h2>
      <p>
        Medicare denies an item when the patient already has the same or similar equipment within
        its reasonable useful lifetime, usually five years. A patient who changed suppliers or moved
        may not mention it. <strong>Check before delivery:</strong> run a same-or-similar check on
        the DME contractor&apos;s portal along with eligibility. Our{" "}
        <Link href="/services/eligibility-verification/">eligibility verification page</Link> shows,
        in &quot;What a check before the visit covers&quot;, what a full check includes.
      </p>
      <h2>7. CMNs and DIFs: the forms went, the information didn&apos;t</h2>
      <p>
        Medicare stopped using certificates of medical necessity (CMNs) and DME information forms
        (DIFs) for dates of service from January 1, 2023 (
        <a
          href="https://www.cms.gov/newsroom/news-alert/cms-discontinuing-use-certificates-medical-necessity-and-durable-medical-equipment-information-forms"
          rel="noopener"
        >
          CMS
        </a>
        ). What they recorded, such as an oxygen patient&apos;s test results, still has to be in the
        medical record, and KX on the claim says it is.
      </p>
      <h2>8. The claim went to the wrong DME contractor</h2>
      <p>
        Medicare DME claims go to one of four DME Medicare Administrative Contractors (Jurisdictions
        A, B, C and D), chosen by the patient&apos;s permanent address, not by where you are or
        where the item was delivered (
        <a
          href="https://www.cms.gov/medicare/coding-billing/medicare-administrative-contractors-macs/who-are-macs"
          rel="noopener"
        >
          CMS, who are the MACs
        </a>
        ). Noridian holds Jurisdictions A and D, and CGS holds B and C. For example, a patient who
        lives in New York and winters in Florida is billed to Jurisdiction A, wherever the equipment
        was delivered.
      </p>
      <h2>When an additional documentation request arrives</h2>
      <p>
        If a claim is picked for prepayment review, the contractor sends an additional documentation
        request (ADR). You have 45 calendar days to send the records, with no extensions, and a
        claim whose records haven&apos;t arrived by day 46 is denied (
        <a
          href="https://www.cms.gov/Regulations-and-Guidance/Guidance/Transmittals/Downloads/R567PI.pdf"
          rel="noopener"
        >
          CMS transmittal 567
        </a>
        ). Send the whole file at once: the order, the face-to-face notes where they apply, proof of
        delivery, and the records that show the coverage criteria.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>How long does it take to get paid for DME claims?</h3>
      <p>
        Medicare pays a clean electronic claim no sooner than day 14 after it&apos;s received and
        within 30 days. Other payers set their timing by contract and state prompt-payment law.
        Claims that stall usually do so for one of the reasons above.
      </p>
      <h3>What is the most common reason DME claims get denied?</h3>
      <p>
        Many DME denials trace back to the record: an incomplete order, missing proof of delivery,
        or notes that don&apos;t show the coverage criteria in the item&apos;s policy. Modifier
        errors and same-or-similar equipment are the next things to check.
      </p>
      <h3>Does Medicare require prior authorization for all DME?</h3>
      <p>
        No. Medicare requires it only for items on its Required Prior Authorization List, such as
        power mobility devices and some orthoses. The list grows, so check the current CMS list
        before delivery.
      </p>
      <h3>Can I bill DME as a rental and later convert it to a purchase?</h3>
      <p>
        Not by choice. Many items follow Medicare&apos;s capped rental rules: monthly rental
        payments for up to 13 continuous months, after which ownership passes to the patient.
        Billing a capped rental item as an outright purchase is a common cause of denials.
      </p>
      <h3>How can a DME billing company help?</h3>
      <p>
        A billing team can code each item with its HCPCS code and modifiers, check orders and proof
        of delivery before claims go out, send rental claims each month, and work denials and open
        claims. Gathering the clinical records and prior authorization still sits with the supplier
        and the prescriber.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team that bills for DME
        suppliers: HCPCS codes and modifiers, orders and proof of delivery checked before each
        claim, rental claims sent each month, and denials and open claims followed up by payer and
        age. The <Link href="/specialties/dme-billing/">DME billing page</Link> sets out what we
        handle, and its tool, &quot;Follow a capped rental&quot;, shows which modifier each rental
        month takes. To talk through your own claims, book a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
    </>
  );
}
