import { expect, test } from "@playwright/test";
import sitemap from "../../src/app/sitemap";
import { SITE_URL } from "../../src/lib/contact";

const paths = sitemap().map((entry) => entry.url.replace(SITE_URL, ""));

for (const path of paths) {
  test(`${path} loads cleanly`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) problems.push(message.text());
    });
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
    });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", SITE_URL + path);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{40,}/);
    await expect(page).toHaveTitle(/.{10,}/);
    expect(await page.content()).not.toMatch(/beeline/i);

    for (const width of [320, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      const extra = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(extra, `sideways scroll at ${width}px`).toBe(0);
    }

    await page.evaluate(() => {
      for (const image of document.images) image.loading = "eager";
    });
    await expect
      .poll(() =>
        page.evaluate(() =>
          [...document.images]
            .filter((image) => image.checkVisibility() && !(image.complete && image.naturalWidth))
            .map((image) => image.src),
        ),
      )
      .toEqual([]);
    expect(problems).toEqual([]);
  });
}

test("no page links to a missing page or section", async ({ request }) => {
  test.setTimeout(60_000);
  const html = new Map<string, string>();
  const load = async (path: string) => {
    if (!html.has(path)) {
      const response = await request.get(path);
      html.set(path, response.ok() ? await response.text() : "");
    }
    return html.get(path)!;
  };
  await Promise.all(paths.map(load));
  const links = new Map<string, string>();
  for (const from of paths) {
    for (const [, href] of html.get(from)!.matchAll(/<a[^>]*? href="([^"]+)"/g)) {
      if (href.startsWith("#")) links.set(from + href, from);
      else if (href.startsWith("/")) links.set(href, from);
    }
  }
  const broken: string[] = [];
  for (const [link, from] of links) {
    const [path, id] = link.split("#");
    const body = await load(path);
    if (!body || (id && !body.includes(`id="${id}"`))) broken.push(`${link} on ${from}`);
  }
  expect(links.size).toBeGreaterThan(80);
  expect(broken).toEqual([]);
});

test("unknown addresses get the 404 page", async ({ page }) => {
  const response = await page.goto("/not-a-page/");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toBeVisible();
});

test("old addresses redirect, and robots and sitemaps are served", async ({ request }) => {
  for (const [from, to] of [
    ["/locations", "/contact/"],
    ["/privacy", "/privacy-policy/"],
    ["/services/revenue-cycle-support", "/services/"],
    ["/services/credentialing-support", "/services/credentialing-and-enrollment/"],
    ["/services/documentation-guidance", "/services/auditing-and-compliance/"],
    ["/services/compliance-minded-review", "/services/auditing-and-compliance/"],
  ]) {
    const response = await request.get(from);
    expect(response.status(), from).toBe(200);
    expect(new URL(response.url()).pathname, from).toBe(to);
  }
  expect(await (await request.get("/robots.txt")).text()).toContain(`${SITE_URL}/sitemap.xml`);
  expect(await (await request.get("/sitemap_index.xml")).text()).toContain("<urlset");
});
