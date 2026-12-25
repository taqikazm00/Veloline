export const CONCERNS = [
  {
    id: "denials",
    label: "Too many denials",
    reports: [
      "Denials by reason code and payer, last 6 months",
      "Claims submitted and paid by month",
    ],
  },
  {
    id: "slow",
    label: "Slow payments",
    reports: [
      "A/R aging summary by payer (0–30, 31–60, 61–90, 91–120, 120+ days)",
      "Average days to payment by payer",
    ],
  },
  {
    id: "coding",
    label: "Coding worries",
    reports: [
      "Code and modifier frequency report, last 6 months",
      "Denials for coding reasons (CARC 4, 11, 16, 97)",
    ],
  },
  {
    id: "underpaid",
    label: "Paid less than expected",
    reports: [
      "Your fee schedule, or each payer’s contracted rates",
      "Payments by payer and code, last 6 months",
    ],
  },
  {
    id: "credentialing",
    label: "Credentialing gaps",
    reports: [
      "Each provider’s enrollment status by payer",
      "Denials for provider or enrollment reasons",
    ],
  },
];
export const CONTACT_REASONS = [
  {
    id: "practice",
    label: "Billing help for my practice",
  },
  {
    id: "client",
    label: "I’m a Veloline MD client",
  },
  {
    id: "patient",
    label: "I have a question about a bill",
  },
  {
    id: "other",
    label: "Something else",
  },
];
export const TEAM_ROLES = [
  {
    id: "front",
    role: "Eligibility team",
    does: "Checks coverage and benefits before the visit, so a claim never fails on who the patient’s insurer is.",
    service: "eligibility-verification",
  },
  {
    id: "coders",
    role: "Medical coders",
    does: "Turn the documentation into CPT, ICD-10 and HCPCS codes that match it and the payer’s rules.",
    service: "medical-coding",
  },
  {
    id: "billers",
    role: "Billing specialists",
    does: "Enter charges, scrub them and send clean claims, then track each one to a decision.",
    service: "claims-submission",
  },
  {
    id: "denials",
    role: "Denial and A/R team",
    does: "Work every denial to its cause and every unpaid claim by age and value, until it is paid or closed.",
    service: "denial-management",
  },
  {
    id: "posting",
    role: "Payment posters",
    does: "Post every ERA and EOB against what was billed, and flag what was paid short.",
    service: "payment-posting",
  },
  {
    id: "credentialing",
    role: "Credentialing specialists",
    does: "Enroll your providers with the payers you need, and keep each enrollment current.",
    service: "credentialing-and-enrollment",
  },
  {
    id: "compliance",
    role: "Compliance and audit",
    does: "Review coding and billing against payer and CMS rules, before a payer does.",
    service: "auditing-and-compliance",
  },
];
