import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Submission } from "@/lib/deliver";

const deliver = vi.fn<(submission: Submission) => Promise<void>>();
let sender = 0;
vi.mock("@/lib/deliver", () => ({ deliver: (submission: Submission) => deliver(submission) }));
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": `10.0.0.${sender}` }),
}));

const { submitChecklist, submitConsultation, submitContact } = await import("@/lib/actions");

const idle = { status: "idle" } as const;
const contact = {
  firstName: "Test",
  lastName: "Person",
  email: "test@example.com",
  phone: "(555) 010-0199",
  practice: "Example Practice",
  specialty: "other",
  message: "Hello",
  te: "5000",
};
function form(fields: Record<string, string | string[]>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    for (const item of [value].flat()) data.append(key, item);
  }
  return data;
}

beforeEach(() => {
  sender += 1;
  deliver.mockReset().mockResolvedValue();
});

describe("site forms", () => {
  it("delivers a valid message", async () => {
    const data = form({ ...contact, interests: ["medical-coding", "digital-marketing"] });
    expect(await submitContact(idle, data)).toEqual({ status: "ok" });
    expect(deliver).toHaveBeenCalledOnce();
    expect(deliver.mock.calls[0][0]).toMatchObject({
      form: "contact",
      fields: { email: "test@example.com", interests: ["medical-coding", "digital-marketing"] },
    });
  });

  it("delivers a consultation and a checklist request", async () => {
    const consultation = form({ ...contact, service: "full-cycle" });
    expect(await submitConsultation(idle, consultation)).toEqual({ status: "ok" });
    const { firstName, lastName, email, te } = contact;
    const checklist = form({
      firstName,
      lastName,
      email,
      te,
      agency: "Example Agency",
      state: "VA",
      agencyType: "both",
    });
    expect(await submitChecklist(idle, checklist)).toEqual({ status: "ok" });
    expect(deliver.mock.calls.map(([submission]) => submission.form)).toEqual([
      "consultation",
      "checklist",
    ]);
  });

  it("names each field that is wrong", async () => {
    const data = form({
      ...contact,
      email: "nope",
      phone: "12",
      specialty: "magic",
      firstName: "",
    });
    const { status, errors } = await submitContact(idle, data);
    expect(status).toBe("error");
    expect(Object.keys(errors!).sort()).toEqual(["email", "firstName", "phone", "specialty"]);
    expect(deliver).not.toHaveBeenCalled();
  });

  it.each(["SSN 123-45-6789", "DOB 1/2/1980", "Member ID: AB12345", "patient’s name is Ann"])(
    "refuses patient details: %s",
    async (message) => {
      const { errors } = await submitContact(idle, form({ ...contact, message }));
      expect(errors?.message).toMatch(/patient details/);
      expect(deliver).not.toHaveBeenCalled();
    },
  );

  it.each<Record<string, string>>([{ te: "200" }, { te: "" }, { website: "https://spam.example" }])(
    "turns away bots: %o",
    async (extra) => {
      const { errors } = await submitContact(idle, form({ ...contact, ...extra }));
      expect(errors?.form).toBeTruthy();
      expect(deliver).not.toHaveBeenCalled();
    },
  );

  it("does not claim success when delivery fails", async () => {
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    deliver.mockRejectedValueOnce(new Error("offline"));
    const { status, errors } = await submitContact(idle, form(contact));
    expect(status).toBe("error");
    expect(errors?.form).toMatch(/call .* or email/);
  });

  it("stops a sender after five messages in an hour", async () => {
    for (let count = 0; count < 5; count += 1) {
      expect((await submitContact(idle, form(contact))).status).toBe("ok");
    }
    expect((await submitContact(idle, form(contact))).errors?.form).toMatch(/last hour/);
    expect(deliver).toHaveBeenCalledTimes(5);
  });
});
