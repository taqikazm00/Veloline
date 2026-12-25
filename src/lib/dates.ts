const parseDay = (e: string): number | null => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e)) {
    return null;
  }
  const t = Date.parse(`${e}T00:00:00Z`);
  if (Number.isNaN(t) || toIsoDay(t) !== e) {
    return null;
  } else {
    return t;
  }
};
function toIsoDay(e: number) {
  return new Date(e).toISOString().slice(0, 10);
}
export function addDays(e: string, s: number) {
  const r = parseDay(e);
  if (r === null) {
    return null;
  } else {
    return toIsoDay(r + s * 86400000);
  }
}
const ratio = (e: number, t: number) =>
  Number.isFinite(e) && Number.isFinite(t) && t > 0 && e >= 0 ? e / t : null;
export function addBusinessDays(e: string, s: number) {
  let r = parseDay(e);
  if (r === null) {
    return null;
  }
  let i = s;
  while (i > 0) {
    const e = new Date((r += 86400000)).getUTCDay();
    if (e !== 0 && e !== 6) {
      i -= 1;
    }
  }
  return toIsoDay(r);
}
export const credentialingExpiry = (e: string) => addDays(e, 120);
export function cleanClaimRate(e: number, t: number) {
  const a = ratio(e, t);
  if (a === null) {
    return null;
  } else {
    return a * 100;
  }
}
export function daysInAr(e: number, t: number) {
  const a = ratio(t, 90);
  if (a) {
    return ratio(e, a) ?? null;
  } else {
    return null;
  }
}
export function denialRate(e: number, t: number) {
  const a = ratio(e, t);
  if (a === null) {
    return null;
  } else {
    return a * 100;
  }
}
export function formatLongDate(e: string | null) {
  const a = e ? parseDay(e) : null;
  if (a === null) {
    return "";
  } else {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(a);
  }
}
export function netCollectionRate(e: number, t: number, a: number) {
  const s = ratio(e, t - a);
  if (s === null) {
    return null;
  } else {
    return s * 100;
  }
}
