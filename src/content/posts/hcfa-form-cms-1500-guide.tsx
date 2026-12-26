import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "hcfa-form-cms-1500-guide",
  title: "HCFA Form (CMS-1500): Every Box, and Where to Get One",
  seoTitle: "HCFA Form (CMS-1500): Every Box, and Where to Get One",
  description:
    "The HCFA form is the CMS-1500 professional claim form. What all 33 boxes mean, where to buy red-ink originals, and the errors that get claims rejected.",
  publishedAt: "2026-09-03T12:45:39.000Z",
  modifiedAt: "2026-12-01T11:02:00.446Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Claims submission",
    text: "Charges entered, scrubbed and submitted clean, then tracked to a decision.",
    href: "/services/claims-submission/",
  },
  faqs: [
    {
      q: "What is the HCFA form used for?",
      a: "The HCFA form, now officially known as the CMS-1500, is used to submit professional healthcare claims for eligible services to insurance payers.",
    },
    {
      q: "Is HCFA the same as CMS-1500?",
      a: "HCFA is the legacy name, from the former Health Care Financing Administration. The current professional paper claim form is called the CMS-1500.",
    },
    {
      q: "How many boxes are on a CMS-1500 form?",
      a: "The CMS-1500 contains 33 numbered items, with some items divided into lettered parts. It holds up to 12 diagnosis codes in item 21 and six service lines in item 24.",
    },
    {
      q: "Where can I get CMS-1500 forms?",
      a: "CMS doesn’t supply them. Buy original red-ink forms from the U.S. Government Publishing Office, a printing company or an office supply store. Payers that scan paper claims can’t read a downloaded or photocopied form.",
    },
    {
      q: "What is Box 21 on the CMS-1500?",
      a: "Box 21 is used to report diagnosis information, including applicable ICD-10-CM codes.",
    },
    {
      q: "What is Box 24D on the CMS-1500?",
      a: "Box 24D is used to report procedures, services, or supplies, generally using applicable CPT or HCPCS codes and modifiers.",
    },
    {
      q: "What is Box 24E?",
      a: "Box 24E contains the diagnosis pointer that connects a billed service to the appropriate diagnosis reported in Box 21.",
    },
    {
      q: "What is Box 33 on the CMS-1500?",
      a: "Box 33 contains billing provider information, including applicable provider or organization details and contact information.",
    },
    {
      q: "Is the CMS-1500 used for electronic claims?",
      a: "The CMS-1500 is a paper claim form. Professional claims submitted electronically generally use the 837P transaction format.",
    },
    {
      q: "Can every healthcare provider use the CMS-1500?",
      a: "The CMS-1500 is designed for professional (non-institutional) claims. Hospitals and other facilities bill institutional claims on the UB-04 or its electronic version, the 837I.",
    },
    {
      q: "What happens if a CMS-1500 claim contains incorrect information?",
      a: "A claim containing incorrect or incomplete information may be rejected, denied, delayed, or require correction and resubmission. The specific outcome depends on the error and payer requirements.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        The HCFA form is the old name for the <strong>CMS-1500</strong>, the standard claim form
        that physicians and other practitioners use to bill insurers for professional services. HCFA
        was the federal agency that became CMS in 2001, and the name stuck. Today most of these
        claims are sent electronically as the <strong>837P</strong>, which carries the same
        information; the CMS-1500 is its paper version.
      </p>
      <h2>Quick Answer: What Is the HCFA Form?</h2>
      <p>
        The{" "}
        <strong>
          HCFA form is the commonly used legacy name for the CMS-1500 health insurance claim form
        </strong>
        . It reports who was seen, by whom, where, for what diagnosis, which services were performed
        and what was charged, so the payer can decide what to pay.
      </p>
      <p>
        In the path to getting paid, the claim comes after the visit is documented, coded and
        entered as charges, and before the payer adjudicates it and sends back a payment or a
        denial. Whether your practice sends paper or electronic claims, the CMS-1500&apos;s boxes
        are a useful map of what every professional claim has to get right. CMS and the National
        Uniform Claim Committee (NUCC) publish the guidance on the form and its use.
      </p>
      <h2>What Does HCFA Stand For?</h2>
      <p>
        <strong>HCFA stands for Health Care Financing Administration.</strong>
      </p>
      <p>
        HCFA was the federal agency that ran Medicare and oversaw parts of Medicaid policy. In 2001
        it was renamed the <strong>{"Centers for Medicare & Medicaid Services (CMS)"}</strong>.
      </p>
      <p>
        The old name stayed in everyday billing language, so you will still hear &quot;HCFA
        form&quot;, &quot;HCFA 1500&quot; and &quot;HCFA claim form&quot;. All of them mean the
        professional claim form now called the CMS-1500.
      </p>
      <h2>Is the HCFA Form the Same as the CMS-1500?</h2>
      <p>
        <strong>Yes in practice, but CMS-1500 is the official name of the current form.</strong>
      </p>
      <p>
        &quot;HCFA&quot; refers to the former agency and the older form&apos;s name. The CMS-1500 is
        the current standardized paper claim form for professional services.
      </p>
      <p>
        The <strong>NUCC</strong> maintains the CMS-1500 form and publishes its reference
        instruction manual, usually updated in July. Version 13.0, released in July 2025, is still
        the current one.
      </p>
      <h3>HCFA vs. CMS-1500 at a Glance</h3>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Term</p>
              </th>
              <th scope="col">
                <p>Meaning</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>HCFA</p>
              </td>
              <td>
                <p>Former name of the federal healthcare agency</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>HCFA 1500</p>
              </td>
              <td>
                <p>Legacy term commonly used for the professional claim form</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CMS</p>
              </td>
              <td>
                <p>{"Centers for Medicare & Medicaid Services"}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CMS-1500</p>
              </td>
              <td>
                <p>Current standardized professional paper claim form</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>837P</p>
              </td>
              <td>
                <p>Electronic professional healthcare claim transaction</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Knowing these terms helps when you talk to your billing team, clearinghouse, payers and
        software vendors: they may use any of them for the same thing.
      </p>
      <h2>Why Is the CMS-1500 Form Important in Medical Billing?</h2>
      <p>
        The CMS-1500 is how a professional claim tells the payer everything it needs to decide what
        to pay. A claim has to establish:
      </p>
      <ul className="list-bullet">
        <li value={1}>Who received the services</li>
        <li value={2}>Which provider performed them</li>
        <li value={3}>Where they were provided</li>
        <li value={4}>What was performed</li>
        <li value={5}>
          Which diagnosis codes support them, and so why they were medically necessary
        </li>
        <li value={6}>What was charged</li>
        <li value={7}>Which payer is responsible</li>
      </ul>
      <p>
        If any of these is missing or doesn&apos;t match the payer&apos;s records, the claim is
        rejected before processing or denied after it. Either way, your practice waits longer to be
        paid and someone has to fix and resend it.
      </p>
      <p>
        CMS identifies the CMS-1500 as the professional paper claim form for certain
        non-institutional claims, while the 837P is used for electronic professional claims.
        Hospitals and other facilities bill on a different form, the{" "}
        <Link href="/ub04-form-medical-billing/">UB-04</Link>.
      </p>
      <h2>Understanding the CMS-1500 Claim Form</h2>
      <p>
        The form contains <strong>33 numbered items</strong>, and several of them are split into
        lettered parts. Item 21 holds up to 12 diagnosis codes, and item 24 has six service lines.
        Not every item applies to every claim, and payer-specific rules can change what has to be
        reported. Here is every item, by the names in the{" "}
        <a
          href="https://www.nucc.org/images/stories/PDF/1500_claim_form_instruction_manual_2025_07-v13.pdf"
          rel="noopener"
        >
          NUCC&apos;s July 2025 instruction manual
        </a>
        .
      </p>
      <h3>Items 1 to 13: the patient and the insurance</h3>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Item</p>
              </th>
              <th scope="col">
                <p>Name on the form</p>
              </th>
              <th scope="col">
                <p>What goes there</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>1</p>
              </td>
              <td>
                <p>
                  Medicare, Medicaid, TRICARE, CHAMPVA, Group Health Plan, FECA Black Lung, Other
                </p>
              </td>
              <td>
                <p>The type of coverage the claim is billed to</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>1a</p>
              </td>
              <td>
                <p>Insured’s ID Number</p>
              </td>
              <td>
                <p>The member ID from the insurance card</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>2</p>
              </td>
              <td>
                <p>Patient’s Name</p>
              </td>
              <td>
                <p>Last name, first name and middle initial, as on the card</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>3</p>
              </td>
              <td>
                <p>Patient’s Birth Date, Sex</p>
              </td>
              <td>
                <p>The patient’s date of birth and sex</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>4</p>
              </td>
              <td>
                <p>Insured’s Name</p>
              </td>
              <td>
                <p>The policyholder, who may not be the patient</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>5</p>
              </td>
              <td>
                <p>Patient’s Address</p>
              </td>
              <td>
                <p>The patient’s address and phone number</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>6</p>
              </td>
              <td>
                <p>Patient Relationship to Insured</p>
              </td>
              <td>
                <p>Self, spouse, child or other</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>7</p>
              </td>
              <td>
                <p>Insured’s Address</p>
              </td>
              <td>
                <p>The policyholder’s address</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>8</p>
              </td>
              <td>
                <p>Reserved for NUCC Use</p>
              </td>
              <td>
                <p>Left blank</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>9</p>
              </td>
              <td>
                <p>Other Insured’s Name</p>
              </td>
              <td>
                <p>The policyholder of any other coverage, when item 11d is yes</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>9a</p>
              </td>
              <td>
                <p>Other Insured’s Policy or Group Number</p>
              </td>
              <td>
                <p>That other policy’s number</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>9b and 9c</p>
              </td>
              <td>
                <p>Reserved for NUCC Use</p>
              </td>
              <td>
                <p>Left blank</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>9d</p>
              </td>
              <td>
                <p>Insurance Plan Name or Program Name</p>
              </td>
              <td>
                <p>The other plan’s name</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>10a to 10c</p>
              </td>
              <td>
                <p>Is Patient’s Condition Related To</p>
              </td>
              <td>
                <p>Employment, an auto accident (with the state) or another accident: yes or no</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>10d</p>
              </td>
              <td>
                <p>Claim Codes (Designated by NUCC)</p>
              </td>
              <td>
                <p>Condition codes, when the payer requires them</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>11</p>
              </td>
              <td>
                <p>Insured’s Policy, Group, or FECA Number</p>
              </td>
              <td>
                <p>The group number from the card</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>11a</p>
              </td>
              <td>
                <p>Insured’s Date of Birth, Sex</p>
              </td>
              <td>
                <p>The policyholder’s, when that isn’t the patient</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>11b</p>
              </td>
              <td>
                <p>Other Claim ID (Designated by NUCC)</p>
              </td>
              <td>
                <p>
                  A claim number another payer gave this injury, such as a property and casualty
                  claim
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>11c</p>
              </td>
              <td>
                <p>Insurance Plan Name or Program Name</p>
              </td>
              <td>
                <p>The primary plan’s name</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>11d</p>
              </td>
              <td>
                <p>Is there another Health Benefit Plan?</p>
              </td>
              <td>
                <p>Yes sends you to items 9, 9a and 9d</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>12</p>
              </td>
              <td>
                <p>Patient’s or Authorized Person’s Signature</p>
              </td>
              <td>
                <p>Authorizes the release of information the claim needs, or “Signature on File”</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>13</p>
              </td>
              <td>
                <p>Insured’s or Authorized Person’s Signature</p>
              </td>
              <td>
                <p>Authorizes the payer to pay the provider directly</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>Items 14 to 23: the claim</h3>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Item</p>
              </th>
              <th scope="col">
                <p>Name on the form</p>
              </th>
              <th scope="col">
                <p>What goes there</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>14</p>
              </td>
              <td>
                <p>Date of Current Illness, Injury, or Pregnancy (LMP)</p>
              </td>
              <td>
                <p>
                  When the condition began, with a qualifier: 431 for onset, 484 for last menstrual
                  period
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>15</p>
              </td>
              <td>
                <p>Other Date</p>
              </td>
              <td>
                <p>
                  Another date that matters, such as the initial treatment date, with its qualifier
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>16</p>
              </td>
              <td>
                <p>Dates Patient Unable to Work in Current Occupation</p>
              </td>
              <td>
                <p>From and to, when the patient can’t work</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>17</p>
              </td>
              <td>
                <p>Name of Referring Provider or Other Source</p>
              </td>
              <td>
                <p>The referring, ordering or supervising provider, with qualifier DN, DK or DQ</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>17a</p>
              </td>
              <td>
                <p>Other ID#</p>
              </td>
              <td>
                <p>A non-NPI identifier, when the payer asks for one</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>17b</p>
              </td>
              <td>
                <p>NPI #</p>
              </td>
              <td>
                <p>That provider’s NPI</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>18</p>
              </td>
              <td>
                <p>Hospitalization Dates Related to Current Services</p>
              </td>
              <td>
                <p>Admission and discharge dates, when the services relate to an inpatient stay</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>19</p>
              </td>
              <td>
                <p>Additional Claim Information (Designated by NUCC)</p>
              </td>
              <td>
                <p>Extra information the payer requires</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>20</p>
              </td>
              <td>
                <p>Outside Lab? $Charges</p>
              </td>
              <td>
                <p>
                  Yes, with the purchase price, when you bill for tests an outside lab performed
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>21</p>
              </td>
              <td>
                <p>Diagnosis or Nature of Illness or Injury</p>
              </td>
              <td>
                <p>Up to 12 ICD-10-CM codes, lettered A to L, with the ICD indicator 0</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>22</p>
              </td>
              <td>
                <p>Resubmission and/or Original Reference Number</p>
              </td>
              <td>
                <p>
                  7 to replace or 8 to void a claim already sent, with the payer’s original claim
                  number
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>23</p>
              </td>
              <td>
                <p>Prior Authorization Number</p>
              </td>
              <td>
                <p>The payer’s authorization or referral number, when the service needs one</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>Item 24: the service lines</h3>
      <p>
        Each claim has six service lines. The shaded top half of each line is for supplemental
        information, such as a drug’s NDC.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Item</p>
              </th>
              <th scope="col">
                <p>Name on the form</p>
              </th>
              <th scope="col">
                <p>What goes there</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>24A</p>
              </td>
              <td>
                <p>Date(s) of Service</p>
              </td>
              <td>
                <p>From and to dates for the line</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>24B</p>
              </td>
              <td>
                <p>Place of Service</p>
              </td>
              <td>
                <p>The two-digit place of service code, such as 11 for an office</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>24C</p>
              </td>
              <td>
                <p>EMG</p>
              </td>
              <td>
                <p>Y when the service was an emergency, if the payer asks</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>24D</p>
              </td>
              <td>
                <p>Procedures, Services, or Supplies</p>
              </td>
              <td>
                <p>The CPT or HCPCS code, with up to four modifiers</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>24E</p>
              </td>
              <td>
                <p>Diagnosis Pointer</p>
              </td>
              <td>
                <p>The letter or letters from item 21 that explain the line, primary first</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>24F</p>
              </td>
              <td>
                <p>$Charges</p>
              </td>
              <td>
                <p>The charge for the line</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>24G</p>
              </td>
              <td>
                <p>Days or Units</p>
              </td>
              <td>
                <p>The number of days or units billed</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>24H</p>
              </td>
              <td>
                <p>EPSDT/Family Plan</p>
              </td>
              <td>
                <p>Medicaid’s child screening or family planning indicators, when they apply</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>24I</p>
              </td>
              <td>
                <p>ID Qualifier</p>
              </td>
              <td>
                <p>The type of any non-NPI ID in the shaded area</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>24J</p>
              </td>
              <td>
                <p>Rendering Provider ID #</p>
              </td>
              <td>
                <p>
                  The NPI of the clinician who performed the service, when it differs from item 33a
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>Items 25 to 33: the provider and the totals</h3>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Item</p>
              </th>
              <th scope="col">
                <p>Name on the form</p>
              </th>
              <th scope="col">
                <p>What goes there</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>25</p>
              </td>
              <td>
                <p>Federal Tax ID Number</p>
              </td>
              <td>
                <p>The billing provider’s EIN or SSN</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>26</p>
              </td>
              <td>
                <p>Patient’s Account No.</p>
              </td>
              <td>
                <p>
                  Your own account number for the patient, which payers send back on the remittance
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>27</p>
              </td>
              <td>
                <p>Accept Assignment?</p>
              </td>
              <td>
                <p>Whether the provider accepts the payer’s assignment</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>28</p>
              </td>
              <td>
                <p>Total Charge</p>
              </td>
              <td>
                <p>The total of the lines in item 24F</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>29</p>
              </td>
              <td>
                <p>Amount Paid</p>
              </td>
              <td>
                <p>What the patient or another payer has already paid toward these services</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>30</p>
              </td>
              <td>
                <p>Reserved for NUCC Use</p>
              </td>
              <td>
                <p>Left blank</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>31</p>
              </td>
              <td>
                <p>Signature of Physician or Supplier Including Degrees or Credentials</p>
              </td>
              <td>
                <p>The provider’s signature, or “Signature on File”, and the date</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>32</p>
              </td>
              <td>
                <p>Service Facility Location Information</p>
              </td>
              <td>
                <p>The name and address of the place the services were performed</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>32a and 32b</p>
              </td>
              <td>
                <p>NPI# and Other ID#</p>
              </td>
              <td>
                <p>That location’s NPI, and any other ID the payer asks for</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>33</p>
              </td>
              <td>
                <p>{"Billing Provider Info & Ph #"}</p>
              </td>
              <td>
                <p>The name, address and phone number of the provider or group being paid</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>33a and 33b</p>
              </td>
              <td>
                <p>NPI# and Other ID#</p>
              </td>
              <td>
                <p>The billing provider’s NPI, and any other ID the payer asks for</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        What each box needs can vary by payer, claim type and circumstance. NUCC notes that its
        instructions are a standardized guide and that payers may have additional requirements, so
        check each payer&apos;s own instructions rather than assuming one rule fits every insurer.
      </p>
      <h2>Which CMS-1500 Boxes Are Most Important?</h2>
      <p>Every box that applies matters, but errors in these five cause the most trouble.</p>
      <h3>Box 21: Diagnosis Codes</h3>
      <p>
        Box 21 reports the ICD-10-CM diagnosis codes. They must match the patient&apos;s documented
        condition and support the medical necessity of each service billed. A diagnosis that
        doesn&apos;t support the service is a common reason for a medical-necessity denial.
      </p>
      <h3>Box 24D: CPT and HCPCS Codes</h3>
      <p>
        Box 24D reports the services, procedures or supplies, with any modifiers. A wrong code or a
        missing modifier can fail the payer&apos;s edits or pay at the wrong rate.
      </p>
      <h3>Box 24E: Diagnosis Pointer</h3>
      <p>
        The pointer links each service line to the diagnosis in Box 21 that explains it. Point a
        line at the wrong diagnosis and a correctly coded service can still be denied.
      </p>
      <h3>Box 24J: Rendering Provider</h3>
      <p>
        Box 24J identifies the clinician who performed the service. It must match the payer&apos;s
        enrollment and credentialing records, or the claim can be rejected even when everything else
        is right.
      </p>
      <h3>Box 33: Billing Provider Information</h3>
      <p>
        Box 33 identifies the provider or organization billing the claim. Wrong details here can get
        the claim rejected, misrouted or delayed.
      </p>
      <h2>What Is a Claim Number?</h2>
      <p>
        A{" "}
        <strong>
          claim number is generally assigned by the payer after a claim has been received and
          entered into its processing system
        </strong>
        . It is not the same as the patient account number your practice assigns.
      </p>
      <h3>Claim Number vs. Patient Account Number</h3>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>
                  <strong>Identifier</strong>
                </p>
              </th>
              <th scope="col">
                <p>
                  <strong>Assigned By</strong>
                </p>
              </th>
              <th scope="col">
                <p>
                  <strong>Main Purpose</strong>
                </p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Claim Number</p>
              </td>
              <td>
                <p>Insurance payer</p>
              </td>
              <td>
                <p>Tracks the submitted claim</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Patient Account Number</p>
              </td>
              <td>
                <p>Healthcare provider</p>
              </td>
              <td>
                <p>Tracks the patient’s account internally</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The payer may give you the claim number on an Explanation of Benefits (
        <Link href="/what-is-eob-in-medical-billing/">EOB</Link>), an Electronic Remittance Advice
        (ERA), its portal or a claim-status response. Keep it: when you follow up on a claim, the
        payer will ask for it first.
      </p>
      <h2>How Does the HCFA Form Work With Insurance Companies?</h2>
      <p>Once the claim arrives, the payer checks it against its records and rules, including:</p>
      <ul className="list-bullet">
        <li value={1}>Patient eligibility and coordination of benefits</li>
        <li value={2}>Provider enrollment</li>
        <li value={3}>Diagnosis and procedure codes, and modifiers</li>
        <li value={4}>Place of service</li>
        <li value={5}>Medical necessity</li>
        <li value={6}>Authorization requirements</li>
        <li value={7}>Filing deadlines</li>
        <li value={8}>Contractual payment rules</li>
      </ul>
      <p>
        It then adjudicates the claim and returns a payment, or an explanation of why the claim was
        denied, rejected or adjusted.
      </p>
      <p>
        That is why the work before submission matters most. A wrong member ID entered at check-in
        or a coding slip in the chart becomes a rejection, a denial or a delayed payment weeks
        later, when it costs more staff time to fix.
      </p>
      <h2>CMS-1500 vs. 837P: What Is the Difference?</h2>
      <p>
        <strong>They are not the same format, but they carry the same claim.</strong>
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>CMS-1500</strong> is the standardized paper claim form for professional claims.
        </li>
        <li value={2}>
          <strong>837P</strong> is the electronic transaction used to submit professional claims.
        </li>
      </ul>
      <p>
        CMS describes the 837P as the standard electronic format for professional claims, and the
        CMS-1500 as the paper form used when paper submission is permitted or required. Even if your
        practice only sends electronic claims, the CMS-1500&apos;s layout is a handy way to
        understand how the data in your billing system fits together.
      </p>
      <h2>Paper vs. Electronic CMS-1500 Claims</h2>
      <h3>Electronic Claims</h3>
      <p>
        Most professional claims are sent electronically through a clearinghouse. The clearinghouse
        checks each claim against basic edits before it reaches the payer, and sends back
        acknowledgments and rejections you can track and correct.
      </p>
      <h3>Paper Claims</h3>
      <p>
        Paper may still be allowed or required in certain situations, depending on the payer. CMS
        states that providers may use electronic submission methods and, in qualifying
        circumstances, paper CMS-1500 claims.
      </p>
      <p>
        When you do send paper, follow the payer&apos;s requirements and use original forms printed
        in red ink. CMS notes that photocopies may not be accepted, because paper claims are read by
        scanners built to the form&apos;s exact specifications.
      </p>
      <h2>Where to Get CMS-1500 Forms</h2>
      <p>
        <a
          href="https://www.cms.gov/medicare/billing/electronicbillingeditrans/1500"
          rel="noopener"
        >
          CMS
        </a>{" "}
        doesn’t supply the form. It points practices to the U.S. Government Publishing Office
        (1-866-512-1800), local printing companies and office supply stores, which sell it as single
        sheets, multi-part sets, continuous-feed and laser forms.
      </p>
      <p>
        Buy originals. Payers that scan paper claims read them by optical character recognition,
        which needs the form printed in its red “dropout” ink (Flint OCR Red J6983, or an exact
        match). A form you download or photocopy can’t be scanned, so keep it for reference and
        training, not for sending claims.
      </p>
      <p>
        Before you send Medicare a paper claim, check that you’re allowed to: Medicare takes paper
        CMS-1500 claims only from providers that qualify for a waiver of its electronic billing
        requirement.
      </p>
      <h2>Common HCFA/CMS-1500 Billing Errors</h2>
      <p>Most claim problems come from a short list of mistakes.</p>
      <h3>1. Incorrect Patient Information</h3>
      <p>
        The patient&apos;s name, date of birth or member ID doesn&apos;t match the payer&apos;s
        records, often because of a typo at registration or an old card.
      </p>
      <h3>2. Invalid Insurance Information</h3>
      <p>
        An outdated member ID or the wrong payer means the claim can&apos;t be processed, or goes to
        a plan that isn&apos;t the patient&apos;s primary.
      </p>
      <h3>3. Incorrect CPT or HCPCS Codes</h3>
      <p>
        The wrong procedure or supply code can fail the payer&apos;s edits, be denied, or pay at the
        wrong rate.
      </p>
      <h3>4. Diagnosis Coding Errors</h3>
      <p>
        A diagnosis that is inaccurate or not supported by the documentation may not establish
        medical necessity for the service.
      </p>
      <h3>5. Incorrect Modifiers</h3>
      <p>
        Modifiers must be reported correctly and only when the service and the payer&apos;s rules
        support them.
      </p>
      <h3>6. Incorrect Place of Service</h3>
      <p>
        Box 24B must show where the service actually happened, using the code the payer expects.
        Place of service also changes the rate: see{" "}
        <Link href="/place-of-service-pos-11-in-medical-billing/">POS 11 in medical billing</Link>{" "}
        for the office setting.
      </p>
      <h3>7. Missing Authorization</h3>
      <p>
        When a service requires prior authorization, a missing or unreported authorization number
        can lead to a denial.
      </p>
      <h3>8. Provider Information Mismatches</h3>
      <p>
        A wrong NPI, taxonomy, rendering provider or billing provider can stop a claim from being
        processed.
      </p>
      <h2>How Can Providers Reduce CMS-1500 Claim Errors?</h2>
      <p>
        Most of these errors are caught before the claim leaves your office, or not at all. A short
        checklist for each claim:
      </p>
      <ul className="list-bullet">
        <li value={1}>Verify the patient&apos;s eligibility and insurance before the visit.</li>
        <li value={2}>Confirm name, date of birth and member ID against the card.</li>
        <li value={3}>Review the documentation before coding.</li>
        <li value={4}>Check CPT, HCPCS and ICD-10-CM codes, modifiers and diagnosis pointers.</li>
        <li value={5}>Check the place of service against where the visit happened.</li>
        <li value={6}>Confirm any required authorization number is on the claim.</li>
        <li value={7}>Check rendering and billing provider details against enrollment records.</li>
        <li value={8}>Scrub the claim before it is sent.</li>
        <li value={9}>Work every rejection and denial, and look for the ones that repeat.</li>
        <li value={10}>Follow up on claims the payer hasn&apos;t answered.</li>
      </ul>
      <p>
        Submission isn&apos;t the finish line. Claim status checks, denial management, payment
        posting and A/R follow-up are what turn a submitted claim into money in the bank.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team. Its{" "}
        <Link href="/services/claims-submission/">claims submission service</Link> enters your
        charges, scrubs each CMS-1500 or 837P claim against payer edits and follows it to a
        decision; the page&apos;s tool, &quot;A claim&apos;s journey, stop by stop&quot;, shows
        where a claim can stall. To have your own claims looked at, book a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions About the HCFA Form</h2>
      <h3>What is the HCFA form used for?</h3>
      <p>
        The HCFA form, now officially known as the CMS-1500, is used to submit professional
        healthcare claims for eligible services to insurance payers.
      </p>
      <h3>Is HCFA the same as CMS-1500?</h3>
      <p>
        HCFA is the legacy name, from the former Health Care Financing Administration. The current
        professional paper claim form is called the CMS-1500.
      </p>
      <h3>How many boxes are on a CMS-1500 form?</h3>
      <p>
        The CMS-1500 contains <strong>33 numbered items</strong>, with some items divided into
        lettered parts. It holds up to 12 diagnosis codes in item 21 and six service lines in item
        24.
      </p>
      <h3>Where can I get CMS-1500 forms?</h3>
      <p>
        CMS doesn’t supply them. Buy original red-ink forms from the U.S. Government Publishing
        Office, a printing company or an office supply store. Payers that scan paper claims can’t
        read a downloaded or photocopied form.
      </p>
      <h3>What is Box 21 on the CMS-1500?</h3>
      <p>Box 21 is used to report diagnosis information, including applicable ICD-10-CM codes.</p>
      <h3>What is Box 24D on the CMS-1500?</h3>
      <p>
        Box 24D is used to report procedures, services, or supplies, generally using applicable CPT
        or HCPCS codes and modifiers.
      </p>
      <h3>What is Box 24E?</h3>
      <p>
        Box 24E contains the diagnosis pointer that connects a billed service to the appropriate
        diagnosis reported in Box 21.
      </p>
      <h3>What is Box 33 on the CMS-1500?</h3>
      <p>
        Box 33 contains billing provider information, including applicable provider or organization
        details and contact information.
      </p>
      <h3>Is the CMS-1500 used for electronic claims?</h3>
      <p>
        The CMS-1500 is a paper claim form. Professional claims submitted electronically generally
        use the <strong>837P transaction format</strong>.
      </p>
      <h3>Can every healthcare provider use the CMS-1500?</h3>
      <p>
        The CMS-1500 is designed for professional (non-institutional) claims. Hospitals and other
        facilities bill institutional claims on the UB-04 or its electronic version, the 837I.
      </p>
      <h3>What happens if a CMS-1500 claim contains incorrect information?</h3>
      <p>
        A claim containing incorrect or incomplete information may be rejected, denied, delayed, or
        require correction and resubmission. The specific outcome depends on the error and payer
        requirements.
      </p>
    </>
  );
}
