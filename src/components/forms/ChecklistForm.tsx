"use client";

import { CheckCircleIcon, DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { consultationCopy } from "@/lib/form-copy";
import {
  FieldError,
  FormProblem,
  PrivacyNote,
  SelectField,
  SpamTrap,
  SubmitRow,
  TextField,
  useSiteForm,
  type SiteFormProps,
} from "@/components/forms/fields";

const AGENCY_TYPES = [
  {
    value: "home-care",
    label: "Home care or personal care (Medicaid, private pay)",
  },
  {
    value: "home-health",
    label: "Medicare-certified home health",
  },
  {
    value: "both",
    label: "Both",
  },
  {
    value: "assisted-living",
    label: "Assisted living or senior care",
  },
  {
    value: "other",
    label: "Something else",
  },
];
const shared = consultationCopy;
const checklistCopy = {
  privacy: "Please don’t include patient information. We only need your name and your agency’s.",
  firstName: shared.firstName,
  lastName: shared.lastName,
  email: shared.email,
  agency: "Agency name",
  state: "State",
  agencyType: "What kind of agency?",
  phone: "Phone",
  followUp: "I’d like someone from Veloline MD to contact me about enrollment or billing.",
  optional: shared.optional,
  choose: shared.choose,
  submit: "Get the checklist",
  sending: shared.sending,
  sent: (e: string) => `Thanks, ${e}. Your checklist is ready.`,
  download: "Download the checklist (PDF)",
  usedFor:
    "We use these details to send you the checklist, and to contact you only if you tick the box.",
  needsJavaScript: shared.needsJavaScript,
  errors: {
    ...shared.errors,
    agency: "Please enter your agency’s name.",
    state: "Please enter your state.",
    agencyType: "Please choose your kind of agency.",
  },
  fallback: shared.fallback,
  tooMany: shared.tooMany,
};
export function ChecklistForm({ action, phone, phoneHref, email }: SiteFormProps) {
  const { id, state, errors, hasProblem, pending, hydrated, formRef, firstName, onSubmit } =
    useSiteForm(action);
  if (state.status === "ok") {
    return (
      <div
        id={`${id}-done`}
        tabIndex={-1}
        role="status"
        className="rounded-panel border border-teal-strong/30 bg-teal-wash p-6 outline-none md:p-8"
      >
        <CheckCircleIcon aria-hidden="true" size={36} weight="fill" className="text-teal-strong" />
        <p className="mt-3 font-display text-[1.375rem] font-bold leading-snug text-ink">
          {checklistCopy.sent(firstName || "there")}
        </p>
        <a
          href="/downloads/home-care-documentation-checklist.pdf"
          download
          data-checklist-download
          className="btn mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-control bg-cta px-6 font-semibold text-white hover:bg-cta-strong"
        >
          <DownloadSimpleIcon aria-hidden="true" size={20} weight="bold" />
          {checklistCopy.download}
        </a>
        <p className="mt-4 text-[0.9375rem] text-muted">
          Questions about enrollment or billing? Call{" "}
          <a href={phoneHref} className="font-semibold text-ink underline underline-offset-2">
            {phone}
          </a>
          .
        </p>
      </div>
    );
  }
  const followUpId = `${id}-followUp`;
  return (
    <form
      ref={formRef}
      method="post"
      onSubmit={onSubmit}
      noValidate
      data-form="checklist"
      aria-describedby={`${id}-privacy`}
      className="grid gap-5"
    >
      <PrivacyNote id={id}>{checklistCopy.privacy}</PrivacyNote>
      <FormProblem
        id={id}
        show={hasProblem}
        message={errors.form ?? checklistCopy.errors.summary}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id={id}
          name="firstName"
          label={checklistCopy.firstName}
          error={errors.firstName}
          autoComplete="given-name"
          required
        />
        <TextField
          id={id}
          name="lastName"
          label={checklistCopy.lastName}
          error={errors.lastName}
          autoComplete="family-name"
          required
        />
        <TextField
          id={id}
          name="email"
          type="email"
          label={checklistCopy.email}
          error={errors.email}
          autoComplete="email"
          required
          wide
        />
        <TextField
          id={id}
          name="agency"
          label={checklistCopy.agency}
          error={errors.agency}
          autoComplete="organization"
          required
          wide
        />
        <TextField
          id={id}
          name="state"
          label={checklistCopy.state}
          error={errors.state}
          autoComplete="address-level1"
          required
        />
        <TextField
          id={id}
          name="phone"
          type="tel"
          label={checklistCopy.phone}
          error={errors.phone}
          autoComplete="tel"
        />
        <div className="sm:col-span-2">
          <SelectField
            id={id}
            name="agencyType"
            label={checklistCopy.agencyType}
            choices={AGENCY_TYPES}
            error={errors.agencyType}
            required
          />
        </div>
      </div>
      <div>
        <label
          htmlFor={followUpId}
          className="flex cursor-pointer items-start gap-3 text-[0.9375rem] text-ink"
        >
          <input
            id={followUpId}
            type="checkbox"
            name="followUp"
            value="yes"
            className="mt-1 size-4 shrink-0 accent-[var(--teal-strong)]"
          />
          {checklistCopy.followUp}
        </label>
        <FieldError id={`${followUpId}-error`} error={errors.followUp} />
      </div>
      <SpamTrap />
      <SubmitRow
        hydrated={hydrated}
        pending={pending}
        label={checklistCopy.submit}
        sending={checklistCopy.sending}
        usedFor={checklistCopy.usedFor}
        needsJavaScript={`${checklistCopy.needsJavaScript} ${phone} · ${email}`}
      />
    </form>
  );
}
