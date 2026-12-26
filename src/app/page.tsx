import Link from "next/link";
import Image from "next/image";
import {
  ArrowsCounterClockwiseIcon,
  CodeIcon,
  HourglassHighIcon,
  IdentificationCardIcon,
  PaperPlaneTiltIcon,
  ReceiptIcon,
} from "@phosphor-icons/react/dist/ssr";
import { PostCover } from "@/components/blog/PostCover";
import { HeroVideo } from "@/components/home/HeroVideo";
import { type SpecialtyItem, SpecialtyPicker } from "@/components/home/SpecialtyPicker";
import { type SymptomRoute, SymptomRouter } from "@/components/home/SymptomRouter";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { JsonLd } from "@/components/ui/JsonLd";
import { getPost } from "@/lib/posts";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Medical Billing Company for US Practices | Veloline MD",
  description:
    "Veloline MD is a medical billing company with a dedicated billing team handling eligibility, coding, claims, denials and A/R follow-up for medical practices.",
  path: "/",
  ogUrl: false,
});

const routes: SymptomRoute[] = [
  {
    says: "Claims keep coming back denied",
    href: "/services/denial-management/",
    name: "Denial management",
    inSentence: "denial management",
    summary: "Every denial traced to its cause, corrected or appealed, and stopped from repeating.",
    stage: "Stage 4 of 6 · Denials",
    starts: ["Coding errors", "Patient and coverage details", "Bundling and unbundling"],
    tool: "The denial decoder",
  },
  {
    says: "Unpaid claims are getting old",
    href: "/services/ar-follow-up/",
    name: "A/R follow-up",
    inSentence: "A/R follow-up",
    summary: "Unpaid claims worked by age and value until they are paid or closed.",
    stage: "Stage 5 of 6 · A/R",
    starts: ["No claim on file", "Claims waiting on information", "Denials nobody worked"],
    tool: "Your A/R, by age",
  },
  {
    says: "Patients are surprised by their bills",
    href: "/services/eligibility-verification/",
    name: "Eligibility verification",
    inSentence: "eligibility verification",
    summary:
      "Coverage and benefits checked before the visit, so claims do not fail on eligibility.",
    stage: "Stage 1 of 6 · Eligibility",
    starts: [
      "Coverage that changed",
      "Details that don’t match",
      "Services the plan doesn’t pay for",
    ],
    tool: "What a check before the visit covers",
  },
  {
    says: "We’re not sure our coding holds up",
    href: "/services/medical-coding/",
    name: "Medical coding",
    inSentence: "medical coding",
    summary: "CPT, ICD-10 and HCPCS codes matched to the documentation and the payer’s rules.",
    stage: "Stage 2 of 6 · Coding",
    starts: [
      "Codes the notes don’t support",
      "Missing or wrong modifiers",
      "Diagnoses that don’t justify the service",
    ],
    tool: "One claim line, taken apart",
  },
  {
    says: "Visits slip through without being billed",
    href: "/services/claims-submission/",
    name: "Claims submission",
    inSentence: "claims submission",
    summary: "Charges entered, scrubbed and submitted clean, then tracked to a decision.",
    stage: "Stage 3 of 6 · Claims",
    starts: [
      "Charges that never become claims",
      "Errors the payer’s edits catch",
      "The wrong form or the wrong payer",
    ],
    tool: "A claim’s journey, stop by stop",
  },
  {
    says: "Payments don’t match what we expected",
    href: "/services/payment-posting/",
    name: "Payment posting",
    inSentence: "payment posting",
    summary: "ERAs and EOBs posted accurately, with underpayments flagged.",
    stage: "Stage 6 of 6 · Payments",
    starts: [
      "Payments on the wrong claim",
      "Underpayments nobody notices",
      "Denials hidden in a remittance",
    ],
    tool: "A remittance, explained",
  },
  {
    says: "A new provider can’t bill yet",
    href: "/services/credentialing-and-enrollment/",
    name: "Credentialing & enrollment",
    inSentence: "credentialing & enrollment",
    summary: "Providers credentialed and enrolled with the payers you need, and kept current.",
    stage: undefined,
    starts: [
      "Claims for a provider who isn’t enrolled",
      "Applications that stall",
      "A CAQH profile that lapses",
    ],
    tool: "A credentialing checklist and your CAQH date",
  },
  {
    says: "We’re worried about an audit",
    href: "/services/auditing-and-compliance/",
    name: "Auditing & compliance",
    inSentence: "auditing & compliance",
    summary: "Regular reviews of coding and billing against payer and CMS rules.",
    stage: undefined,
    starts: [
      "Coding that drifts from the notes",
      "Modifiers used out of habit",
      "Rules that change",
    ],
    tool: "An audit-readiness self-check",
  },
  {
    says: "Our reports don’t say why",
    href: "/services/reporting-and-analytics/",
    name: "Reporting & analytics",
    inSentence: "reporting & analytics",
    summary: "Clear monthly reporting on collections, denials and A/R.",
    stage: undefined,
    starts: ["Numbers without reasons", "Denials that repeat", "A/R that ages quietly"],
    tool: "The four numbers to watch",
  },
];

const items: SpecialtyItem[] = [
  {
    slug: "acupuncture-billing",
    name: "Acupuncture",
    inSentence: "acupuncture",
    figure: {
      shape: "timeline",
      title: "Medicare’s acupuncture year",
      caption: "Chronic low back pain only, billed by an eligible practitioner.",
      marks: [
        { at: 0, when: "Visits 1–12", what: "within 90 days" },
        { at: 0.55, when: "8 more", what: "if the patient is improving" },
        { at: 1, when: "20", what: "the most in a year" },
      ],
    },
    tool: "Count a session’s acupuncture codes",
  },
  {
    slug: "behavioral-health-billing",
    name: "Behavioral health",
    inSentence: "behavioral health",
    figure: {
      shape: "ladder",
      title: "The minutes decide the code",
      caption: "Psychotherapy time, as the note documents it.",
      rungs: [
        { range: "Under 16 min", code: "—", label: "not billed as psychotherapy" },
        { range: "16–37 min", code: "90832" },
        { range: "38–52 min", code: "90834" },
        { range: "53+ min", code: "90837" },
      ],
    },
    tool: "Find the psychotherapy code",
  },
  {
    slug: "chiropractic-billing",
    name: "Chiropractic",
    inSentence: "chiropractic",
    figure: {
      shape: "ladder",
      title: "The regions decide the code",
      caption: "Medicare pays for active treatment of a subluxation, marked AT.",
      rungs: [
        { range: "1–2 regions", code: "98940" },
        { range: "3–4 regions", code: "98941" },
        { range: "5 regions", code: "98942" },
        { range: "Outside the spine", code: "98943" },
      ],
    },
    tool: "Find the manipulation code",
  },
  {
    slug: "dental-billing",
    name: "Dental",
    inSentence: "dental",
    figure: {
      shape: "cards",
      title: "Two claims, one patient",
      caption: "Most procedures go to the dental plan; some may go to the medical one.",
      cards: [
        {
          title: "Dental claim",
          codes: ["D0120", "D1110", "D4341"],
          note: "CDT codes, updated each January",
        },
        {
          title: "Medical claim",
          codes: ["CPT", "ICD-10"],
          note: "Oral surgery, accidents, sleep apnea appliances",
        },
      ],
    },
    tool: "Dental claim or medical claim?",
  },
  {
    slug: "dme-billing",
    name: "DME",
    inSentence: "DME",
    figure: {
      shape: "timeline",
      title: "A capped rental, month by month",
      caption: "RR marks a rental; the patient owns the item after 13 continuous months.",
      marks: [
        { at: 0, when: "Month 1", what: "KH" },
        { at: 0.16, when: "Months 2–3", what: "KI" },
        { at: 0.55, when: "Months 4–13", what: "KJ" },
        { at: 1, when: "After 13", what: "owned" },
      ],
    },
    tool: "Follow a capped rental",
  },
  {
    slug: "emergency-medicine-billing",
    name: "Emergency medicine",
    inSentence: "emergency medicine",
    figure: {
      shape: "ladder",
      title: "One level per transport",
      caption: "Set by the care the patient needed and was given, not the vehicle sent.",
      rungs: [
        { range: "BLS", code: "A0429", label: "A0428 non-emergency" },
        { range: "ALS level 1", code: "A0427", label: "A0426 non-emergency" },
        { range: "ALS level 2", code: "A0433" },
        { range: "Specialty care", code: "A0434" },
      ],
    },
    tool: "Build a transport’s claim line",
  },
  {
    slug: "family-medicine-billing",
    name: "Family medicine",
    inSentence: "family medicine",
    figure: {
      shape: "cards",
      title: "One preventive visit, three code sets",
      caption: "Each payer on the schedule has its own preventive rules.",
      cards: [
        {
          title: "Commercial and Medicaid",
          codes: ["99381–99397"],
          note: "By age, new or established",
        },
        {
          title: "Medicare",
          codes: ["G0402", "G0438", "G0439"],
          note: "Welcome visit, then wellness visits",
        },
        {
          title: "Vaccines",
          codes: ["90460", "90471"],
          note: "A product code and an administration code",
        },
      ],
    },
    tool: "Find the preventive visit code",
  },
  {
    slug: "home-health-billing",
    name: "Home health",
    inSentence: "home health",
    figure: {
      shape: "timeline",
      title: "The dates around a start of care",
      caption: "Each 30-day period is paid by its PDGM group.",
      marks: [
        { at: 0, when: "90 days before", what: "face-to-face window opens" },
        { at: 0.62, when: "Start of care", what: "day 0" },
        { at: 0.75, when: "Day 5", what: "notice of admission" },
        { at: 1, when: "Day 30", what: "face-to-face window closes" },
      ],
    },
    tool: "Work out the dates around a start of care",
  },
  {
    slug: "internal-medicine-billing",
    name: "Internal medicine",
    inSentence: "internal medicine",
    figure: {
      shape: "timeline",
      title: "Transitional care, from the discharge",
      caption: "Contact, a visit, and 30 days of care after a patient leaves a facility.",
      marks: [
        { at: 0, when: "Discharge", what: "day 0" },
        { at: 0.14, when: "2 business days", what: "contact the patient" },
        { at: 0.32, when: "7 days", what: "visit, for 99496" },
        { at: 0.55, when: "14 days", what: "visit, for 99495" },
        { at: 1, when: "30 days", what: "the period ends" },
      ],
    },
    tool: "Work out transitional care deadlines",
  },
  {
    slug: "laboratory-billing",
    name: "Laboratory",
    inSentence: "laboratory",
    figure: {
      shape: "cards",
      title: "What a lab claim carries",
      caption: "For a Medicare patient, each of these is checked before it goes.",
      cards: [
        { title: "The order", codes: ["NPI"], note: "The ordering provider, enrolled in Medicare" },
        {
          title: "The lab",
          codes: ["CLIA"],
          note: "A certificate that covers the test; QW if waived",
        },
        {
          title: "The diagnosis",
          codes: ["ICD-10", "GA"],
          note: "On the covered list, or an ABN signed",
        },
      ],
    },
    tool: "Check what a lab claim needs",
  },
  {
    slug: "physical-therapy-billing",
    name: "Physical therapy",
    inSentence: "physical therapy",
    figure: {
      shape: "ladder",
      title: "Minutes become units",
      caption: "Medicare adds up the timed minutes and bills in 15-minute steps.",
      rungs: [
        { range: "8–22 min", code: "1 unit" },
        { range: "23–37 min", code: "2 units" },
        { range: "38–52 min", code: "3 units" },
        { range: "53–67 min", code: "4 units" },
      ],
    },
    tool: "Count a session’s units",
  },
  {
    slug: "speech-therapy-billing",
    name: "Speech therapy (SLP)",
    inSentence: "speech therapy (SLP)",
    figure: {
      shape: "timeline",
      title: "The main treatment code changes",
      caption: "Each payer decides when it adopts the new codes.",
      marks: [
        { at: 0, when: "Through Dec 31, 2026", what: "92507, once per session" },
        { at: 0.5, when: "Jan 1, 2027", what: "the switch" },
        { at: 1, when: "From 2027", what: "92654–92663, timed" },
      ],
    },
    tool: "Find the treatment code, before and after 2027",
  },
  {
    slug: "surgery-billing",
    name: "Surgery",
    inSentence: "surgery",
    figure: {
      shape: "timeline",
      title: "The global period bundles care",
      caption: "Inside it, a visit or procedure is paid only with the right modifier.",
      marks: [
        { at: 0, when: "Day before", what: "decision visit, 57" },
        { at: 0.08, when: "Surgery", what: "day 0" },
        { at: 0.2, when: "10 days", what: "minor procedures" },
        { at: 1, when: "90 days", what: "major operations" },
      ],
    },
    tool: "Check a visit inside the global period",
  },
  {
    slug: "wound-care-billing",
    name: "Wound care",
    inSentence: "wound care",
    figure: {
      shape: "ladder",
      title: "The deepest tissue sets the code",
      caption: "Each code covers the first 20 sq cm; add-ons for each further 20.",
      rungs: [
        { range: "Wound surface", code: "97597" },
        { range: "Subcutaneous", code: "11042" },
        { range: "Muscle or fascia", code: "11043" },
        { range: "Bone", code: "11044" },
      ],
    },
    tool: "Find the debridement codes",
  },
];

export default function HomePage() {
  return (
    <>
      <div className="band-hero">
        <section className="mx-auto grid max-w-[72rem] items-center gap-12 px-5 pb-16 pt-10 md:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-8 lg:pb-20 lg:pt-16">
          <div>
            <h1 className="text-display">Medical billing that gets you paid.</h1>
            <p className="text-lead measure mt-6 text-muted">
              A US medical billing company with a dedicated billing team, handling eligibility,
              coding, claims, denials and A/R for your practice.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/free-billing-audit/">Free consultation</ButtonLink>
              <ButtonLink href="/services/" variant="secondary">
                How it works
              </ButtonLink>
            </div>
          </div>
          <HeroVideo />
        </section>
      </div>
      <section aria-labelledby="home-slipping" className="band-teal">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="label-section">Start where it hurts</p>
            <h2 id="home-slipping" className="text-h2 mt-3">
              What’s slipping in your billing?
            </h2>
            <p className="text-lead measure mt-4 text-muted">
              Pick what sounds like your practice. See which part of the revenue cycle it comes
              from, and where to look.
            </p>
          </div>
          <div className="mt-12">
            <SymptomRouter routes={routes} />
          </div>
          <p className="mt-10 text-[0.9375rem] text-muted">
            What are denials costing you?{" "}
            <Link
              href="/denial-cost-calculator/"
              className="font-semibold text-ink underline underline-offset-2 hover:text-link-hover"
            >
              Work it out in the denial cost calculator
            </Link>
            .
          </p>
        </div>
      </section>
      <section aria-labelledby="home-specialties">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="label-section">Your specialty</p>
            <h2 id="home-specialties" className="text-h2 mt-3">
              Medical billing built around your specialty
            </h2>
            <p className="text-lead measure mt-4 text-muted">
              Pick your specialty: each page shows what makes its billing hard, with a tool to try
              it on.
            </p>
          </div>
          <div className="mt-12">
            <SpecialtyPicker items={items} start="behavioral-health-billing" />
          </div>
        </div>
      </section>
      <section aria-labelledby="home-stages" className="band-navy">
        <div className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="label-section">The revenue cycle</p>
            <h2 id="home-stages" className="text-h2 mt-3">
              Six stages, each with something to try
            </h2>
            <p className="text-lead measure mt-4 text-muted">
              Every stage between the visit and the payment, and the tool on its page.
            </p>
          </div>
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <li>
              <Link
                href="/services/eligibility-verification/"
                className="group flex h-full gap-4 rounded-panel border border-white/12 bg-white/[0.06] p-6 transition-[border-color,transform,background-color] duration-150 ease-soft hover:-translate-y-0.5 hover:border-teal/70 hover:bg-white/[0.1]"
              >
                <span className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-teal/55 group-hover:text-teal">
                  01
                </span>
                <span>
                  <span className="flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-teal">
                    <IdentificationCardIcon size={18} weight="duotone" aria-hidden="true" />
                    Eligibility
                  </span>
                  <span className="mt-2 block font-display text-[1.125rem] font-bold text-white">
                    Eligibility verification
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-snug text-white/75">
                    Coverage and benefits checked before the visit, so claims do not fail on
                    eligibility.
                  </span>
                  <span className="mt-3 inline-flex rounded-control bg-teal/15 px-3 py-1 text-[0.8125rem] font-semibold text-teal">
                    Try: What a check before the visit covers
                  </span>
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/services/medical-coding/"
                className="group flex h-full gap-4 rounded-panel border border-white/12 bg-white/[0.06] p-6 transition-[border-color,transform,background-color] duration-150 ease-soft hover:-translate-y-0.5 hover:border-teal/70 hover:bg-white/[0.1]"
              >
                <span className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-teal/55 group-hover:text-teal">
                  02
                </span>
                <span>
                  <span className="flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-teal">
                    <CodeIcon size={18} weight="duotone" aria-hidden="true" />
                    Coding
                  </span>
                  <span className="mt-2 block font-display text-[1.125rem] font-bold text-white">
                    Medical coding
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-snug text-white/75">
                    CPT, ICD-10 and HCPCS codes matched to the documentation and the payer’s rules.
                  </span>
                  <span className="mt-3 inline-flex rounded-control bg-teal/15 px-3 py-1 text-[0.8125rem] font-semibold text-teal">
                    Try: One claim line, taken apart
                  </span>
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/services/claims-submission/"
                className="group flex h-full gap-4 rounded-panel border border-white/12 bg-white/[0.06] p-6 transition-[border-color,transform,background-color] duration-150 ease-soft hover:-translate-y-0.5 hover:border-teal/70 hover:bg-white/[0.1]"
              >
                <span className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-teal/55 group-hover:text-teal">
                  03
                </span>
                <span>
                  <span className="flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-teal">
                    <PaperPlaneTiltIcon size={18} weight="duotone" aria-hidden="true" />
                    Claims
                  </span>
                  <span className="mt-2 block font-display text-[1.125rem] font-bold text-white">
                    Claims submission
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-snug text-white/75">
                    Charges entered, scrubbed and submitted clean, then tracked to a decision.
                  </span>
                  <span className="mt-3 inline-flex rounded-control bg-teal/15 px-3 py-1 text-[0.8125rem] font-semibold text-teal">
                    Try: A claim’s journey, stop by stop
                  </span>
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/services/denial-management/"
                className="group flex h-full gap-4 rounded-panel border border-white/12 bg-white/[0.06] p-6 transition-[border-color,transform,background-color] duration-150 ease-soft hover:-translate-y-0.5 hover:border-teal/70 hover:bg-white/[0.1]"
              >
                <span className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-teal/55 group-hover:text-teal">
                  04
                </span>
                <span>
                  <span className="flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-teal">
                    <ArrowsCounterClockwiseIcon size={18} weight="duotone" aria-hidden="true" />
                    Denials
                  </span>
                  <span className="mt-2 block font-display text-[1.125rem] font-bold text-white">
                    Denial management
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-snug text-white/75">
                    Every denial traced to its cause, corrected or appealed, and stopped from
                    repeating.
                  </span>
                  <span className="mt-3 inline-flex rounded-control bg-teal/15 px-3 py-1 text-[0.8125rem] font-semibold text-teal">
                    Try: The denial decoder
                  </span>
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/services/ar-follow-up/"
                className="group flex h-full gap-4 rounded-panel border border-white/12 bg-white/[0.06] p-6 transition-[border-color,transform,background-color] duration-150 ease-soft hover:-translate-y-0.5 hover:border-teal/70 hover:bg-white/[0.1]"
              >
                <span className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-teal/55 group-hover:text-teal">
                  05
                </span>
                <span>
                  <span className="flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-teal">
                    <HourglassHighIcon size={18} weight="duotone" aria-hidden="true" />
                    A/R
                  </span>
                  <span className="mt-2 block font-display text-[1.125rem] font-bold text-white">
                    A/R follow-up
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-snug text-white/75">
                    Unpaid claims worked by age and value until they are paid or closed.
                  </span>
                  <span className="mt-3 inline-flex rounded-control bg-teal/15 px-3 py-1 text-[0.8125rem] font-semibold text-teal">
                    Try: Your A/R, by age
                  </span>
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/services/payment-posting/"
                className="group flex h-full gap-4 rounded-panel border border-white/12 bg-white/[0.06] p-6 transition-[border-color,transform,background-color] duration-150 ease-soft hover:-translate-y-0.5 hover:border-teal/70 hover:bg-white/[0.1]"
              >
                <span className="font-display text-[1.75rem] font-extrabold leading-none tabular-nums text-teal/55 group-hover:text-teal">
                  06
                </span>
                <span>
                  <span className="flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-teal">
                    <ReceiptIcon size={18} weight="duotone" aria-hidden="true" />
                    Payments
                  </span>
                  <span className="mt-2 block font-display text-[1.125rem] font-bold text-white">
                    Payment posting
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-snug text-white/75">
                    ERAs and EOBs posted accurately, with underpayments flagged.
                  </span>
                  <span className="mt-3 inline-flex rounded-control bg-teal/15 px-3 py-1 text-[0.8125rem] font-semibold text-teal">
                    Try: A remittance, explained
                  </span>
                </span>
              </Link>
            </li>
          </ol>
        </div>
      </section>
      <section
        aria-labelledby="home-blog"
        className="mx-auto max-w-[72rem] px-5 md:px-8 py-20 md:py-28"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-section">From the blog</p>
            <h2 id="home-blog" className="text-h2 mt-3">
              Medical billing guides
            </h2>
          </div>
          <ButtonLink href="/blog/" variant="secondary">
            All posts
          </ButtonLink>
        </div>
        <div className="mt-12">
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <li className="group relative flex flex-col">
              <PostCover
                post={getPost("how-to-choose-a-revenue-cycle-management-company")}
                className="shadow-soft transition-[transform,box-shadow] duration-200 ease-soft group-hover:-translate-y-1 group-hover:shadow-lift"
              />
              <p className="label-section mt-5">Medical billing</p>
              <h3 className="text-h3 mt-2">
                <Link
                  href="/how-to-choose-a-revenue-cycle-management-company/"
                  className="after:absolute after:inset-0 group-hover:text-link-hover"
                >
                  How to Choose a Revenue Cycle Management Company: 12 Questions to Ask
                </Link>
              </h3>
              <p className="mt-2 line-clamp-3 text-[0.9375rem] text-muted">
                Choosing a revenue cycle management company comes down to fit, how it works your
                claims, what it reports each month and what leaving would cost. Here are 12
                questions to ask, what a good answer sounds like, the red flags, and a scorecard for
                comparing companies side by side.
              </p>
              <p className="mt-auto pt-3 text-[0.875rem] text-muted">
                <time dateTime="2026-11-17">November 17, 2026</time>
              </p>
            </li>
            <li className="group relative flex flex-col">
              <PostCover
                post={getPost("90837-vs-90834")}
                className="shadow-soft transition-[transform,box-shadow] duration-200 ease-soft group-hover:-translate-y-1 group-hover:shadow-lift"
              />
              <p className="label-section mt-5">Specialty billing</p>
              <h3 className="text-h3 mt-2">
                <Link
                  href="/90837-vs-90834/"
                  className="after:absolute after:inset-0 group-hover:text-link-hover"
                >
                  90837 vs 90834: Billing Therapy Time Without Audits
                </Link>
              </h3>
              <p className="mt-2 line-clamp-3 text-[0.9375rem] text-muted">
                CPT 90834 is 38 to 52 minutes of psychotherapy; 90837 is 53 minutes or more. The
                minutes documented in the note decide the code, not the length of the appointment
                slot. Here are the time bands, worked session examples, the add-on codes, and the
                documentation that holds up in a review.
              </p>
              <p className="mt-auto pt-3 text-[0.875rem] text-muted">
                <time dateTime="2026-10-15">October 15, 2026</time>
              </p>
            </li>
            <li className="group relative flex flex-col">
              <PostCover
                post={getPost("medical-billing-company-cost")}
                className="shadow-soft transition-[transform,box-shadow] duration-200 ease-soft group-hover:-translate-y-1 group-hover:shadow-lift"
              />
              <p className="label-section mt-5">Medical billing</p>
              <h3 className="text-h3 mt-2">
                <Link
                  href="/medical-billing-company-cost/"
                  className="after:absolute after:inset-0 group-hover:text-link-hover"
                >
                  How Much Do Medical Billing Companies Charge?
                </Link>
              </h3>
              <p className="mt-2 line-clamp-3 text-[0.9375rem] text-muted">
                Medical billing companies charge in one of three ways: a percentage of what they
                collect, a fee per claim, or a flat monthly fee. Here is what each model rewards,
                what the fee usually leaves out, how to compare quotes on one basis, and the
                contract terms to read before you sign.
              </p>
              <p className="mt-auto pt-3 text-[0.875rem] text-muted">
                <time dateTime="2026-10-15">October 15, 2026</time>
              </p>
            </li>
          </ul>
        </div>
      </section>
      <section className="band-navy">
        <div className="mx-auto max-w-[72rem] px-5 py-20 md:px-8 md:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div className="reveal max-w-2xl">
              <h2 className="text-h2 text-white">Find out where your billing stands.</h2>
              <p className="text-lead mt-4 text-white/80">
                Unsure how much revenue you are missing? Start with a complimentary billing audit.
              </p>
              <ButtonLink href="/free-billing-audit/" variant="light" className="mt-8">
                Free consultation
              </ButtonLink>
            </div>
            <Image
              src="/images/medical-billing/denied-claim-to-paid-claim.webp"
              alt="A returned claim, corrected and sent again, turning into a payment with a check mark."
              width={1600}
              height={893}
              sizes="(min-width: 1024px) 30rem, 100vw"
              className="h-auto w-full rounded-[24px] shadow-soft ring-1 ring-line/60 shadow-none ring-white/10"
            />
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": "https://www.velolinemd.com/#website",
          name: "Veloline MD",
          url: "https://www.velolinemd.com",
          publisher: { "@id": "https://www.velolinemd.com/#organization" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": ["Organization", "ProfessionalService"],
          "@id": "https://www.velolinemd.com/#organization",
          name: "Veloline MD",
          url: "https://www.velolinemd.com",
          logo: "https://www.velolinemd.com/brand/veloline-md-logo.png",
          description: "Medical billing and revenue cycle management for US practices.",
          areaServed: { "@type": "Country", name: "United States" },
          telephone: "(804) 294-1966",
          address: {
            "@type": "PostalAddress",
            streetAddress: "8587 Cold Harbor Loop",
            addressLocality: "Manassas",
            addressRegion: "VA",
            postalCode: "20111-2178",
            addressCountry: "US",
          },
        }}
      />
    </>
  );
}
