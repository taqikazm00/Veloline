import { CONCERNS } from "@/lib/practice";
import { SERVICES, SPECIALTIES } from "@/lib/site";

export type Choice = { value: string; label: string };

export const MESSAGE_MAX = 500;

export const SPECIALTY_CHOICES: Choice[] = [
  ...SPECIALTIES.map((item) => ({ value: item.slug, label: item.name })),
  { value: "other", label: "Other" },
];

export const SERVICE_CHOICES: Choice[] = [
  { value: "full-cycle", label: "All of it: full revenue cycle" },
  ...SERVICES.map((item) => ({ value: item.slug, label: item.name })),
  { value: "not-sure", label: "Not sure yet" },
];

export const WORRY_CHOICES: Choice[] = CONCERNS.map((item) => ({
  value: item.id,
  label: item.label,
}));

export const CLAIM_VOLUMES: Choice[] = [
  { value: "under-500", label: "Under 500" },
  { value: "500-1500", label: "500–1,500" },
  { value: "1500-5000", label: "1,500–5,000" },
  { value: "over-5000", label: "Over 5,000" },
];

export const HEARD_FROM: Choice[] = [
  { value: "google", label: "Google search" },
  { value: "social", label: "Social media" },
  { value: "referral", label: "A referral from someone we know" },
  { value: "other", label: "Somewhere else" },
];

export const consultationCopy = {
  privacy:
    "Please don’t include patient information. We only need practice-level details to start your audit.",
  firstName: "First name",
  lastName: "Last name",
  email: "Work email",
  phone: "Phone",
  practice: "Practice name",
  specialty: "Specialty",
  service: "What do you need help with?",
  claims: "Claims you send a month",
  worries: "What worries you most?",
  worriesHint: "Choose any that apply.",
  heard: "How did you find us?",
  message: "Anything else we should know?",
  optional: "optional",
  choose: "Choose one",
  submit: "Request my free consultation",
  sending: "Sending…",
  sent: (name: string) =>
    `Thanks, ${name}. We have your request, and we’ll be in touch to arrange your consultation. Next, we’ll tell you which summary reports to pull.`,
  usedFor: "We use these details only to reply to you about your consultation and audit.",
  needsJavaScript: "This form needs JavaScript to send. You can call or email us instead.",
  charactersLeft: (count: number) => `${count} characters left`,
  errors: {
    firstName: "Please enter your first name.",
    lastName: "Please enter your last name.",
    nameLong: "Please shorten this to 60 characters.",
    email: "Please enter a valid email address.",
    phone: "Please enter a phone number with at least 10 digits.",
    practice: "Please enter your practice’s name.",
    practiceLong: "Please shorten this to 120 characters.",
    specialty: "Please choose your specialty.",
    service: "Please choose what you need help with.",
    choice: "Please choose one of the options.",
    messageLong: "Please keep this under 500 characters.",
    phi: "Please take out the patient details (names, dates of birth, ID numbers). We only need practice-level details.",
    summary: "Please check the highlighted fields.",
  },
  fallback: (phone: string, email: string) =>
    `Something went wrong. Please call ${phone} or email ${email}.`,
  tooMany: (phone: string, email: string) =>
    `We’ve had several requests from your connection in the last hour. Please call ${phone} or email ${email}.`,
};
