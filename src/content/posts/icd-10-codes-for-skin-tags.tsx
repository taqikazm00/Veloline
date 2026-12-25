import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "icd-10-codes-for-skin-tags",
  title: "ICD-10 Codes for Skin Tags: L91.8, K64.4 and Removal Coding",
  seoTitle: "ICD-10 Codes for Skin Tags: L91.8, K64.4 and Removal Coding",
  description:
    "ICD-10 for skin tags: L91.8 wherever the tag is, inflamed or not, and K64.4 for anal tags. The removal codes and what payers need to cover removal.",
  publishedAt: "2026-03-09T15:47:20.000Z",
  modifiedAt: "2026-10-15T19:58:31.706Z",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Medical coding",
    text: "CPT, ICD-10 and HCPCS codes matched to the documentation and the payer’s rules.",
    href: "/services/medical-coding/",
  },
  faqs: [
    {
      q: "What is the ICD-10 code for skin tags?",
      a: "The primary ICD-10 code for skin tags is L91.8, which is a billable code used for hypertrophic skin disorders.",
    },
    {
      q: "Is L91.8 a billable code?",
      a: "Yes, L91.8 is a valid billable ICD-10 code used for reimbursement purposes.",
    },
    {
      q: "What is the ICD-10 code for removal of skin tags?",
      a: "ICD-10-CM has no code for the removal itself (ICD-10-PCS procedure codes apply only to hospital inpatient claims). For office and outpatient removals, use CPT codes like 11200 and pair them with a diagnosis code such as L91.8.",
    },
    {
      q: "Are skin tags always covered by insurance?",
      a: "No, removal is only covered if it is medically necessary. Cosmetic removal is usually not reimbursed.",
    },
    {
      q: "What ICD-10 code is used for inflamed skin tags?",
      a: "Inflamed or infected skin tags are still coded L91.8: the ICD-10-CM index lists “Tag (hypertrophied skin) (infected)” under that code.",
    },
    {
      q: "Can D23.9 be used for skin tags?",
      a: "No. D23.9 (Other benign neoplasm of skin, unspecified) is for a lesion documented as a benign neoplasm of the skin, at an unspecified site. Skin tags are coded L91.8 wherever they are on the body, except anal or perianal tags (K64.4) and congenital or preauricular tags (Q82.8, Q17.0).",
    },
    {
      q: "What happens if the wrong ICD-10 code is used?",
      a: "Incorrect coding can lead to claim denials, delayed payments, or compliance issues.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        Skin tags are coded <strong>L91.8</strong>, Other hypertrophic disorders of the skin,
        wherever they are on the body and whether or not they&apos;re irritated, inflamed or
        infected. The exceptions are anal or perianal tags (K64.4) and congenital or preauricular
        tags (Q82.8, Q17.0). Removal is billed with CPT 11200, plus 11201 for each additional 10
        tags, and payers pay for it only when the record shows it was medically necessary rather
        than cosmetic.
      </p>
      <h2>Skin Tag Codes at a Glance</h2>
      <div className="post-table" role="region" aria-label="Table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <p>Code</p>
              </th>
              <th scope="col">
                <p>Descriptor</p>
              </th>
              <th scope="col">
                <p>Use it for</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>L91.8</p>
              </td>
              <td>
                <p>Other hypertrophic disorders of the skin</p>
              </td>
              <td>
                <p>
                  Skin tags anywhere on the body, including irritated, inflamed or infected tags
                </p>
              </td>
            </tr>
            <tr>
              <td>
                <p>K64.4</p>
              </td>
              <td>
                <p>Residual hemorrhoidal skin tags</p>
              </td>
              <td>
                <p>Anal or perianal skin tags</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Q82.8</p>
              </td>
              <td>
                <p>Other specified congenital malformations of skin</p>
              </td>
              <td>
                <p>Congenital skin tags</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>Q17.0</p>
              </td>
              <td>
                <p>Accessory auricle</p>
              </td>
              <td>
                <p>Preauricular tags</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CPT 11200</p>
              </td>
              <td>
                <p>
                  Removal of skin tags, multiple fibrocutaneous tags, any area; up to and including
                  15 lesions
                </p>
              </td>
              <td>
                <p>The removal</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>CPT 11201</p>
              </td>
              <td>
                <p>Each additional 10 lesions, or part thereof</p>
              </td>
              <td>
                <p>Add-on to 11200</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>What Are Skin Tags?</h2>
      <p>
        Skin tags, medically known as acrochordons, are small, soft, benign skin growths that
        typically appear in areas where skin rubs together such as the neck, underarms, eyelids, and
        groin. They are generally harmless but may become irritated, inflamed, or bleed due to
        friction.
      </p>
      <p>
        From a coding perspective, skin tags are classified under skin and subcutaneous tissue
        disorders, and the correct ICD-10 code depends mainly on their location, while symptoms
        decide whether removal is medically necessary.
      </p>
      <h2>Skin Tags ICD-10 Code Overview</h2>
      <h3>Primary ICD-10 Code for Skin Tags</h3>
      <ul className="list-bullet">
        <li value={1}>L91.8 – Other hypertrophic disorders of the skin</li>
      </ul>
      <p>
        This is the code for skin tags. It is billable, meaning it can be reported on a claim as it
        stands.
      </p>
      <p>
        The ICD-10-CM index sends “Tag (hypertrophied skin) (infected)” to L91.8, so this code
        covers:
      </p>
      <ul className="list-bullet">
        <li value={1}>Skin tags (hypertrophied skin)</li>
        <li value={2}>Irritated, inflamed or infected skin tags</li>
        <li value={3}>Tags causing discomfort or bleeding</li>
      </ul>
      <p>
        Note that the category L91 on its own is not billable; report it at the full four characters
        (L91.8).
      </p>
      <h2>Billable ICD-10 Codes for Skin Tags</h2>
      <h3>1. L91.8 – Other Hypertrophic Disorders of the Skin</h3>
      <ul className="list-bullet">
        <li value={1}>Used for typical skin tags</li>
        <li value={2}>Applies when tags are irritated, painful, or symptomatic</li>
        <li value={3}>Most frequently used code</li>
      </ul>
      <h3>2. K64.4 – Residual Hemorrhoidal Skin Tags</h3>
      <ul className="list-bullet">
        <li value={1}>Used for anal or perianal skin tags</li>
        <li value={2}>Often associated with hemorrhoids</li>
      </ul>
      <p>
        A skin tag on the face, eyelid or another part of the body is still coded L91.8: the index
        gives no separate code by site, apart from anal tags (K64.4) and congenital or preauricular
        tags (Q82.8, Q17.0).
      </p>
      <p>
        A billable code is not the same as a paid claim: the removal is paid only when the
        documentation shows medical necessity (below).
      </p>
      <h2>Non-Billable or Incorrect Codes for Skin Tags</h2>
      <p>
        &quot;Non-billable&quot; has a narrow meaning in ICD-10-CM: a category header that needs
        more characters before it can go on a claim. For skin tags, those are <strong>L91</strong>,{" "}
        <strong>K64</strong>, <strong>Q82</strong> and <strong>Q17</strong> on their own. Report the
        full code (L91.8, K64.4, Q82.8, Q17.0).
      </p>
      <h3>Commonly Misused Codes</h3>
      <p>The other mistake is a valid code for a different condition:</p>
      <ul className="list-bullet">
        <li value={1}>L91.0 – Hypertrophic scar</li>
        <li value={2}>L72.0 – Epidermal cyst</li>
        <li value={3}>
          L98.8 – Other specified disorders of the skin and subcutaneous tissue (an inflamed or
          infected tag is still L91.8)
        </li>
        <li value={4}>
          D23.9 – Other benign neoplasm of skin, unspecified (for a lesion the provider documents as
          a benign neoplasm)
        </li>
      </ul>
      <p>
        These are valid codes for their own conditions, but they are not appropriate for skin tags
        and can get the claim denied, or misstate the patient&apos;s record, if used for one.
      </p>
      <h2>ICD-10 Code for Removal of Skin Tags</h2>
      <p>
        A common search term is “icd 10 code for removal of skin tags”, but ICD-10-CM codes describe
        the diagnosis, and CPT codes describe the procedure (
        <Link href="/what-is-a-cpt-billing-code/">what is a CPT code</Link> explains the
        difference).
      </p>
      <p>For skin tag removal, the CPT codes are:</p>
      <ul className="list-bullet">
        <li value={1}>
          11200 – Removal of skin tags, multiple fibrocutaneous tags, any area; up to and including
          15 lesions
        </li>
        <li value={2}>
          11201 – Each additional 10 lesions, or part thereof (an add-on code, reported with 11200)
        </li>
      </ul>
      <p>
        These must be paired with the correct ICD-10 diagnosis code such as L91.8 to justify medical
        necessity. Destruction code 17110 is for benign lesions <em>other than</em> skin tags, so it
        isn&apos;t used for them (
        <a
          href="https://www.wpsgha.com/guides-resources/view/destruction-of-skin-growth"
          rel="noopener"
        >
          WPS, a Medicare contractor
        </a>
        ).
      </p>
      <h2>Medical Necessity vs Cosmetic Removal</h2>
      <h3>Medically Necessary (Billable)</h3>
      <p>
        Medicare contractors set out what makes a removal medically necessary in their local
        coverage determinations (LCDs) for removal of benign skin lesions. CGS&apos;s{" "}
        <a
          href="https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?lcdid=34200"
          rel="noopener"
        >
          LCD L34200
        </a>
        , for example, lists conditions such as:
      </p>
      <ul className="list-bullet">
        <li value={1}>Bleeding</li>
        <li value={2}>Intense itching</li>
        <li value={3}>Pain</li>
        <li value={4}>A change in appearance, such as reddening or a pigment change</li>
        <li value={5}>Recent enlargement</li>
        <li value={6}>Physical evidence of inflammation or infection</li>
        <li value={7}>A lesion that obstructs an orifice or restricts eye function</li>
      </ul>
      <p>
        The condition has to be clearly documented in the record. Check your own Medicare
        contractor&apos;s LCD and each commercial payer&apos;s policy, as the lists differ.
      </p>
      <h3>Cosmetic (Non-Billable)</h3>
      <ul className="list-bullet">
        <li value={1}>Removal for appearance only</li>
        <li value={2}>No symptoms or complications</li>
      </ul>
      <p>
        Insurance companies typically do not cover cosmetic skin tag removal. The same LCD puts the
        onus on the provider to tell a Medicare patient in advance that a cosmetic removal
        won&apos;t be covered and that they&apos;ll pay for it, and advises getting the
        patient&apos;s signature accepting that.
      </p>
      <h2>Documentation Requirements for Accurate Coding</h2>
      <h3>Key Documentation Elements</h3>
      <ul className="list-bullet">
        <li value={1}>Number of skin tags removed (it decides 11200 vs 11200 plus 11201)</li>
        <li value={2}>Location on the body</li>
        <li value={3}>
          The symptom or finding that makes removal necessary, in the payer&apos;s terms (bleeding,
          pain, inflammation and so on)
        </li>
        <li value={4}>Method of removal</li>
        <li value={5}>
          For a cosmetic removal, the patient&apos;s signed acknowledgment that they&apos;ll pay
        </li>
      </ul>
      <h2>Common Coding Mistakes to Avoid</h2>
      <h3>1. Billing Cosmetic Removals to Insurance</h3>
      <p>
        L91.8 is still the right diagnosis for a cosmetic case, but billing the removal to insurance
        can lead to immediate claim denial if no medical necessity is documented.
      </p>
      <h3>2. Misclassifying Skin Conditions</h3>
      <p>Confusing cysts, scars, or other lesions with skin tags results in incorrect coding.</p>
      <h3>3. Missing Supporting Documentation</h3>
      <p>Lack of symptom documentation can make a billable code non-reimbursable.</p>
      <h3>4. Not Linking CPT and ICD-10 Codes Properly</h3>
      <p>Procedure codes must align with diagnosis codes to justify treatment.</p>
      <h3>5. Using a Destruction Code</h3>
      <p>
        17110 excludes skin tags in its own descriptor. Skin tag removal is 11200 and 11201,
        whatever the method.
      </p>
      <h2>How to Choose the Correct ICD-10 Code</h2>
      <ol className="list-number">
        <li value={1}>
          <strong>Identify the condition:</strong> confirm the lesion is a skin tag, not a cyst,
          scar or other lesion.
        </li>
        <li value={2}>
          <strong>Check symptoms:</strong> is the tag symptomatic, or is the removal cosmetic?
        </li>
        <li value={3}>
          <strong>Review location:</strong> anal or perianal tags take K64.4; congenital or
          preauricular tags take Q82.8 or Q17.0; everything else is L91.8.
        </li>
        <li value={4}>
          <strong>Ensure documentation:</strong> the number, location, symptoms and method are in
          the record.
        </li>
        <li value={5}>
          <strong>Select the most specific code:</strong> the full code (L91.8, not L91) that
          matches the documented condition.
        </li>
      </ol>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD&apos;s <Link href="/services/medical-coding/">medical coding service</Link>{" "}
        codes each visit from the provider&apos;s notes and checks it against the payer&apos;s rules
        before the claim goes out; its tool, &quot;One claim line, taken apart&quot;, shows how a
        procedure and its diagnosis sit on one line. For a wider look at your coding, see{" "}
        <Link href="/what-is-medical-coding/">what is medical coding</Link>, or book a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions</h2>
      <h3>What is the ICD-10 code for skin tags?</h3>
      <p>
        The primary ICD-10 code for skin tags is L91.8, which is a billable code used for
        hypertrophic skin disorders.
      </p>
      <h3>Is L91.8 a billable code?</h3>
      <p>Yes, L91.8 is a valid billable ICD-10 code used for reimbursement purposes.</p>
      <h3>What is the ICD-10 code for removal of skin tags?</h3>
      <p>
        ICD-10-CM has no code for the removal itself (ICD-10-PCS procedure codes apply only to
        hospital inpatient claims). For office and outpatient removals, use CPT codes like 11200 and
        pair them with a diagnosis code such as L91.8.
      </p>
      <h3>Are skin tags always covered by insurance?</h3>
      <p>
        No, removal is only covered if it is medically necessary. Cosmetic removal is usually not
        reimbursed.
      </p>
      <h3>What ICD-10 code is used for inflamed skin tags?</h3>
      <p>
        Inflamed or infected skin tags are still coded L91.8: the ICD-10-CM index lists “Tag
        (hypertrophied skin) (infected)” under that code.
      </p>
      <h3>Can D23.9 be used for skin tags?</h3>
      <p>
        No. D23.9 (Other benign neoplasm of skin, unspecified) is for a lesion documented as a
        benign neoplasm of the skin, at an unspecified site. Skin tags are coded L91.8 wherever they
        are on the body, except anal or perianal tags (K64.4) and congenital or preauricular tags
        (Q82.8, Q17.0).
      </p>
      <h3>What happens if the wrong ICD-10 code is used?</h3>
      <p>Incorrect coding can lead to claim denials, delayed payments, or compliance issues.</p>
    </>
  );
}
