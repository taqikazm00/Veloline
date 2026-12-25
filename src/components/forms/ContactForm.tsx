"use client";

import {
  HEARD_FROM,
  MESSAGE_MAX,
  SERVICE_CHOICES,
  SPECIALTY_CHOICES,
  consultationCopy,
} from "@/lib/form-copy";
import {
  CheckboxGroup,
  FormDone,
  FormProblem,
  MessageField,
  PrivacyNote,
  SelectField,
  SpamTrap,
  SubmitRow,
  TextField,
  useSiteForm,
  type SiteFormProps,
} from "@/components/forms/fields";

const INTEREST_CHOICES = [
  ...SERVICE_CHOICES.filter((item) => item.value !== "not-sure"),
  {
    value: "digital-marketing",
    label: "Digital marketing",
  },
];
const shared = consultationCopy;
const contactCopy = {
  privacy:
    "Please don’t include patient information. If you’re a patient with a question about a bill, call the number on your statement instead.",
  firstName: shared.firstName,
  lastName: shared.lastName,
  email: "Email",
  phone: shared.phone,
  practice: shared.practice,
  specialty: shared.specialty,
  interests: "Which services are you interested in?",
  interestsHint: "Choose any that apply.",
  heard: shared.heard,
  message: "How can we help?",
  optional: shared.optional,
  choose: shared.choose,
  submit: "Send message",
  sending: shared.sending,
  sent: (e: string) => `Thanks, ${e}. We have your message, and we’ll reply soon.`,
  usedFor: "We use these details only to reply to your message.",
  needsJavaScript: shared.needsJavaScript,
  charactersLeft: shared.charactersLeft,
  errors: shared.errors,
  fallback: shared.fallback,
  tooMany: (e: string, a: string) =>
    `We’ve had several messages from your connection in the last hour. Please call ${e} or email ${a}.`,
};
export function ContactForm({ action, phone, phoneHref, email }: SiteFormProps) {
  const { id, state, errors, hasProblem, pending, hydrated, formRef, firstName, onSubmit } =
    useSiteForm(action);
  if (state.status === "ok") {
    return (
      <FormDone id={id} phone={phone} phoneHref={phoneHref}>
        {contactCopy.sent(firstName || "there")}
      </FormDone>
    );
  } else {
    return (
      <form
        ref={formRef}
        method="post"
        onSubmit={onSubmit}
        noValidate
        data-form="contact"
        aria-describedby={`${id}-privacy`}
        className="grid gap-5"
      >
        <PrivacyNote id={id}>{contactCopy.privacy}</PrivacyNote>
        <FormProblem
          id={id}
          show={hasProblem}
          message={errors.form ?? contactCopy.errors.summary}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id={id}
            name="firstName"
            label={contactCopy.firstName}
            error={errors.firstName}
            autoComplete="given-name"
            required
          />
          <TextField
            id={id}
            name="lastName"
            label={contactCopy.lastName}
            error={errors.lastName}
            autoComplete="family-name"
            required
          />
          <TextField
            id={id}
            name="email"
            type="email"
            label={contactCopy.email}
            error={errors.email}
            autoComplete="email"
            required
          />
          <TextField
            id={id}
            name="phone"
            type="tel"
            label={contactCopy.phone}
            error={errors.phone}
            autoComplete="tel"
            required
          />
          <TextField
            id={id}
            name="practice"
            label={contactCopy.practice}
            error={errors.practice}
            autoComplete="organization"
            required
            wide
          />
          <SelectField
            id={id}
            name="specialty"
            label={contactCopy.specialty}
            choices={SPECIALTY_CHOICES}
            error={errors.specialty}
            required
          />
          <SelectField
            id={id}
            name="heard"
            label={contactCopy.heard}
            choices={HEARD_FROM}
            error={errors.heard}
          />
        </div>
        <CheckboxGroup
          id={id}
          name="interests"
          legend={contactCopy.interests}
          hint={contactCopy.interestsHint}
          choices={INTEREST_CHOICES}
          error={errors.interests}
        />
        <MessageField
          id={id}
          label={contactCopy.message}
          max={MESSAGE_MAX}
          error={errors.message}
          charactersLeft={contactCopy.charactersLeft}
        />
        <SpamTrap />
        <SubmitRow
          hydrated={hydrated}
          pending={pending}
          label={contactCopy.submit}
          sending={contactCopy.sending}
          usedFor={contactCopy.usedFor}
          needsJavaScript={`${contactCopy.needsJavaScript} ${phone} · ${email}`}
        />
      </form>
    );
  }
}
