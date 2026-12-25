import type { FaqGroup } from "@/content/faq";
import { CONCERNS } from "@/lib/practice";
import type { PostSummary } from "@/lib/posts";

const positive = (e: number) => (Number.isFinite(e) && e > 0 ? e : 0);
const ALWAYS_USEFUL = ["Your payer mix: charges and payments by payer, last 6 months"];
const normalize = (e: string) =>
  e
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}/]+/gu, " ")
    .trim();
export function recommendedReports(e: string[]) {
  return [
    ...new Set([
      ...ALWAYS_USEFUL,
      ...CONCERNS.filter((item) => e.includes(item.id)).flatMap((item) => item.reports),
    ]),
  ];
}
export const countQuestions = (e: FaqGroup[]) =>
  e.reduce((total, item) => total + item.items.length, 0);
export function filterFaq(e: FaqGroup[], a: string, t: string) {
  const r = normalize(a).split(" ").filter(Boolean);
  return e
    .filter((item) => t === "all" || item.id === t || item.kind === t)
    .map((item) => ({
      ...item,
      items: item.items.filter((entry) => {
        const t = normalize(`${entry.q} ${entry.a} ${item.label}`);
        return r.every((e) => t.includes(e));
      }),
    }))
    .filter((item) => item.items.length > 0);
}
export function filterPosts(e: PostSummary[], a: string, t: string) {
  const r = normalize(a).split(" ").filter(Boolean);
  return e.filter((item) => {
    if (t !== "all" && item.category?.slug !== t) {
      return false;
    }
    const a = normalize(`${item.title} ${item.excerpt} ${item.category?.name ?? ""}`);
    return r.every((entry) => a.includes(entry));
  });
}
type InHouseFigures = {
  staff: number;
  salary: number;
  benefitsPct: number;
  softwareMonthly: number;
  collectionsMonthly: number;
  /** Null until the visitor enters a quoted rate. */
  ratePct: number | null;
};
export function compareInHouse(e: InHouseFigures) {
  const a = Math.round(
    positive(e.staff) * positive(e.salary) * (1 + positive(e.benefitsPct) / 100) +
      positive(e.softwareMonthly) * 12,
  );
  const r = positive(e.collectionsMonthly) * 12;
  const i = r > 0 ? Math.round((a / r) * 1000) / 10 : null;
  if (e.ratePct === null || !Number.isFinite(e.ratePct) || r === 0) {
    return {
      inHouseYear: a,
      breakEvenPct: i,
      outsourcedYear: null,
      difference: null,
    };
  }
  const n = Math.round(r * (positive(e.ratePct) / 100));
  return {
    inHouseYear: a,
    breakEvenPct: i,
    outsourcedYear: n,
    difference: a - n,
  };
}
