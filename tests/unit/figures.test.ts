import { describe, expect, it } from "vitest";
import { faqGroups } from "@/content/faq";
import { cleanClaimRate, daysInAr, denialRate, netCollectionRate } from "@/lib/dates";
import { compareInHouse, countQuestions, filterFaq, filterPosts } from "@/lib/filters";
import { posts } from "@/lib/posts";

describe("practice figures", () => {
  it("works out the four numbers", () => {
    expect(daysInAr(150000, 450000)).toBe(30);
    expect(netCollectionRate(90000, 200000, 100000)).toBe(90);
    expect(denialRate(75, 1000)).toBe(7.5);
    expect(cleanClaimRate(950, 1000)).toBe(95);
  });

  it("shows nothing instead of dividing by zero", () => {
    expect(daysInAr(150000, 0)).toBeNull();
    expect(denialRate(1, 0)).toBeNull();
    expect(netCollectionRate(1, 100, 100)).toBeNull();
    expect(cleanClaimRate(NaN, 10)).toBeNull();
  });

  it("compares in-house and outsourced costs", () => {
    const figures = {
      staff: 1,
      salary: 45000,
      benefitsPct: 25,
      softwareMonthly: 300,
      collectionsMonthly: 60000,
      ratePct: 5,
    };
    expect(compareInHouse(figures)).toEqual({
      inHouseYear: 59850,
      breakEvenPct: 8.3,
      outsourcedYear: 36000,
      difference: 23850,
    });
    expect(compareInHouse({ ...figures, ratePct: null }).outsourcedYear).toBeNull();
  });
});

describe("search", () => {
  it("keeps every question when nothing is typed", () => {
    expect(countQuestions(filterFaq(faqGroups, "", "all"))).toBe(83);
  });

  it("needs every word, whatever the case", () => {
    const found = filterFaq(faqGroups, "MODIFIER 25", "all").flatMap((group) => group.items);
    expect(found.length).toBeGreaterThan(0);
    for (const item of found)
      expect(`${item.q} ${item.a}`.toLowerCase()).toMatch(/modifier.*25|25.*modifier/s);
    expect(filterFaq(faqGroups, "modifier zzzz", "all")).toEqual([]);
  });

  it("filters articles by topic and words", () => {
    expect(filterPosts(posts, "", "all")).toHaveLength(34);
    const denials = filterPosts(posts, "", "denials-and-ar");
    expect(denials.length).toBeGreaterThan(0);
    expect(denials.every((post) => post.category.slug === "denials-and-ar")).toBe(true);
    expect(filterPosts(posts, "CMS-1500", "all").length).toBeGreaterThan(0);
  });
});
