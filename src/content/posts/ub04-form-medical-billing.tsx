import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "ub04-form-medical-billing",
  title: "UB-04 Form (CMS-1450): All 81 Form Locators Explained",
  seoTitle: "UB-04 Form (CMS-1450): All 81 Form Locators Explained",
  description:
    "UB-04 form guide: what all 81 form locators mean, type of bill and revenue codes explained, where to get blank UB04 forms, and UB-04 vs CMS-1500.",
  publishedAt: "2026-09-03T12:17:15.000Z",
  modifiedAt: "2026-12-24T07:49:17.796Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Claims submission",
    text: "Charges entered, scrubbed and submitted clean, then tracked to a decision.",
    href: "/services/claims-submission/",
  },
  faqs: [
    {
      q: "What is the UB-04 form used for?",
      a: "Facilities use it to bill for their services: hospitals, skilled nursing facilities, hospices, home health agencies and others. It is also called the CMS-1450. Most of these claims now go electronically, as the 837I.",
    },
    {
      q: "How many form locators are on the UB-04?",
      a: "There are 81. Some are unlabeled or reserved and stay blank, and many are needed only when they apply to the claim.",
    },
    {
      q: "What is the difference between the UB-04 and the CMS-1500?",
      a: "The UB-04 is for facilities, and the CMS-1500 is for physicians and other practitioners. They have different fields and different electronic versions: the 837I for the UB-04, and the 837P for the CMS-1500.",
    },
    {
      q: "Is the type of bill three digits or four?",
      a: "Four on the form, counting a leading zero that Medicare ignores. That is why the same bill type is written both 0131 and 131. The other three digits give the facility, the kind of care and the bill's place in the series.",
    },
    {
      q: "What are revenue codes on the UB-04?",
      a: "They are four-digit codes in FL 42 that say which department or type of service each charge belongs to, such as 0250 for pharmacy or 045X for the emergency room. Outpatient lines often need a HCPCS code beside them in FL 44.",
    },
    {
      q: "Where can I get a blank UB-04 form?",
      a: "From a forms supplier or an office supply store. CMS doesn't supply the form, and says a downloaded copy shouldn't be used for a claim, because the colors a scanner needs may not print correctly.",
    },
    {
      q: "Can UB-04 claims be sent electronically?",
      a: "Yes, as the 837I, and Medicare requires it unless an exception applies, such as the one for facilities with fewer than 25 full-time equivalent employees.",
    },
    {
      q: "Who maintains the UB-04 form?",
      a: "The National Uniform Billing Committee. Its Official UB-04 Data Specifications Manual, sold by subscription, is the official source for the form's codes.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        The <strong>UB-04 form</strong>, officially the <strong>CMS-1450</strong>, is the claim form
        that facilities use to bill for their services: hospitals, skilled nursing facilities
        (SNFs), hospices, home health agencies and others. It has{" "}
        <strong>81 numbered fields, called form locators (FLs)</strong>. Most of these claims are
        now sent electronically as the <strong>837I</strong>, which carries the same information.
      </p>
      <p>
        Physicians and other practitioners bill on a different form, the{" "}
        <Link href="/hcfa-form-cms-1500-guide/">CMS-1500</Link>. If you run a physician practice,
        you&apos;ll meet the UB-04 only if your organization also runs a facility, such as a home
        health agency.
      </p>
      <p>
        This guide lists every form locator, shows how the type of bill and revenue codes work, and
        says where to get blank forms.
      </p>
      <h2>UB-04 Form at a Glance</h2>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Question</p>
              </th>
              <th scope="col">
                <p>Answer</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Official name</p>
              </td>
              <td>
                <p>CMS-1450, also written UB04</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Who uses it</p>
              </td>
              <td>
                <p>Facilities, billing for the facility&apos;s services</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Who maintains it</p>
              </td>
              <td>
                <p>The National Uniform Billing Committee (NUBC)</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Number of fields</p>
              </td>
              <td>
                <p>81 form locators</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Electronic version</p>
              </td>
              <td>
                <p>837I (Institutional)</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Medicare&apos;s instructions</p>
              </td>
              <td>
                <p>
                  <a
                    href="https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c25.pdf"
                    rel="noopener"
                  >
                    Medicare Claims Processing Manual, chapter 25
                  </a>
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>The official code lists</p>
              </td>
              <td>
                <p>
                  NUBC&apos;s{" "}
                  <a href="https://www.nubc.org/subscription-information" rel="noopener">
                    Official UB-04 Data Specifications Manual
                  </a>
                  , by subscription
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Which Facilities Use the UB-04 Form?</h2>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Facility</p>
              </th>
              <th scope="col">
                <p>Uses the UB-04?</p>
              </th>
              <th scope="col">
                <p>Notes</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Acute care hospital</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Inpatient and outpatient facility services</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Skilled nursing facility</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Inpatient stays and Part B services</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Inpatient rehabilitation facility</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Long-term care hospital</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Psychiatric hospital</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>
                  <br />
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Hospice</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Including the election notice</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Home health agency</p>
              </td>
              <td>
                <p>Yes</p>
              </td>
              <td>
                <p>Medicare claims for each 30-day period of care, and the Notice of Admission</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Ambulatory surgery center</p>
              </td>
              <td>
                <p>Sometimes</p>
              </td>
              <td>
                <p>
                  Medicare-certified centers bill Medicare on the CMS-1500; some other payers want
                  the UB-04
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Physician practice</p>
              </td>
              <td>
                <p>No</p>
              </td>
              <td>
                <p>The CMS-1500 is used instead</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>All 81 UB-04 Form Locators</h2>
      <p>
        The names below follow CMS&apos;s manual, chapter 25. The last column is{" "}
        <strong>Medicare&apos;s</strong> rule for that field: required, situational (needed when it
        applies), or not used. Other payers set their own, so check their billing guides. On a
        phone, swipe a table sideways to see that column.
      </p>
      <h3>FL 1 to 17: the provider, the bill and the patient</h3>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>FL</p>
              </th>
              <th scope="col">
                <p>Name</p>
              </th>
              <th scope="col">
                <p>What goes there</p>
              </th>
              <th scope="col">
                <p>Medicare</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>1</p>
              </td>
              <td>
                <p>Billing Provider Name, Address and Telephone Number</p>
              </td>
              <td>
                <p>The facility&apos;s name, city, state and nine-digit ZIP code at least</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>2</p>
              </td>
              <td>
                <p>Billing Provider&apos;s Designated Pay-to Name and Address</p>
              </td>
              <td>
                <p>Where payment goes, if that&apos;s a different address</p>
              </td>
              <td>
                <p>Not required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>3a</p>
              </td>
              <td>
                <p>Patient Control Number</p>
              </td>
              <td>
                <p>Your own account number for the patient</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>3b</p>
              </td>
              <td>
                <p>Medical/Health Record Number</p>
              </td>
              <td>
                <p>The patient&apos;s medical record number</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>4</p>
              </td>
              <td>
                <p>Type of Bill</p>
              </td>
              <td>
                <p>
                  Four characters: the facility, the kind of care and the bill&apos;s place in the
                  series
                </p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>5</p>
              </td>
              <td>
                <p>Federal Tax Number</p>
              </td>
              <td>
                <p>The facility&apos;s tax ID</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>6</p>
              </td>
              <td>
                <p>Statement Covers Period (From-Through)</p>
              </td>
              <td>
                <p>The first and last dates this bill covers</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>7</p>
              </td>
              <td>
                <p>Unlabeled</p>
              </td>
              <td>
                <p>Leave blank</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>8</p>
              </td>
              <td>
                <p>Patient&apos;s Name and Identifier</p>
              </td>
              <td>
                <p>
                  Last name, first name, middle initial, and the patient&apos;s ID if it differs
                  from the insured&apos;s
                </p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>9</p>
              </td>
              <td>
                <p>Patient&apos;s Address</p>
              </td>
              <td>
                <p>The full mailing address</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>10</p>
              </td>
              <td>
                <p>Patient&apos;s Birth Date</p>
              </td>
              <td>
                <p>Eight digits: month, day, full year</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>11</p>
              </td>
              <td>
                <p>Patient&apos;s Sex</p>
              </td>
              <td>
                <p>M or F</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>12</p>
              </td>
              <td>
                <p>Admission/Start of Care Date</p>
              </td>
              <td>
                <p>The inpatient admission date, or the start of home health care</p>
              </td>
              <td>
                <p>Required for inpatient and home health</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>13</p>
              </td>
              <td>
                <p>Admission Hour</p>
              </td>
              <td>
                <p>The hour of admission</p>
              </td>
              <td>
                <p>Not required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>14</p>
              </td>
              <td>
                <p>Priority (Type) of Admission or Visit</p>
              </td>
              <td>
                <p>A code for how urgent the admission or visit was</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>15</p>
              </td>
              <td>
                <p>Point of Origin for Admission or Visit</p>
              </td>
              <td>
                <p>A code for where the patient came from</p>
              </td>
              <td>
                <p>Required, except bill type 014X</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>16</p>
              </td>
              <td>
                <p>Discharge Hour</p>
              </td>
              <td>
                <p>The hour of discharge</p>
              </td>
              <td>
                <p>Not required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>17</p>
              </td>
              <td>
                <p>Patient Discharge Status</p>
              </td>
              <td>
                <p>A code for where the patient stood on the last date in FL 6</p>
              </td>
              <td>
                <p>Required for inpatient, SNF, hospice, home health and hospital outpatient</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>FL 18 to 41: conditions, events and amounts</h3>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>FL</p>
              </th>
              <th scope="col">
                <p>Name</p>
              </th>
              <th scope="col">
                <p>What goes there</p>
              </th>
              <th scope="col">
                <p>Medicare</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>18 to 28</p>
              </td>
              <td>
                <p>Condition Codes</p>
              </td>
              <td>
                <p>Up to 11 two-character codes for circumstances that affect the claim</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>29</p>
              </td>
              <td>
                <p>Accident State</p>
              </td>
              <td>
                <p>The state where an accident happened</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>30</p>
              </td>
              <td>
                <p>Unlabeled</p>
              </td>
              <td>
                <p>Leave blank</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>31 to 34</p>
              </td>
              <td>
                <p>Occurrence Codes and Dates</p>
              </td>
              <td>
                <p>A code and a date for each event that affects payment</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>35 and 36</p>
              </td>
              <td>
                <p>Occurrence Span Code and Dates</p>
              </td>
              <td>
                <p>A code with from and through dates, for an event that lasted</p>
              </td>
              <td>
                <p>Required for inpatient, when one applies</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>37</p>
              </td>
              <td>
                <p>Unlabeled</p>
              </td>
              <td>
                <p>Leave blank</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>38</p>
              </td>
              <td>
                <p>Responsible Party Name and Address</p>
              </td>
              <td>
                <p>Who is responsible for the bill</p>
              </td>
              <td>
                <p>Not required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>39 to 41</p>
              </td>
              <td>
                <p>Value Codes and Amounts</p>
              </td>
              <td>
                <p>A code and an amount or number the payer needs to price the claim</p>
              </td>
              <td>
                <p>Required, when one applies</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>FL 42 to 49: the service lines</h3>
      <p>
        The form has 23 lines. Line 23 carries the page number, the creation date and the totals.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>FL</p>
              </th>
              <th scope="col">
                <p>Name</p>
              </th>
              <th scope="col">
                <p>What goes there</p>
              </th>
              <th scope="col">
                <p>Medicare</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>42</p>
              </td>
              <td>
                <p>Revenue Code</p>
              </td>
              <td>
                <p>Four digits for the department or type of service</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>43</p>
              </td>
              <td>
                <p>Revenue Description</p>
              </td>
              <td>
                <p>A short description of the revenue code</p>
              </td>
              <td>
                <p>Not required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>44</p>
              </td>
              <td>
                <p>HCPCS/Accommodation Rates/HIPPS Rate Codes</p>
              </td>
              <td>
                <p>
                  The HCPCS code for outpatient services, the room rate for inpatient, or the HIPPS
                  code
                </p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>45</p>
              </td>
              <td>
                <p>Service Date</p>
              </td>
              <td>
                <p>The date of each outpatient service line</p>
              </td>
              <td>
                <p>Required for outpatient</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>46</p>
              </td>
              <td>
                <p>Units of Service</p>
              </td>
              <td>
                <p>Days, visits, or the number of times the service was given</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>47</p>
              </td>
              <td>
                <p>Total Charges</p>
              </td>
              <td>
                <p>The charge for the line</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>48</p>
              </td>
              <td>
                <p>Noncovered Charges</p>
              </td>
              <td>
                <p>The part of the charge the payer doesn&apos;t cover</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>49</p>
              </td>
              <td>
                <p>Unlabeled</p>
              </td>
              <td>
                <p>Leave blank</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>FL 50 to 65: the payers and the insured</h3>
      <p>
        Lines A, B and C hold the primary, secondary and tertiary payer. Keep each payer on the same
        letter all the way down.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>FL</p>
              </th>
              <th scope="col">
                <p>Name</p>
              </th>
              <th scope="col">
                <p>What goes there</p>
              </th>
              <th scope="col">
                <p>Medicare</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>50</p>
              </td>
              <td>
                <p>Payer Identification</p>
              </td>
              <td>
                <p>Each payer&apos;s name, primary first</p>
              </td>
              <td>
                <p>Required on line A</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>51</p>
              </td>
              <td>
                <p>Health Plan Identification Number</p>
              </td>
              <td>
                <p>The number that identifies each plan</p>
              </td>
              <td>
                <p>Required on line A</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>52</p>
              </td>
              <td>
                <p>Release of Information</p>
              </td>
              <td>
                <p>Y when a signed release is on file, or I</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>53</p>
              </td>
              <td>
                <p>Assignment of Benefits</p>
              </td>
              <td>
                <p>Whether the patient assigned payment to the provider</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>54</p>
              </td>
              <td>
                <p>Prior Payments</p>
              </td>
              <td>
                <p>What a payer has already paid toward this bill</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>55</p>
              </td>
              <td>
                <p>Estimated Amount Due</p>
              </td>
              <td>
                <p>What you expect to be due</p>
              </td>
              <td>
                <p>Not required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>56</p>
              </td>
              <td>
                <p>National Provider Identifier, Billing Provider</p>
              </td>
              <td>
                <p>The facility&apos;s own NPI</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>57</p>
              </td>
              <td>
                <p>Other Provider ID</p>
              </td>
              <td>
                <p>Any other ID a payer gave the facility</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>58</p>
              </td>
              <td>
                <p>Insured&apos;s Name</p>
              </td>
              <td>
                <p>The person who holds the coverage</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>59</p>
              </td>
              <td>
                <p>Patient&apos;s Relationship to Insured</p>
              </td>
              <td>
                <p>A code for how the patient is related to that person</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>60</p>
              </td>
              <td>
                <p>Insured&apos;s Unique ID</p>
              </td>
              <td>
                <p>The member ID from the card</p>
              </td>
              <td>
                <p>Required on line A</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>61</p>
              </td>
              <td>
                <p>Insurance Group Name</p>
              </td>
              <td>
                <p>The group or plan name</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>62</p>
              </td>
              <td>
                <p>Insurance Group Number</p>
              </td>
              <td>
                <p>The group number</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>63</p>
              </td>
              <td>
                <p>Treatment Authorization Code</p>
              </td>
              <td>
                <p>The authorization or referral number</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>64</p>
              </td>
              <td>
                <p>Document Control Number</p>
              </td>
              <td>
                <p>The payer&apos;s number for the original claim, when you replace or void one</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>65</p>
              </td>
              <td>
                <p>Employer Name</p>
              </td>
              <td>
                <p>The insured person&apos;s employer</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>FL 66 to 81: diagnoses, procedures and providers</h3>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>FL</p>
              </th>
              <th scope="col">
                <p>Name</p>
              </th>
              <th scope="col">
                <p>What goes there</p>
              </th>
              <th scope="col">
                <p>Medicare</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>66</p>
              </td>
              <td>
                <p>Diagnosis and Procedure Code Qualifier</p>
              </td>
              <td>
                <p>0 for ICD-10</p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>67</p>
              </td>
              <td>
                <p>Principal Diagnosis Code</p>
              </td>
              <td>
                <p>
                  The ICD-10-CM code for the condition chiefly responsible, with its
                  present-on-admission indicator for inpatient stays
                </p>
              </td>
              <td>
                <p>Required</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>67A to 67Q</p>
              </td>
              <td>
                <p>Other Diagnosis Codes</p>
              </td>
              <td>
                <p>Up to 17 more conditions</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>68</p>
              </td>
              <td>
                <p>Reserved</p>
              </td>
              <td>
                <p>Leave blank</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>69</p>
              </td>
              <td>
                <p>Admitting Diagnosis</p>
              </td>
              <td>
                <p>The condition named at admission</p>
              </td>
              <td>
                <p>Required for inpatient</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>70a to 70c</p>
              </td>
              <td>
                <p>Patient&apos;s Reason for Visit</p>
              </td>
              <td>
                <p>Why the patient came, for unscheduled outpatient visits</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>71</p>
              </td>
              <td>
                <p>Prospective Payment System Code</p>
              </td>
              <td>
                <p>The payment group, for payers that ask for it</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>72a to 72c</p>
              </td>
              <td>
                <p>External Cause of Injury Codes</p>
              </td>
              <td>
                <p>How an injury happened</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>73</p>
              </td>
              <td>
                <p>Reserved</p>
              </td>
              <td>
                <p>Leave blank</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>74</p>
              </td>
              <td>
                <p>Principal Procedure Code and Date</p>
              </td>
              <td>
                <p>The main inpatient procedure</p>
              </td>
              <td>
                <p>Situational, inpatient only</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>74a to 74e</p>
              </td>
              <td>
                <p>Other Procedure Codes and Dates</p>
              </td>
              <td>
                <p>Up to five more inpatient procedures</p>
              </td>
              <td>
                <p>Situational, inpatient only</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>75</p>
              </td>
              <td>
                <p>Reserved</p>
              </td>
              <td>
                <p>Leave blank</p>
              </td>
              <td>
                <p>Not used</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>76</p>
              </td>
              <td>
                <p>Attending Provider Name and Identifiers</p>
              </td>
              <td>
                <p>
                  The individual with overall responsibility for the patient&apos;s care, with that
                  person&apos;s NPI
                </p>
              </td>
              <td>
                <p>Situational: needed on nearly every claim</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>77</p>
              </td>
              <td>
                <p>Operating Provider Name and Identifiers</p>
              </td>
              <td>
                <p>The individual who performed the surgery</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>78 and 79</p>
              </td>
              <td>
                <p>Other Provider Name and Identifiers</p>
              </td>
              <td>
                <p>A referring, rendering or second operating provider, with a qualifier</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>80</p>
              </td>
              <td>
                <p>Remarks</p>
              </td>
              <td>
                <p>Anything the payer needs that has no field of its own</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>81</p>
              </td>
              <td>
                <p>Code-Code Field</p>
              </td>
              <td>
                <p>Extra codes that didn&apos;t fit elsewhere, or codes from an outside list</p>
              </td>
              <td>
                <p>Situational</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Type of Bill (FL 4): What Each Digit Means</h2>
      <p>
        The type of bill is four characters. The first is a <strong>leading zero</strong>, which
        Medicare ignores, so billers often quote only the last three: 0131 and 131 are the same bill
        type.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Position</p>
              </th>
              <th scope="col">
                <p>What it says</p>
              </th>
              <th scope="col">
                <p>Examples</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>1st</p>
              </td>
              <td>
                <p>A leading zero</p>
              </td>
              <td>
                <p>0</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>2nd</p>
              </td>
              <td>
                <p>The type of facility</p>
              </td>
              <td>
                <p>
                  1 hospital · 2 skilled nursing · 3 home health · 7 clinic or renal dialysis
                  facility · 8 special facility, such as a hospice or critical access hospital
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>3rd</p>
              </td>
              <td>
                <p>The kind of care</p>
              </td>
              <td>
                <p>
                  For a hospital: 1 inpatient (Part A) · 2 inpatient (Part B) · 3 outpatient · 4
                  other (Part B) · 8 swing bed
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>4th</p>
              </td>
              <td>
                <p>The bill&apos;s place in the series, called the frequency code</p>
              </td>
              <td>
                <p>
                  1 admit through discharge · 2 first interim · 3 continuing interim · 4 last
                  interim · 7 replacement · 8 void
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The third digit means something different for clinics and special facilities: 081X and 082X
        are hospices, and 085X is a critical access hospital.
      </p>
      <h3>Common bill types</h3>
      <p>An X stands for the frequency code.</p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Type of bill</p>
              </th>
              <th scope="col">
                <p>Used for</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>011X</p>
              </td>
              <td>
                <p>Hospital inpatient, Part A</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>012X</p>
              </td>
              <td>
                <p>Hospital inpatient, Part B</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>013X</p>
              </td>
              <td>
                <p>Hospital outpatient</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>014X</p>
              </td>
              <td>
                <p>
                  Hospital, other Part B, such as lab tests for patients the hospital didn&apos;t
                  see
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>018X</p>
              </td>
              <td>
                <p>Hospital swing bed</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>021X</p>
              </td>
              <td>
                <p>Skilled nursing facility inpatient</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>022X</p>
              </td>
              <td>
                <p>Skilled nursing facility inpatient, Part B</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>023X</p>
              </td>
              <td>
                <p>Skilled nursing facility outpatient</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>032X</p>
              </td>
              <td>
                <p>Home health services under a plan of care</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>034X</p>
              </td>
              <td>
                <p>Other home health services, Part B</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>072X</p>
              </td>
              <td>
                <p>Renal dialysis facility</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>081X and 082X</p>
              </td>
              <td>
                <p>Hospice, not hospital-based and hospital-based</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>085X</p>
              </td>
              <td>
                <p>Critical access hospital</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        So <strong>0111</strong> is a hospital inpatient stay billed from admission through
        discharge, <strong>0131</strong> is a complete hospital outpatient bill, and{" "}
        <strong>0137</strong> replaces an outpatient bill you&apos;ve already sent. For a
        replacement or a void, put the payer&apos;s number for the original claim in FL 64.
      </p>
      <p>
        These lists follow{" "}
        <a
          href="https://www.cms.gov/Regulations-and-Guidance/Guidance/Transmittals/downloads/R1254CP.pdf"
          rel="noopener"
        >
          code tables CMS published
        </a>{" "}
        in its claims manual in 2007, before it began sending readers to NUBC for codes. The bill
        types above are still named in CMS&apos;s current manuals. NUBC&apos;s manual is the only
        official source for the current codes.
      </p>
      <h3>Home health bill types</h3>
      <p>
        Home health agencies have a short list of their own for Medicare, from{" "}
        <a
          href="https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c10.pdf"
          rel="noopener"
        >
          chapter 10 of the claims manual
        </a>
        :
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Type of bill</p>
              </th>
              <th scope="col">
                <p>Used for</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>032A</p>
              </td>
              <td>
                <p>The Notice of Admission</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>032D</p>
              </td>
              <td>
                <p>Canceling a Notice of Admission</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>0329</p>
              </td>
              <td>
                <p>The claim for a period of care</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>0327</p>
              </td>
              <td>
                <p>Adjusting a claim already sent</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>0328</p>
              </td>
              <td>
                <p>Canceling a claim</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Revenue Codes (FL 42)</h2>
      <p>
        A revenue code is <strong>four digits</strong> that say which department or type of service
        a charge belongs to. The first three digits are the category, and the last one narrows it
        down. Where a code needs a HCPCS code beside it in FL 44, the two have to make sense
        together, or the line can be returned or denied.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Revenue code</p>
              </th>
              <th scope="col">
                <p>What it covers</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>0001</p>
              </td>
              <td>
                <p>The total of all charges on the claim</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>0023</p>
              </td>
              <td>
                <p>The home health payment group, with its HIPPS code in FL 44</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>0120</p>
              </td>
              <td>
                <p>Semi-private room</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>0250</p>
              </td>
              <td>
                <p>Pharmacy</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>0270</p>
              </td>
              <td>
                <p>Medical supplies</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>030X</p>
              </td>
              <td>
                <p>Laboratory</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>0360</p>
              </td>
              <td>
                <p>Operating room</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>042X</p>
              </td>
              <td>
                <p>Physical therapy</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>043X</p>
              </td>
              <td>
                <p>Occupational therapy</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>044X</p>
              </td>
              <td>
                <p>Speech-language pathology</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>045X</p>
              </td>
              <td>
                <p>Emergency room</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>055X</p>
              </td>
              <td>
                <p>Skilled nursing, home health</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>056X</p>
              </td>
              <td>
                <p>Medical social services, home health</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>057X</p>
              </td>
              <td>
                <p>Home health aide</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>0636</p>
              </td>
              <td>
                <p>Drugs that need a HCPCS code</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        For Medicare, list revenue codes in ascending order, and enter 0001 last, with the grand
        total beside it in FL 47.
      </p>
      <h2>Condition, Occurrence and Value Codes</h2>
      <p>
        These three sets of codes tell the payer what the diagnosis and the charges can&apos;t. All
        of them are two characters.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Code set</p>
              </th>
              <th scope="col">
                <p>Where</p>
              </th>
              <th scope="col">
                <p>What it answers</p>
              </th>
              <th scope="col">
                <p>Example</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Condition codes</p>
              </td>
              <td>
                <p>FL 18 to 28</p>
              </td>
              <td>
                <p>Is there something unusual about this claim?</p>
              </td>
              <td>
                <p>
                  20: the patient asked for the claim to be billed even though you expect Medicare
                  won&apos;t cover it
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Occurrence codes</p>
              </td>
              <td>
                <p>FL 31 to 34</p>
              </td>
              <td>
                <p>What happened, and on what date?</p>
              </td>
              <td>
                <p>A3: the date the patient&apos;s benefits ran out</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Occurrence span codes</p>
              </td>
              <td>
                <p>FL 35 and 36</p>
              </td>
              <td>
                <p>What lasted from one date to another?</p>
              </td>
              <td>
                <p>A stay or a gap in care the payer needs to know about</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Value codes</p>
              </td>
              <td>
                <p>FL 39 to 41</p>
              </td>
              <td>
                <p>What amount or number does the payer need?</p>
              </td>
              <td>
                <p>61: the federal code (CBSA) for the area where home health care was given</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        One missing code can hold up a whole claim. Medicare returns a home health claim that lacks
        occurrence code 50, for example, the date the patient&apos;s OASIS assessment was completed,
        unless OASIS reporting has been waived.
      </p>
      <h2>Patient Discharge Status (FL 17)</h2>
      <p>
        The code describes the patient on the last date the bill covers, and it can change what an
        inpatient stay is paid, so it has to match the record.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Code</p>
              </th>
              <th scope="col">
                <p>Meaning</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>01</p>
              </td>
              <td>
                <p>Discharged home</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>02</p>
              </td>
              <td>
                <p>Transferred to a short-term general hospital for inpatient care</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>03</p>
              </td>
              <td>
                <p>Transferred to a skilled nursing facility for covered skilled care</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>06</p>
              </td>
              <td>
                <p>Discharged home under the care of a home health agency</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>07</p>
              </td>
              <td>
                <p>Left against medical advice</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>20</p>
              </td>
              <td>
                <p>Died</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>30</p>
              </td>
              <td>
                <p>Still a patient</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>50</p>
              </td>
              <td>
                <p>Discharged to hospice care at home</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>62</p>
              </td>
              <td>
                <p>Transferred to an inpatient rehabilitation facility</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Where to Get UB-04 Forms</h2>
      <p>
        <strong>CMS doesn&apos;t supply the form.</strong> NUBC designs it and awards the contract
        to print it, and{" "}
        <a
          href="https://www.cms.gov/medicare/billing/electronicbillingeditrans/1450"
          rel="noopener"
        >
          CMS says
        </a>{" "}
        blank copies may also be available from office supply stores.
      </p>
      <p>
        <strong>Don&apos;t print one from a download and send it in.</strong> The form&apos;s colors
        let the payer&apos;s scanner read it, and a copy may not reproduce them. A downloaded copy
        is fine for training, or for seeing where a field sits.
      </p>
      <p>
        <strong>Check whether you may send paper at all.</strong> Medicare requires electronic
        claims unless an exception applies. One is for small providers: a facility with{" "}
        <a
          href="https://www.cms.gov/medicare/coding-billing/electronic-billing/administrative-simplification-compliance-act-self-assessment"
          rel="noopener"
        >
          fewer than 25 full-time equivalent employees
        </a>{" "}
        that bills a Medicare Administrative Contractor (MAC). Many state Medicaid agencies also
        take the paper form, with their own instructions.
      </p>
      <h2>Common UB-04 Errors, and How to Prevent Them</h2>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Error</p>
              </th>
              <th scope="col">
                <p>What happens</p>
              </th>
              <th scope="col">
                <p>How to prevent it</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Wrong type of bill (FL 4)</p>
              </td>
              <td>
                <p>The claim is processed the wrong way, or rejected</p>
              </td>
              <td>
                <p>Check the facility, care and frequency digits against the stay</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Revenue code and HCPCS code don&apos;t fit (FL 42 and 44)</p>
              </td>
              <td>
                <p>The line is returned or denied</p>
              </td>
              <td>
                <p>Keep the charge master&apos;s pairings current</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Invalid or incomplete diagnosis (FL 67)</p>
              </td>
              <td>
                <p>The claim is returned, or an inpatient stay is grouped and paid wrongly</p>
              </td>
              <td>
                <p>Code to the highest level of detail, from the current ICD-10-CM set</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Discharge status doesn&apos;t match the record (FL 17)</p>
              </td>
              <td>
                <p>The wrong payment, and money to give back later</p>
              </td>
              <td>
                <p>Compare it with the discharge note before billing</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Missing condition, occurrence or value code</p>
              </td>
              <td>
                <p>The claim is held or returned</p>
              </td>
              <td>
                <p>Keep a list of the codes each kind of claim needs</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>The facility&apos;s NPI in FL 76</p>
              </td>
              <td>
                <p>The claim is rejected</p>
              </td>
              <td>
                <p>FL 76 takes an individual&apos;s NPI; the facility&apos;s goes in FL 56</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Service dates outside the statement period (FL 6 and 45)</p>
              </td>
              <td>
                <p>The claim is returned</p>
              </td>
              <td>
                <p>Check every line date against FL 6</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Two habits catch most of these. Run every claim through your payer&apos;s edits before it
        goes out, and look for errors that repeat: the same mistake on several claims usually has
        one cause upstream, at registration, in coding or in the charge master.
      </p>
      <h2>UB-04 vs. CMS-1500</h2>
      <p>
        Which form you use depends on who is billing, a facility or a practitioner, not on the
        payer. One visit can produce both: the hospital bills its outpatient department on a UB-04,
        and the physician bills their own work on a CMS-1500.
      </p>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>
                  <br />
                </p>
              </th>
              <th scope="col">
                <p>UB-04 (CMS-1450)</p>
              </th>
              <th scope="col">
                <p>CMS-1500 (HCFA)</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>Who bills on it</p>
              </td>
              <td>
                <p>Facilities</p>
              </td>
              <td>
                <p>Physicians and other practitioners</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Maintained by</p>
              </td>
              <td>
                <p>National Uniform Billing Committee (NUBC)</p>
              </td>
              <td>
                <p>National Uniform Claim Committee (NUCC)</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Fields</p>
              </td>
              <td>
                <p>81 form locators</p>
              </td>
              <td>
                <p>33 items</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Electronic version</p>
              </td>
              <td>
                <p>837I</p>
              </td>
              <td>
                <p>837P</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Says where care happened with</p>
              </td>
              <td>
                <p>Type of bill</p>
              </td>
              <td>
                <p>Place of service code</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Groups charges by</p>
              </td>
              <td>
                <p>Revenue code, often with a HCPCS code</p>
              </td>
              <td>
                <p>CPT or HCPCS code</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Sending the UB-04 Electronically: the 837I</h2>
      <p>
        The <strong>837I</strong> is the standard electronic format for institutional claims. It
        carries the same information as the paper form, sent through a clearinghouse or straight to
        the payer.
      </p>
      <p>
        What matters for getting paid is what comes back. The <strong>999</strong> acknowledgment
        says whether the file could be read, and the <strong>277CA</strong> says whether each claim
        was accepted or rejected. A rejected claim never reaches the payer&apos;s decision, so
        someone has to read those files, fix each rejection and send it again before the filing
        deadline.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD is a medical billing company with a dedicated billing team that works with
        medical practices and home health agencies. If you run an agency, our{" "}
        <Link href="/specialties/home-health-billing/">home health billing</Link> page sets out what
        we handle, from the Notice of Admission to denials. Practices that bill on the CMS-1500 can
        start with <Link href="/services/claims-submission/">claims submission</Link> and its tool,
        &quot;A claim&apos;s journey, stop by stop&quot;, or book a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is the UB-04 form used for?</h3>
      <p>
        Facilities use it to bill for their services: hospitals, skilled nursing facilities,
        hospices, home health agencies and others. It is also called the CMS-1450. Most of these
        claims now go electronically, as the 837I.
      </p>
      <h3>How many form locators are on the UB-04?</h3>
      <p>
        There are 81. Some are unlabeled or reserved and stay blank, and many are needed only when
        they apply to the claim.
      </p>
      <h3>What is the difference between the UB-04 and the CMS-1500?</h3>
      <p>
        The UB-04 is for facilities, and the CMS-1500 is for physicians and other practitioners.
        They have different fields and different electronic versions: the 837I for the UB-04, and
        the 837P for the CMS-1500.
      </p>
      <h3>Is the type of bill three digits or four?</h3>
      <p>
        Four on the form, counting a leading zero that Medicare ignores. That is why the same bill
        type is written both 0131 and 131. The other three digits give the facility, the kind of
        care and the bill&apos;s place in the series.
      </p>
      <h3>What are revenue codes on the UB-04?</h3>
      <p>
        They are four-digit codes in FL 42 that say which department or type of service each charge
        belongs to, such as 0250 for pharmacy or 045X for the emergency room. Outpatient lines often
        need a HCPCS code beside them in FL 44.
      </p>
      <h3>Where can I get a blank UB-04 form?</h3>
      <p>
        From a forms supplier or an office supply store. CMS doesn&apos;t supply the form, and says
        a downloaded copy shouldn&apos;t be used for a claim, because the colors a scanner needs may
        not print correctly.
      </p>
      <h3>Can UB-04 claims be sent electronically?</h3>
      <p>
        Yes, as the 837I, and Medicare requires it unless an exception applies, such as the one for
        facilities with fewer than 25 full-time equivalent employees.
      </p>
      <h3>Who maintains the UB-04 form?</h3>
      <p>
        The National Uniform Billing Committee. Its Official UB-04 Data Specifications Manual, sold
        by subscription, is the official source for the form&apos;s codes.
      </p>
    </>
  );
}
