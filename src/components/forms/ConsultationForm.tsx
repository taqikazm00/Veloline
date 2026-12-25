"use client";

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
import {
  CLAIM_VOLUMES,
  HEARD_FROM,
  MESSAGE_MAX,
  SERVICE_CHOICES,
  SPECIALTY_CHOICES,
  WORRY_CHOICES,
  consultationCopy,
} from "@/lib/form-copy";

export function ConsultationForm({ action, phone, phoneHref, email }: SiteFormProps) {
  const { id, state, errors, hasProblem, pending, hydrated, formRef, firstName, onSubmit } =
    useSiteForm(action);
  if (state.status === "ok") {
    return (
      <FormDone id={id} phone={phone} phoneHref={phoneHref}>
        {consultationCopy.sent(firstName || "there")}
      </FormDone>
    );
  } else {
    return (
      <form
        ref={formRef}
        method="post"
        onSubmit={onSubmit}
        noValidate
        data-form="consultation"
        aria-describedby={`${id}-privacy`}
        className="grid gap-5"
      >
        <PrivacyNote id={id}>{consultationCopy.privacy}</PrivacyNote>
        <FormProblem
          id={id}
          show={hasProblem}
          message={errors.form ?? consultationCopy.errors.summary}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id={id}
            name="firstName"
            label={consultationCopy.firstName}
            error={errors.firstName}
            autoComplete="given-name"
            required
          />
          <TextField
            id={id}
            name="lastName"
            label={consultationCopy.lastName}
            error={errors.lastName}
            autoComplete="family-name"
            required
          />
          <TextField
            id={id}
            name="email"
            type="email"
            label={consultationCopy.email}
            error={errors.email}
            autoComplete="email"
            required
          />
          <TextField
            id={id}
            name="phone"
            type="tel"
            label={consultationCopy.phone}
            error={errors.phone}
            autoComplete="tel"
            required
          />
          <TextField
            id={id}
            name="practice"
            label={consultationCopy.practice}
            error={errors.practice}
            autoComplete="organization"
            required
            wide
          />
          <SelectField
            id={id}
            name="specialty"
            label={consultationCopy.specialty}
            choices={SPECIALTY_CHOICES}
            error={errors.specialty}
            required
          />
          <SelectField
            id={id}
            name="service"
            label={consultationCopy.service}
            choices={SERVICE_CHOICES}
            error={errors.service}
            required
          />
          <SelectField
            id={id}
            name="claims"
            label={consultationCopy.claims}
            choices={CLAIM_VOLUMES}
            error={errors.claims}
          />
          <SelectField
            id={id}
            name="heard"
            label={consultationCopy.heard}
            choices={HEARD_FROM}
            error={errors.heard}
          />
        </div>
        <CheckboxGroup
          id={id}
          name="worries"
          legend={consultationCopy.worries}
          hint={consultationCopy.worriesHint}
          choices={WORRY_CHOICES}
          error={errors.worries}
        />
        <MessageField
          id={id}
          label={consultationCopy.message}
          max={MESSAGE_MAX}
          error={errors.message}
          charactersLeft={consultationCopy.charactersLeft}
        />
        <SpamTrap />
        <SubmitRow
          hydrated={hydrated}
          pending={pending}
          label={consultationCopy.submit}
          sending={consultationCopy.sending}
          usedFor={consultationCopy.usedFor}
          needsJavaScript={`${consultationCopy.needsJavaScript} ${phone} · ${email}`}
        />
      </form>
    );
  }
}
