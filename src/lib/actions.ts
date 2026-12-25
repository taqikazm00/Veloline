"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { CONTACT } from "@/lib/contact";
import { deliver } from "@/lib/deliver";
import {
  CLAIM_VOLUMES,
  consultationCopy,
  HEARD_FROM,
  MESSAGE_MAX,
  SERVICE_CHOICES,
  SPECIALTY_CHOICES,
  WORRY_CHOICES,
  type Choice,
} from "@/lib/form-copy";
import { HONEYPOT, TIME_OPEN, type FormState } from "@/lib/form-state";

const { errors } = consultationCopy;

const oneOf = (choices: Choice[], message: string) =>
  z.string().refine((value) => choices.some((choice) => choice.value === value), message);
const optionalOneOf = (choices: Choice[]) =>
  z.union([z.literal(""), oneOf(choices, errors.choice)]);
const manyOf = (choices: Choice[]) => z.array(oneOf(choices, errors.choice)).max(choices.length);

const name = (missing: string) => z.string().trim().min(1, missing).max(60, errors.nameLong);
const digits = (value: string) => value.replace(/\D/g, "").length;
const phone = z
  .string()
  .trim()
  .max(40, errors.phone)
  .refine((value) => digits(value) >= 10 && digits(value) <= 15, errors.phone);
const email = z.string().trim().max(254, errors.email).pipe(z.email(errors.email));
const organisation = (missing: string) =>
  z.string().trim().min(1, missing).max(120, errors.practiceLong);

/** Things that look like a patient's details: SSNs, birth dates, member or record numbers. */
const PATIENT_DETAILS =
  /\b\d{3}-\d{2}-\d{4}\b|\b(?:dob|d\.o\.b\.?|date of birth|born on)\b|\b(?:mrn|member id|patient id|medical record)\b\s*(?:number|no\.?|#|:)?\s*[a-z]*\d{3,}|\bpatient(?:’s|'s)? name\b/i;
const message = z
  .string()
  .trim()
  .max(MESSAGE_MAX, errors.messageLong)
  .refine((value) => !PATIENT_DETAILS.test(value), errors.phi);

const consultation = z.object({
  firstName: name(errors.firstName),
  lastName: name(errors.lastName),
  email,
  phone,
  practice: organisation(errors.practice),
  specialty: oneOf(SPECIALTY_CHOICES, errors.specialty),
  service: oneOf(SERVICE_CHOICES, errors.service),
  claims: optionalOneOf(CLAIM_VOLUMES),
  heard: optionalOneOf(HEARD_FROM),
  worries: manyOf(WORRY_CHOICES),
  message,
});

const contact = z.object({
  firstName: name(errors.firstName),
  lastName: name(errors.lastName),
  email,
  phone,
  practice: organisation(errors.practice),
  specialty: oneOf(SPECIALTY_CHOICES, errors.specialty),
  heard: optionalOneOf(HEARD_FROM),
  interests: manyOf([
    ...SERVICE_CHOICES,
    { value: "digital-marketing", label: "Digital marketing" },
  ]),
  message,
});

const AGENCY_TYPES = ["home-care", "home-health", "both", "assisted-living", "other"];
const checklist = z.object({
  firstName: name(errors.firstName),
  lastName: name(errors.lastName),
  email,
  agency: organisation("Please enter your agency’s name."),
  state: z.string().trim().min(1, "Please enter your state.").max(60, errors.nameLong),
  phone: z.union([z.literal(""), phone]),
  agencyType: z
    .string()
    .refine((value) => AGENCY_TYPES.includes(value), "Please choose your kind of agency."),
  followUp: z.union([z.literal(""), z.literal("yes")]),
});

const HOUR = 60 * 60 * 1000;
const MAX_PER_HOUR = 5;
/** Kept in memory: enough to slow one sender down, and it resets when the server restarts. */
const recent = new Map<string, number[]>();

async function tooMany() {
  const from = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  for (const [key, times] of recent) {
    if (times.every((time) => now - time >= HOUR)) recent.delete(key);
  }
  const times = (recent.get(from) ?? []).filter((time) => now - time < HOUR);
  if (times.length >= MAX_PER_HOUR) return true;
  recent.set(from, [...times, now]);
  return false;
}

async function handle(
  form: string,
  schema: z.ZodObject,
  lists: string[],
  data: FormData,
): Promise<FormState> {
  const problem = (message: string): FormState => ({ status: "error", errors: { form: message } });
  const { phone: call, email: write } = CONTACT;
  const fallback = consultationCopy.fallback(call.label, write);

  const openFor = Number(data.get(TIME_OPEN));
  if (data.get(HONEYPOT) || !Number.isFinite(openFor) || openFor < 1500) return problem(fallback);

  const input = Object.fromEntries(
    Object.keys(schema.shape).map((key) => [
      key,
      lists.includes(key) ? data.getAll(key).map(String) : String(data.get(key) ?? ""),
    ]),
  );
  const result = schema.safeParse(input);
  if (!result.success) {
    const found: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const key = String(issue.path[0]);
      // A union reports its own generic message; the useful one is inside it.
      const inner =
        issue.code === "invalid_union" ? issue.errors.flat().at(-1)?.message : undefined;
      found[key] ??= inner ?? issue.message;
    }
    return { status: "error", errors: found };
  }

  if (await tooMany()) return problem(consultationCopy.tooMany(call.label, write));
  try {
    await deliver({
      form,
      receivedAt: new Date().toISOString(),
      fields: result.data as Record<string, string | string[]>,
    });
  } catch (error) {
    console.error(`[forms] ${form} was not delivered:`, error);
    return problem(fallback);
  }
  return { status: "ok" };
}

export async function submitConsultation(_: FormState, data: FormData) {
  return handle("consultation", consultation, ["worries"], data);
}

export async function submitContact(_: FormState, data: FormData) {
  return handle("contact", contact, ["interests"], data);
}

export async function submitChecklist(_: FormState, data: FormData) {
  return handle("checklist", checklist, [], data);
}
