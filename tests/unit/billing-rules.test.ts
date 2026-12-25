import { describe, expect, it } from "vitest";
import {
  acupunctureCodes,
  ambulanceCode,
  debridementCodes,
  eightMinuteUnits,
  formatMileage,
  globalPeriodModifier,
  homeHealthWindows,
  labClaimNeeds,
  preventiveCode,
  psychotherapyCode,
  rentalModifiers,
  speechCodes,
  spinalCode,
  transitionalCareWindows,
} from "@/lib/billing-rules";

describe("time-based codes", () => {
  it.each([
    [7, 0],
    [8, 1],
    [22, 1],
    [23, 2],
    [37, 2],
    [38, 3],
    [53, 4],
  ])("bills %i timed minutes as %i units", (minutes, units) => {
    expect(eightMinuteUnits([minutes]).units).toBe(units);
  });

  it("gives leftover units to the code with the most minutes left", () => {
    expect(eightMinuteUnits([33, 0, 7, 0])).toEqual({ total: 40, units: 3, perCode: [2, 0, 1, 0] });
  });

  it("ignores minutes that are not numbers", () => {
    expect(eightMinuteUnits([NaN, -5, 15])).toEqual({ total: 15, units: 1, perCode: [0, 0, 1] });
  });

  it.each([
    [15, false, null],
    [16, false, "90832"],
    [37, false, "90832"],
    [38, false, "90834"],
    [52, true, "90836"],
    [53, false, "90837"],
    [60, true, "90838"],
  ])("codes %i minutes of psychotherapy (with E/M: %s) as %s", (minutes, withVisit, code) => {
    expect(psychotherapyCode(minutes, withVisit)).toBe(code);
  });
});

describe("other specialty codes", () => {
  it("counts acupuncture sets", () => {
    expect(acupunctureCodes(0, false)).toEqual([]);
    expect(acupunctureCodes(1, false)).toEqual([{ code: "97810", units: 1 }]);
    expect(acupunctureCodes(3, true)).toEqual([
      { code: "97813", units: 1 },
      { code: "97814", units: 2 },
    ]);
  });

  it("counts spinal regions", () => {
    expect([0, 1, 2, 3, 4, 5].map(spinalCode)).toEqual([
      null,
      "98940",
      "98940",
      "98941",
      "98941",
      "98942",
    ]);
  });

  it("moves the rental modifier with the month", () => {
    expect([0, 1, 2, 3, 4, 13, 14].map(rentalModifiers)).toEqual([
      null,
      ["RR", "KH"],
      ["RR", "KI"],
      ["RR", "KI"],
      ["RR", "KJ"],
      ["RR", "KJ"],
      null,
    ]);
  });

  it("adds a debridement unit for each further 20 sq cm", () => {
    expect(debridementCodes("bone", 0)).toEqual([]);
    expect(debridementCodes("bone", 20)).toEqual([{ code: "11044", units: 1 }]);
    expect(debridementCodes("muscle", 41)).toEqual([
      { code: "11043", units: 1 },
      { code: "11046", units: 2 },
    ]);
  });

  it("codes ambulance levels and mileage", () => {
    expect(ambulanceCode("BLS", true)).toBe("A0429");
    expect(ambulanceCode("ALS1", false)).toBe("A0426");
    expect(ambulanceCode("SCT", true)).toBe("A0434");
    expect(formatMileage(12.34)).toBe("12.3");
    expect(formatMileage(120)).toBe("120");
    expect(formatMileage(0)).toBeNull();
  });

  it("codes preventive visits by age", () => {
    expect(preventiveCode(0, false)).toBe("99381");
    expect(preventiveCode(34, true)).toBe("99395");
    expect(preventiveCode(64.9, true)).toBe("99396");
    expect(preventiveCode(65, false)).toBe("99387");
    expect(preventiveCode(-1, false)).toBeNull();
  });

  it("switches speech codes on January 1, 2027", () => {
    expect(speechCodes("2026-12-31", "language")).toEqual({ codes: ["92507"], timed: false });
    expect(speechCodes("2027-01-01", "language")).toEqual({
      codes: ["92658", "92659"],
      timed: true,
    });
    expect(speechCodes("soon", "language")).toBeNull();
  });

  it("picks the global-period modifier only inside the period", () => {
    expect(globalPeriodModifier(90, 91, "staged")).toMatchObject({ inside: false, modifier: null });
    expect(globalPeriodModifier(90, 90, "staged")).toMatchObject({ inside: true, modifier: "58" });
    expect(globalPeriodModifier(10, 3, "follow-up")).toMatchObject({ billed: false });
  });

  it("asks for an ABN only when Medicare may deny the test", () => {
    const claim = { medicare: true, waived: true, diagnosisCovered: false, abnSigned: true };
    expect(labClaimNeeds(claim).join()).toMatch(/QW modifier.*Modifier GA/);
    expect(labClaimNeeds({ ...claim, medicare: false }).join()).not.toMatch(/QW|GA/);
  });
});

describe("deadlines", () => {
  it("counts home health dates from the start of care", () => {
    expect(homeHealthWindows("2026-03-01")).toEqual({
      faceToFaceFrom: "2025-12-01",
      faceToFaceTo: "2026-03-31",
      noticeOfAdmissionBy: "2026-03-06",
      firstPeriodEnds: "2026-03-30",
    });
  });

  it("skips the weekend for the two-day contact", () => {
    expect(transitionalCareWindows("2026-12-25")).toMatchObject({
      contactBy: "2026-12-29",
      visitBy99496: "2027-01-01",
    });
  });

  it("rejects dates that do not exist", () => {
    expect(homeHealthWindows("2026-02-30")).toBeNull();
    expect(transitionalCareWindows("")).toBeNull();
  });
});
