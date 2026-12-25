export type FormState = {
  status: "idle" | "ok" | "error";
  /** One message per field name; "form" is for the whole form. */
  errors?: Record<string, string>;
};

export type FormAction = (state: FormState, data: FormData) => Promise<FormState>;

/** A hidden field people never see. Anything that fills it in is a bot. */
export const HONEYPOT = "website";
/** When the page was opened, and how many milliseconds it was open before sending. */
export const STARTED_AT = "ts";
export const TIME_OPEN = "te";
