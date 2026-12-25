import { existsSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { SITE_URL } from "@/lib/contact";
import { posts } from "@/lib/posts";
import { SERVICES, SPECIALTIES, servicePath, specialtyPath } from "@/lib/site";

const paths = sitemap().map((entry) => entry.url.replace(SITE_URL, ""));

describe("pages", () => {
  it("lists each of the 76 pages once", () => {
    expect(paths).toHaveLength(76);
    expect(new Set(paths).size).toBe(76);
  });

  it("lists every service, specialty and article", () => {
    const expected = [
      ...SERVICES.map((item) => servicePath(item.slug)),
      ...SPECIALTIES.map((item) => specialtyPath(item.slug)),
      ...posts.map((post) => post.href),
    ];
    expect(expected).toHaveLength(9 + 14 + 34);
    expect(expected.filter((path) => !paths.includes(path))).toEqual([]);
  });

  it("has a page file for every service and specialty", () => {
    const missing = [
      ...SERVICES.map((item) => servicePath(item.slug)),
      ...SPECIALTIES.map((item) => specialtyPath(item.slug)),
    ].filter((path) => !existsSync(`src/app${path}page.tsx`));
    expect(missing).toEqual([]);
  });

  it("has the text and share image of every article, and no strays", () => {
    const slugs = posts.map((post) => post.slug).sort();
    const names = (folder: string) =>
      readdirSync(folder)
        .map((file) => file.replace(/\.\w+$/, ""))
        .sort();
    expect(names("src/content/posts")).toEqual(slugs);
    expect(names("public/og/posts")).toEqual(slugs);
  });
});
