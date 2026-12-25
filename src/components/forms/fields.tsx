"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import { CheckCircleIcon, ShieldCheckIcon, WarningCircleIcon } from "@phosphor-icons/react";
import type { Choice } from "@/lib/form-copy";
import { HONEYPOT, STARTED_AT, TIME_OPEN, type FormAction } from "@/lib/form-state";

const control =
  "w-full rounded-control border-[1.5px] border-line bg-paper px-4 text-ink outline-none transition-colors placeholder:text-muted focus:border-brand aria-[invalid=true]:border-(--alert)";

const Optional = () => (
  <span className="ml-1.5 text-[0.8125rem] font-normal text-muted">(optional)</span>
);

function FieldLabel({
  htmlFor,
  text,
  required,
}: {
  htmlFor: string;
  text: string;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block font-semibold text-ink">
      {text}
      {!required && <Optional />}
    </label>
  );
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p
      id={id}
      className="mt-1.5 flex items-start gap-1.5 text-[0.875rem] font-medium text-(--alert)"
    >
      <WarningCircleIcon aria-hidden="true" size={16} weight="fill" className="mt-0.5 shrink-0" />
      {error}
    </p>
  );
}

/** The honeypot and the two timing fields the server checks. */
export function SpamTrap() {
  return (
    <>
      <div
        aria-hidden="true"
        style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}
      >
        <label>
          Website
          <input name={HONEYPOT} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name={STARTED_AT} />
      <input type="hidden" name={TIME_OPEN} />
    </>
  );
}

type TextFieldProps = {
  id: string;
  name: string;
  label: string;
  error?: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  wide?: boolean;
};

export function TextField({
  id,
  name,
  label,
  error,
  type = "text",
  autoComplete,
  required,
  wide,
}: TextFieldProps) {
  const fieldId = `${id}-${name}`;
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <FieldLabel htmlFor={fieldId} text={label} required={required} />
      <input
        id={fieldId}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-required={required || undefined}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={`${control} h-12`}
      />
      <FieldError id={`${fieldId}-error`} error={error} />
    </div>
  );
}

type SelectFieldProps = {
  id: string;
  name: string;
  label: string;
  choices: Choice[];
  error?: string;
  required?: boolean;
};

const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%2355657b' stroke-width='2'%3E%3Cpath d='M4 6l4 4 4-4'/%3E%3C/svg%3E\")";

export function SelectField({ id, name, label, choices, error, required }: SelectFieldProps) {
  const fieldId = `${id}-${name}`;
  return (
    <div>
      <FieldLabel htmlFor={fieldId} text={label} required={required} />
      <select
        id={fieldId}
        name={name}
        defaultValue=""
        required={required}
        aria-required={required || undefined}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={`${control} h-12 appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`}
        style={{ backgroundImage: chevron }}
      >
        <option value="">Choose one</option>
        {choices.map((choice) => (
          <option key={choice.value} value={choice.value}>
            {choice.label}
          </option>
        ))}
      </select>
      <FieldError id={`${fieldId}-error`} error={error} />
    </div>
  );
}

type CheckboxGroupProps = {
  id: string;
  name: string;
  legend: string;
  hint: string;
  choices: Choice[];
  error?: string;
};

export function CheckboxGroup({ id, name, legend, hint, choices, error }: CheckboxGroupProps) {
  return (
    <fieldset
      aria-describedby={[`${id}-${name}-hint`, error ? `${id}-${name}-error` : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <legend className="font-semibold text-ink">
        {legend}
        <Optional />
      </legend>
      <p id={`${id}-${name}-hint`} className="mt-1 text-[0.875rem] text-muted">
        {hint}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {choices.map((choice) => (
          <label
            key={choice.value}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-line bg-paper px-4 text-[0.9375rem] font-medium text-ink transition-colors hover:border-brand has-[:checked]:border-teal-strong has-[:checked]:bg-teal-wash has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand"
          >
            <input
              type="checkbox"
              name={name}
              value={choice.value}
              className="size-4 accent-[var(--teal-strong)]"
            />
            {choice.label}
          </label>
        ))}
      </div>
      <FieldError id={`${id}-${name}-error`} error={error} />
    </fieldset>
  );
}

type MessageFieldProps = {
  id: string;
  label: string;
  max: number;
  error?: string;
  charactersLeft: (count: number) => string;
};

export function MessageField({ id, label, max, error, charactersLeft }: MessageFieldProps) {
  const [left, setLeft] = useState(max);
  return (
    <div>
      <FieldLabel htmlFor={`${id}-message`} text={label} />
      <textarea
        id={`${id}-message`}
        name="message"
        rows={4}
        maxLength={max}
        onChange={(event) => setLeft(max - event.target.value.length)}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={[`${id}-message-count`, error ? `${id}-message-error` : ""]
          .filter(Boolean)
          .join(" ")}
        className={`${control} py-3`}
      />
      <p
        id={`${id}-message-count`}
        className="mt-1.5 text-right text-[0.8125rem] text-muted"
        aria-live={left <= 50 ? "polite" : "off"}
      >
        {charactersLeft(left)}
      </p>
      <FieldError id={`${id}-message-error`} error={error} />
    </div>
  );
}

export function PrivacyNote({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p
      id={`${id}-privacy`}
      className="flex items-start gap-2.5 rounded-control bg-indigo-wash px-4 py-3 text-[0.9375rem] text-ink"
    >
      <ShieldCheckIcon
        aria-hidden="true"
        size={20}
        weight="duotone"
        className="mt-0.5 shrink-0 text-teal-strong"
      />
      {children}
    </p>
  );
}

export function FormProblem({ id, show, message }: { id: string; show: boolean; message: string }) {
  if (!show) return null;
  return (
    <div
      id={`${id}-problem`}
      tabIndex={-1}
      role="alert"
      className="flex items-start gap-2.5 rounded-control border border-(--alert)/30 bg-(--alert-wash) px-4 py-3 text-[0.9375rem] text-(--alert) outline-none"
    >
      <WarningCircleIcon aria-hidden="true" size={20} weight="fill" className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

type FormDoneProps = { id: string; children: ReactNode; phone: string; phoneHref: string };

export function FormDone({ id, children, phone, phoneHref }: FormDoneProps) {
  return (
    <div
      id={`${id}-done`}
      tabIndex={-1}
      role="status"
      className="rounded-panel border border-teal-strong/30 bg-teal-wash p-6 outline-none md:p-8"
    >
      <CheckCircleIcon aria-hidden="true" size={36} weight="fill" className="text-teal-strong" />
      <p className="mt-3 font-display text-[1.375rem] font-bold leading-snug text-ink">
        {children}
      </p>
      <p className="mt-3 text-[0.9375rem] text-muted">
        In a hurry? Call{" "}
        <a href={phoneHref} className="font-semibold text-ink underline underline-offset-2">
          {phone}
        </a>
        .
      </p>
    </div>
  );
}

type SubmitRowProps = {
  hydrated: boolean;
  pending: boolean;
  label: string;
  sending: string;
  usedFor: string;
  needsJavaScript: string;
};

export function SubmitRow({
  hydrated,
  pending,
  label,
  sending,
  usedFor,
  needsJavaScript,
}: SubmitRowProps) {
  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={!hydrated || pending}
          className="btn inline-flex min-h-12 items-center justify-center gap-2 rounded-control bg-cta px-6 font-semibold text-white hover:bg-cta-strong disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? sending : label}
        </button>
        <p className="text-[0.8125rem] text-muted sm:max-w-[22rem] sm:text-right">{usedFor}</p>
      </div>
      <noscript>
        <p className="text-[0.9375rem] text-muted">{needsJavaScript}</p>
      </noscript>
    </>
  );
}

const never = () => () => {};

/** What each site form is given by its page. */
export type SiteFormProps = {
  action: FormAction;
  phone: string;
  phoneHref: string;
  email: string;
};

/** State shared by all three forms: sending, errors, focus, and the timing fields. */
export function useSiteForm(action: FormAction) {
  const id = useId();
  const [state, send, pending] = useActionState(action, { status: "idle" as const });
  const hydrated = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  const openedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    openedAt.current = performance.now();
  }, []);

  useEffect(() => {
    if (state.status === "ok") {
      document.getElementById(`${id}-done`)?.focus();
    } else if (state.status === "error") {
      const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      (invalid ?? document.getElementById(`${id}-problem`))?.focus();
    }
  }, [state, id]);

  const errors: Record<string, string> = state.errors ?? {};

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const open = Math.round(performance.now() - openedAt.current);
    data.set(STARTED_AT, String(Date.now() - open));
    data.set(TIME_OPEN, String(open));
    setFirstName(String(data.get("firstName") ?? "").trim());
    startTransition(() => send(data));
  }

  return {
    id,
    state,
    errors,
    hasProblem: Object.keys(errors).length > 0,
    pending,
    hydrated,
    formRef,
    firstName,
    onSubmit,
  };
}
