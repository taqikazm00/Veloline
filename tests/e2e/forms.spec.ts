import { randomInt } from "node:crypto";
import { expect, type Page, test } from "@playwright/test";

// Submissions stay on this machine: the test server writes them to test-results/forms.
test.skip(!!process.env.BASE_URL, "Forms are never submitted to a deployment.");
// The server allows five messages an hour from one address, so each test uses its own.
test.use({
  extraHTTPHeaders: {
    "x-forwarded-for": `10.${randomInt(255)}.${randomInt(255)}.${randomInt(255)}`,
  },
});

const people = {
  firstName: "Test",
  lastName: "Person",
  email: "test@example.com",
  phone: "(555) 010-0199",
};
async function fill(page: Page, fields: Record<string, string>) {
  for (const [name, value] of Object.entries(fields)) {
    const field = page.locator(`main form [name="${name}"]`);
    if (await field.evaluate((node) => node.tagName === "SELECT")) await field.selectOption(value);
    else await field.fill(value);
  }
}

const forms = [
  {
    path: "/contact/",
    submit: "Send message",
    fields: { ...people, practice: "Example Practice", specialty: "other" },
  },
  {
    path: "/free-billing-audit/",
    submit: null,
    fields: { ...people, practice: "Example Practice", specialty: "other", service: "full-cycle" },
  },
  {
    path: "/home-care-documentation-checklist/",
    submit: "Get the checklist",
    fields: { ...people, agency: "Example Agency", state: "Virginia", agencyType: "both" },
  },
];

for (const { path, submit, fields } of forms) {
  test(`the form on ${path} explains mistakes, then sends`, async ({ page }) => {
    await page.goto(path);
    const button = submit
      ? page.getByRole("button", { name: submit })
      : page.locator('main form button[type="submit"]');
    // The server turns away anything sent within 1.5 seconds of opening the page.
    await page.waitForTimeout(1600);
    await button.click();
    await expect(page.locator('main form [name="firstName"]')).toBeFocused();
    await expect(page.locator('main form [aria-invalid="true"]')).toHaveCount(
      Object.keys(fields).length - (path.includes("checklist") ? 1 : 0),
    );
    await fill(page, fields);
    await button.click();
    await expect(page.getByText("Thanks, Test.")).toBeVisible();
    if (path.includes("checklist")) {
      const link = page.getByRole("link", { name: /Download the checklist/ });
      const file = await page.request.get((await link.getAttribute("href"))!);
      expect(file.headers()["content-type"]).toBe("application/pdf");
    }
  });
}
