export const SERVICES = [
  {
    slug: "eligibility-verification",
    name: "Eligibility verification",
    summary:
      "Coverage and benefits checked before the visit, so claims do not fail on eligibility.",
    icon: "eligibility",
    stage: "Eligibility",
  },
  {
    slug: "medical-coding",
    name: "Medical coding",
    summary: "CPT, ICD-10 and HCPCS codes matched to the documentation and the payer’s rules.",
    icon: "coding",
    stage: "Coding",
  },
  {
    slug: "claims-submission",
    name: "Claims submission",
    summary: "Charges entered, scrubbed and submitted clean, then tracked to a decision.",
    icon: "claims",
    stage: "Claims",
  },
  {
    slug: "denial-management",
    name: "Denial management",
    summary: "Every denial traced to its cause, corrected or appealed, and stopped from repeating.",
    icon: "denials",
    stage: "Denials",
  },
  {
    slug: "ar-follow-up",
    name: "A/R follow-up",
    summary: "Unpaid claims worked by age and value until they are paid or closed.",
    icon: "ar",
    stage: "A/R",
  },
  {
    slug: "payment-posting",
    name: "Payment posting",
    summary: "ERAs and EOBs posted accurately, with underpayments flagged.",
    icon: "payments",
    stage: "Payments",
  },
  {
    slug: "credentialing-and-enrollment",
    name: "Credentialing & enrollment",
    summary: "Providers credentialed and enrolled with the payers you need, and kept current.",
    icon: "credentialing",
  },
  {
    slug: "auditing-and-compliance",
    name: "Auditing & compliance",
    summary: "Regular reviews of coding and billing against payer and CMS rules.",
    icon: "audit",
  },
  {
    slug: "reporting-and-analytics",
    name: "Reporting & analytics",
    summary: "Clear monthly reporting on collections, denials and A/R.",
    icon: "reporting",
  },
];
export const AUDIT_PATH = "/free-billing-audit/";
export const CTA_LABEL = "Free consultation";
export const CHECKLIST_PATH = "/home-care-documentation-checklist/";
export const servicePath = (e: string) => `/services/${e}/`;
export const SPECIALTIES = [
  {
    slug: "laboratory-billing",
    name: "Laboratory",
  },
  {
    slug: "emergency-medicine-billing",
    name: "Emergency medicine",
  },
  {
    slug: "internal-medicine-billing",
    name: "Internal medicine",
  },
  {
    slug: "family-medicine-billing",
    name: "Family medicine",
  },
  {
    slug: "physical-therapy-billing",
    name: "Physical therapy",
  },
  {
    slug: "behavioral-health-billing",
    name: "Behavioral health",
  },
  {
    slug: "home-health-billing",
    name: "Home health",
  },
  {
    slug: "acupuncture-billing",
    name: "Acupuncture",
  },
  {
    slug: "chiropractic-billing",
    name: "Chiropractic",
  },
  {
    slug: "dental-billing",
    name: "Dental",
  },
  {
    slug: "dme-billing",
    name: "DME",
  },
  {
    slug: "speech-therapy-billing",
    name: "Speech therapy (SLP)",
  },
  {
    slug: "surgery-billing",
    name: "Surgery",
  },
  {
    slug: "wound-care-billing",
    name: "Wound care",
  },
];
export const specialtyPath = (e: string) => `/specialties/${e}/`;
