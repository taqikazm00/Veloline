import { expect, type Locator, test } from "@playwright/test";

/** Waits until React has taken over an element: anything typed or clicked earlier is lost. */
async function ready(locator: Locator) {
  await expect
    .poll(() =>
      locator.evaluate((node) => Object.keys(node).some((key) => key.startsWith("__reactProps"))),
    )
    .toBe(true);
  return locator;
}

test("desktop menus open, close with Escape and lead to pages", async ({ page }) => {
  await page.goto("/");
  const services = page.getByRole("button", { name: "Services", exact: true });
  await (await ready(services)).click();
  await expect(services).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(services).toHaveAttribute("aria-expanded", "false");
  await expect(services).toBeFocused();
  await page.keyboard.press("Enter");
  const panel = page.locator(".nav-panel[data-open]");
  // A click that misses the moving panel makes Playwright scroll, and scrolling closes the menu.
  await panel.evaluate((node) =>
    Promise.all(node.getAnimations({ subtree: true }).map((animation) => animation.finished)),
  );
  await panel.getByRole("link", { name: /Medical coding/ }).click();
  await expect(page).toHaveURL(/\/services\/medical-coding\/$/);
  await expect(services).toHaveAttribute("aria-expanded", "false");
});

test("the phone menu opens and leads to pages", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await page.goto("/");
  await (await ready(page.getByRole("button", { name: "Open menu" }))).click();
  await page.locator("summary", { hasText: "Services" }).click();
  await page
    .locator(".mobile-group[open]")
    .getByRole("link", { name: "Denial management" })
    .click();
  await expect(page).toHaveURL(/\/services\/denial-management\/$/);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
});

test("the FAQ searches, filters and opens", async ({ page }) => {
  await page.goto("/faq/");
  const count = page.locator("[data-count]");
  await expect(count).toHaveText("83 questions");
  await ready(page.getByRole("searchbox"));
  await page.getByRole("searchbox").fill("modifier 25");
  await expect(count).toHaveText(/^\d+ of 83 questions$/);
  await page.getByRole("searchbox").fill("zzzz");
  await expect(count).toContainText("nothing matches");
  await page.getByRole("searchbox").fill("");
  await page.getByRole("button", { name: "Specialties", exact: true }).last().click();
  await expect(count).toHaveText(/^\d+ of 83 questions$/);
  const first = page.locator('[data-tool="faq-finder"] details').first();
  await first.locator("summary").click();
  await expect(first).toHaveAttribute("open", "");
});

test("the blog searches and filters", async ({ page }) => {
  await page.goto("/blog/");
  const count = page.locator("[data-count]");
  await expect(count).toHaveText("34 guides");
  await ready(page.getByRole("searchbox"));
  await page.getByRole("button", { name: "Credentialing", exact: true }).click();
  await expect(count).toHaveText(/^\d+ of 34 guides$/);
  await page.getByRole("searchbox").fill("zzzz");
  await expect(count).toContainText("nothing matches");
});

test("a shared denial code link opens that code", async ({ page }) => {
  await page.goto("/services/denial-management/#code-CO-29");
  const decoder = page.locator("[data-decoder]");
  await expect(decoder.locator(".decoder-result")).toContainText("CO-29");
  await ready(decoder.getByRole("button", { name: "CO-50" }));
  await decoder.getByRole("button", { name: "CO-50" }).click();
  await expect(decoder.locator(".decoder-result")).toContainText("medically necessary");
});

test("the four-numbers tool recalculates", async ({ page }) => {
  await page.goto("/services/reporting-and-analytics/");
  const result = page.locator("[data-big]").first();
  await expect(result).toHaveText("30 days");
  await (await ready(page.getByLabel("Total A/R today"))).fill("300000");
  await expect(result).toHaveText("60 days");
});
