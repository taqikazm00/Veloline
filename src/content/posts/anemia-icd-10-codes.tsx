import Link from "next/link";
import type { PostDetail } from "@/lib/posts";

export const post: PostDetail = {
  slug: "anemia-icd-10-codes",
  title: "Anemia ICD-10 Codes",
  seoTitle: "Anemia ICD-10 Codes | Veloline MD",
  description:
    "Anemia ICD-10 codes run from D50 to D64. The common codes, how to choose and sequence them from the provider's notes, and the mistakes that cause denials.",
  publishedAt: "2026-03-02T15:40:03.000Z",
  modifiedAt: "2026-10-15T19:58:32.435Z",
  ogTitle: "Anemia ICD-10 Codes",
  showUpdated: true,
  related: {
    label: "The service",
    title: "Medical coding",
    text: "CPT, ICD-10 and HCPCS codes matched to the documentation and the payer’s rules.",
    href: "/services/medical-coding/",
  },
  faqs: [
    {
      q: "What is the ICD-10 code for anemia?",
      a: "The ICD-10 code for anemia depends on the type. Common codes include D50.9 for iron deficiency anemia and D64.9 for unspecified anemia.",
    },
    {
      q: "What is the most commonly used anemia ICD-10 code?",
      a: "D50.9 (iron deficiency anemia, unspecified) and D64.9 (anemia, unspecified) are among the most commonly used codes.",
    },
    {
      q: "What is the ICD-10 code range for anemia?",
      a: "The main ICD-10 code range for anemia is D50 to D64.",
    },
    {
      q: "Can I use D64.9 for anemia?",
      a: "Yes, but only when the cause is not documented. Specific codes should be used whenever possible.",
    },
    {
      q: "How do you code anemia due to chronic disease?",
      a: "Use codes like D63.1 for chronic kidney disease or D63.0 for neoplastic disease, with the underlying condition coded first.",
    },
    {
      q: "What is the ICD-10 code for anemia due to chemotherapy?",
      a: "D64.81, Anemia due to antineoplastic chemotherapy, with the cancer and the adverse-effect code T45.1X5- also reported.",
    },
    {
      q: "Is anemia coded based on lab results?",
      a: "No. Coding must be based on provider documentation, not lab values alone.",
    },
    {
      q: "What happens if anemia is coded incorrectly?",
      a: "Incorrect coding can lead to claim denials, delayed payments, and compliance risks.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <p>
        There is no single ICD-10 code for anemia. Anemia codes run from D50 to D64 in ICD-10-CM,
        and the right one depends on the type and cause the provider documents: D50.9 for iron
        deficiency anemia, D63.1 for anemia in chronic kidney disease (after the kidney disease
        code), and D64.9 only when the cause isn&apos;t documented. Code from the provider&apos;s
        diagnosis, never from a low hemoglobin result on its own.
      </p>
      <h2>Anemia ICD-10 Codes at a Glance</h2>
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
                <p>D50.0</p>
              </td>
              <td>
                <p>Iron deficiency anemia secondary to blood loss (chronic)</p>
              </td>
              <td>
                <p>Chronic blood loss as the cause</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>D50.9</p>
              </td>
              <td>
                <p>Iron deficiency anemia, unspecified</p>
              </td>
              <td>
                <p>Iron deficiency, cause not stated</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>D53.1</p>
              </td>
              <td>
                <p>Other megaloblastic anemias, not elsewhere classified</p>
              </td>
              <td>
                <p>Megaloblastic, not from B12 or folate deficiency</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>D53.9</p>
              </td>
              <td>
                <p>Nutritional anemia, unspecified</p>
              </td>
              <td>
                <p>Type not stated</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>D61.9</p>
              </td>
              <td>
                <p>Aplastic anemia, unspecified</p>
              </td>
              <td>
                <p>Type not stated</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>D63.0</p>
              </td>
              <td>
                <p>Anemia in neoplastic disease</p>
              </td>
              <td>
                <p>Anemia caused by the cancer (cancer first)</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>D63.1</p>
              </td>
              <td>
                <p>Anemia in chronic kidney disease</p>
              </td>
              <td>
                <p>Anemia in CKD (CKD stage first)</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>D64.89</p>
              </td>
              <td>
                <p>Other specified anemias</p>
              </td>
              <td>
                <p>A specified type with no code of its own</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>D64.9</p>
              </td>
              <td>
                <p>Anemia, unspecified</p>
              </td>
              <td>
                <p>No type or cause documented</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>What Is Anemia in Medical Coding?</h2>
      <p>
        Anemia is a condition where the body lacks enough healthy red blood cells or hemoglobin to
        carry oxygen effectively. It can result from iron deficiency, chronic disease, vitamin
        deficiencies, or genetic conditions.
      </p>
      <p>
        In ICD-10-CM, anemia is classified based on its cause, type, and clinical documentation, not
        just lab values.
      </p>
      <h2>What Is the ICD-10 Code for Anemia?</h2>
      <p>There is no single code. Anemia codes fall under a range:</p>
      <h3>ICD-10 Code Range for Anemia:</h3>
      <ul className="list-bullet">
        <li value={1}>D50 to D64 covers different types of anemia</li>
      </ul>
      <p>
        Each category represents a specific type or cause of anemia. Choosing the correct code
        depends on clinical documentation and underlying conditions.
      </p>
      <h2>Common Anemia ICD-10 Codes</h2>
      <h3>1. Iron Deficiency Anemia</h3>
      <ul className="list-bullet">
        <li value={1}>D50.9 – Iron deficiency anemia, unspecified</li>
        <li value={2}>D50.0 – Iron deficiency anemia secondary to blood loss (chronic)</li>
      </ul>
      <p>
        D50.0 is for chronic blood loss. Anemia from acute blood loss has its own code: D62, Acute
        posthemorrhagic anemia.
      </p>
      <h3>2. Anemia, Unspecified</h3>
      <ul className="list-bullet">
        <li value={1}>D64.9 – Anemia, unspecified</li>
      </ul>
      <p>
        Used when the provider does not specify the cause. Avoid it when the note gives more detail.
      </p>
      <h3>3. Anemia in Chronic Diseases</h3>
      <ul className="list-bullet">
        <li value={1}>D63.1 – Anemia in chronic kidney disease</li>
        <li value={2}>D63.0 – Anemia in neoplastic disease</li>
      </ul>
      <p>
        These codes must be linked to the underlying condition for accurate billing: code the
        underlying disease first (for example, the chronic kidney disease stage, N18.-), then the
        anemia code.
      </p>
      <p>
        For a patient with cancer, the guidelines separate two cases (
        <a
          href="https://www.cms.gov/files/document/fy-2027-icd-10-cm-coding-guidelines.pdf"
          rel="noopener"
        >
          ICD-10-CM Official Guidelines, FY 2027, section I.C.2.c
        </a>
        ):
      </p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>Anemia caused by the cancer:</strong> code the cancer first, then D63.0.
        </li>
        <li value={2}>
          <strong>Anemia caused by chemotherapy:</strong> D64.81, Anemia due to antineoplastic
          chemotherapy. When the visit is only to treat that anemia, D64.81 goes first, followed by
          the cancer and the adverse-effect code T45.1X5- (Adverse effect of antineoplastic and
          immunosuppressive drugs, which takes a seventh character).
        </li>
      </ul>
      <h3>4. Nutritional Anemias</h3>
      <ul className="list-bullet">
        <li value={1}>D53.9 – Nutritional anemia, unspecified</li>
        <li value={2}>D53.1 – Other megaloblastic anemias, not elsewhere classified</li>
      </ul>
      <p>
        These occur due to nutritional deficiencies. Anemias due to vitamin B12 or folate deficiency
        have their own categories (D51.- and D52.-), so check those before using D53.
      </p>
      <h3>5. Hemolytic Anemias</h3>
      <ul className="list-bullet">
        <li value={1}>Code range D55 to D59</li>
      </ul>
      <p>These are caused by premature destruction of red blood cells.</p>
      <h3>6. Other Specific Anemias</h3>
      <ul className="list-bullet">
        <li value={1}>
          D64.89 – Other specified anemias (D64.8 on its own is a subcategory and not billable)
        </li>
        <li value={2}>D61.9 – Aplastic anemia, unspecified</li>
      </ul>
      <h2>What Anemia Codes Mean for Your Claims</h2>
      <p>
        The anemia code often decides whether the tests around it are paid. Medicare&apos;s national
        coverage determination for serum iron studies (
        <a
          href="https://www.cms.gov/medicare-coverage-database/view/ncd.aspx?ncdid=90"
          rel="noopener"
        >
          NCD 190.18
        </a>
        ), for example, pays for iron tests only with a diagnosis on its covered list. An order sent
        with no diagnosis, or one that isn&apos;t on the list, can be denied. Our{" "}
        <Link href="/specialties/laboratory-billing/">laboratory billing</Link> page covers coverage
        by diagnosis and the Advance Beneficiary Notice.
      </p>
      <h2>How to Choose the Right ICD-10 Code for Anemia</h2>
      <ol className="list-number">
        <li value={1}>
          <strong>Identify the cause</strong> the provider documents: iron deficiency, chronic
          disease, vitamin deficiency, a genetic condition, blood loss or chemotherapy.
        </li>
        <li value={2}>
          <strong>Check provider documentation.</strong> Coding must match what the provider
          documents; never assume from lab values alone.
        </li>
        <li value={3}>
          <strong>Use the highest level of specificity</strong> the note supports, and an
          unspecified code only when it doesn&apos;t.
        </li>
        <li value={4}>
          <strong>Link to underlying conditions</strong> and sequence them as the guidelines say:
          CKD before D63.1, the cancer before D63.0.
        </li>
      </ol>
      <h2>Documentation Tips for Anemia Coding</h2>
      <p>The note should state:</p>
      <ul className="list-bullet">
        <li value={1}>
          The type of anemia (iron deficiency, megaloblastic, aplastic, hemolytic and so on)
        </li>
        <li value={2}>
          The cause, in the provider&apos;s words (&quot;due to&quot;, &quot;secondary to&quot;,
          &quot;in&quot;)
        </li>
        <li value={3}>Whether blood loss is acute or chronic, when blood loss is the cause</li>
        <li value={4}>Any related chronic condition, such as the CKD stage</li>
        <li value={5}>
          Whether anemia in a cancer patient is from the cancer or from chemotherapy
        </li>
      </ul>
      <p>
        &quot;Anemia&quot; on its own, or a hemoglobin value without a diagnosis, leaves the coder
        with D64.9 or a question for the provider.
      </p>
      <h2>Common Mistakes in Anemia ICD-10 Coding</h2>
      <h3>Using Unspecified Codes Too Often</h3>
      <p>Codes like D64.9 should only be used when no further details are available.</p>
      <h3>Ignoring the Underlying Cause</h3>
      <p>Failing to link anemia to its cause can result in incorrect coding.</p>
      <h3>Coding Based on Lab Results Alone</h3>
      <p>ICD-10 coding must rely on provider documentation, not just lab findings.</p>
      <h3>Missing Code Combinations</h3>
      <p>
        Some conditions require multiple codes for complete documentation, such as the CKD stage
        with D63.1.
      </p>
      <h3>Mixing Up Cancer Anemia and Chemotherapy Anemia</h3>
      <p>
        D63.0 is for anemia caused by the cancer; D64.81 is for anemia caused by chemotherapy. Each
        has its own sequencing rule (above).
      </p>
      <h3>Coding Acute Blood Loss as Chronic</h3>
      <p>D50.0 is chronic blood loss. Acute blood loss anemia is D62.</p>
      <h2>Anemia ICD-10 Code Structure Explained</h2>
      <ul className="list-bullet">
        <li value={1}>
          First character is always a letter (D for diseases of the blood, a letter this chapter
          shares with neoplasms D00–D49)
        </li>
        <li value={2}>Followed by numbers that define the category</li>
        <li value={3}>Additional digits provide specificity</li>
      </ul>
      <p>For example:</p>
      <ul className="list-bullet">
        <li value={1}>
          <strong>D50</strong> indicates iron deficiency anemia (a category, not billable on its
          own)
        </li>
        <li value={2}>
          <strong>D50.9</strong> specifies it as unspecified
        </li>
      </ul>
      <p>
        ICD-10-CM changes every October 1, so check the anemia codes you use most against each
        year&apos;s update.
      </p>
      <h2>Where Veloline MD fits</h2>
      <p>
        Veloline MD&apos;s <Link href="/services/medical-coding/">medical coding service</Link>{" "}
        codes diagnoses from the provider&apos;s notes and asks the provider when a note
        doesn&apos;t support a specific code; its tool, &quot;One claim line, taken apart&quot;,
        shows how a diagnosis supports a service on the claim. For a look at your own claims, book a{" "}
        <Link href="/free-billing-audit/">free consultation</Link>.
      </p>
      <h2>Frequently Asked Questions About Anemia ICD-10 Codes</h2>
      <h3>What is the ICD-10 code for anemia?</h3>
      <p>
        The ICD-10 code for anemia depends on the type. Common codes include D50.9 for iron
        deficiency anemia and D64.9 for unspecified anemia.
      </p>
      <h3>What is the most commonly used anemia ICD-10 code?</h3>
      <p>
        D50.9 (iron deficiency anemia, unspecified) and D64.9 (anemia, unspecified) are among the
        most commonly used codes.
      </p>
      <h3>What is the ICD-10 code range for anemia?</h3>
      <p>The main ICD-10 code range for anemia is D50 to D64.</p>
      <h3>Can I use D64.9 for anemia?</h3>
      <p>
        Yes, but only when the cause is not documented. Specific codes should be used whenever
        possible.
      </p>
      <h3>How do you code anemia due to chronic disease?</h3>
      <p>
        Use codes like D63.1 for chronic kidney disease or D63.0 for neoplastic disease, with the
        underlying condition coded first.
      </p>
      <h3>What is the ICD-10 code for anemia due to chemotherapy?</h3>
      <p>
        D64.81, Anemia due to antineoplastic chemotherapy, with the cancer and the adverse-effect
        code T45.1X5- also reported.
      </p>
      <h3>Is anemia coded based on lab results?</h3>
      <p>No. Coding must be based on provider documentation, not lab values alone.</p>
      <h3>What happens if anemia is coded incorrectly?</h3>
      <p>Incorrect coding can lead to claim denials, delayed payments, and compliance risks.</p>
    </>
  );
}
