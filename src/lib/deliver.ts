import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export type Submission = {
  form: string;
  receivedAt: string;
  fields: Record<string, string | string[]>;
};

/**
 * Hands a submission on. Throws when it could not be delivered anywhere, so the visitor is told
 * to call or email instead of being thanked for a message nobody received.
 */
export async function deliver(submission: Submission) {
  const webhook = process.env.FORM_WEBHOOK_URL;
  const folder =
    process.env.FORM_STORE_DIR || (process.env.NODE_ENV === "development" ? ".data" : "");
  if (!webhook && !folder) {
    throw new Error("Forms are not set up: add FORM_WEBHOOK_URL (see .env.example).");
  }
  if (folder) {
    const directory = path.resolve(/* turbopackIgnore: true */ process.cwd(), folder);
    await mkdir(directory, { recursive: true });
    await appendFile(path.join(directory, "forms.jsonl"), `${JSON.stringify(submission)}\n`);
  }
  if (webhook) {
    const secret = process.env.FORM_WEBHOOK_SECRET;
    const response = await fetch(webhook, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(secret ? { authorization: `Bearer ${secret}` } : {}),
      },
      body: JSON.stringify(submission),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`The form webhook answered ${response.status}.`);
  }
}
