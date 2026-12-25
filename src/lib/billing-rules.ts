import { addBusinessDays, addDays } from "@/lib/dates";

const PREVENTIVE_AGE_BANDS = [
  [0, 1],
  [4, 2],
  [11, 3],
  [17, 4],
  [39, 5],
  [64, 6],
  [Infinity, 7],
];
const DEBRIDEMENT_DEPTHS: Record<string, [string, string]> = {
  surface: ["97597", "97598"],
  subcutaneous: ["11042", "11045"],
  muscle: ["11043", "11046"],
  bone: ["11044", "11047"],
};
export const SPEECH_AREAS: Record<string, [string, string, string]> = {
  fluency: ["Fluency", "92654", "92655"],
  "speech-sound": ["Speech sound production", "92656", "92657"],
  language: ["Language", "92658", "92659"],
  combined: ["Speech sound and language combined", "92660", "92661"],
  voice: ["Voice, upper airway and resonance", "92662", "92663"],
};
export const TRIP_POINTS: Record<string, string> = {
  R: "A residence",
  H: "A hospital",
  S: "The scene of an accident or acute event",
  N: "A skilled nursing facility",
  P: "A physician’s office",
};
export const TIMED_CODES = [
  {
    code: "97110",
    name: "Therapeutic exercise",
  },
  {
    code: "97112",
    name: "Neuromuscular re-education",
  },
  {
    code: "97140",
    name: "Manual therapy",
  },
  {
    code: "97530",
    name: "Therapeutic activities",
  },
];
export const MEDICARE_VISIT_CODES: Record<string, string> = {
  welcome: "G0402",
  "first-awv": "G0438",
  "later-awv": "G0439",
};
export function acupunctureCodes(e: number, t: boolean) {
  if (!Number.isInteger(e) || e < 1) {
    return [];
  }
  const [a, i] = t ? ["97813", "97814"] : ["97810", "97811"];
  if (e === 1) {
    return [
      {
        code: a,
        units: 1,
      },
    ];
  } else {
    return [
      {
        code: a,
        units: 1,
      },
      {
        code: i,
        units: e - 1,
      },
    ];
  }
}
export function ambulanceCode(e: string, t: boolean) {
  switch (e) {
    case "BLS":
      if (t) {
        return "A0429";
      } else {
        return "A0428";
      }
    case "ALS1":
      if (t) {
        return "A0427";
      } else {
        return "A0426";
      }
    case "ALS2":
      return "A0433";
    case "SCT":
      return "A0434";
  }
}
export function rentalModifiers(e: number) {
  if (!Number.isInteger(e) || e < 1 || e > 13) {
    return null;
  } else if (e === 1) {
    return ["RR", "KH"];
  } else if (e <= 3) {
    return ["RR", "KI"];
  } else {
    return ["RR", "KJ"];
  }
}
export function spinalCode(e: number) {
  if (e >= 5) {
    return "98942";
  } else if (e >= 3) {
    return "98941";
  } else if (e >= 1) {
    return "98940";
  } else {
    return null;
  }
}
export function debridementCodes(e: string, t: number) {
  if (!Number.isFinite(t) || t <= 0) {
    return [];
  }
  const [a, n] = DEBRIDEMENT_DEPTHS[e];
  const s = Math.ceil(t / 20) - 1;
  if (s > 0) {
    return [
      {
        code: a,
        units: 1,
      },
      {
        code: n,
        units: s,
      },
    ];
  } else {
    return [
      {
        code: a,
        units: 1,
      },
    ];
  }
}
export function eightMinuteUnits(e: number[]) {
  const t = e.map((item) => (Number.isFinite(item) && item > 0 ? Math.floor(item) : 0));
  const a = t.reduce((total, item) => total + item, 0);
  const i = a < 8 ? 0 : Math.floor((a - 8) / 15) + 1;
  const n = t.map((item) => Math.floor(item / 15));
  let s = i - n.reduce((total, item) => total + item, 0);
  for (const { i: e } of t
    .map((item, index) => ({
      i: index,
      rest: item % 15,
    }))
    .filter((item) => item.rest > 0)
    .sort((e, t) => t.rest - e.rest || e.i - t.i)) {
    if (s <= 0) {
      break;
    }
    n[e] += 1;
    s -= 1;
  }
  return {
    total: a,
    units: i,
    perCode: n,
  };
}
export function globalPeriodModifier(e: number, t: number, a: string) {
  const i = Number.isFinite(t) && t >= 0 && t <= e;
  if (!i) {
    return {
      inside: false,
      modifier: null,
      billed: true,
    };
  }
  switch (a) {
    case "follow-up":
      return {
        inside: i,
        modifier: null,
        billed: false,
      };
    case "unrelated-visit":
      return {
        inside: i,
        modifier: "24",
        billed: true,
      };
    case "staged":
      return {
        inside: i,
        modifier: "58",
        billed: true,
      };
    case "return-to-or":
      return {
        inside: i,
        modifier: "78",
        billed: true,
      };
    case "unrelated-procedure":
      return {
        inside: i,
        modifier: "79",
        billed: true,
      };
  }
}
export function homeHealthWindows(e: string) {
  const a = addDays(e, -90);
  if (a) {
    return {
      faceToFaceFrom: a,
      faceToFaceTo: addDays(e, 30),
      noticeOfAdmissionBy: addDays(e, 5),
      firstPeriodEnds: addDays(e, 29),
    };
  } else {
    return null;
  }
}
export type LabAnswers = {
  medicare: boolean;
  waived: boolean;
  diagnosisCovered: boolean;
  abnSigned: boolean;
};
export function labClaimNeeds({ medicare, waived, diagnosisCovered, abnSigned }: LabAnswers) {
  const n = ["The ordering provider’s NPI, matching the order"];
  if (medicare) {
    n.push(
      "An ordering provider enrolled in Medicare",
      "The lab’s CLIA number, on a certificate that covers the test",
    );
  }
  if (medicare && waived) {
    n.push("The QW modifier for a waived test");
  }
  if (!diagnosisCovered) {
    n.push(
      medicare && abnSigned
        ? "Modifier GA: the patient signed an ABN, so they can be billed if Medicare denies it"
        : medicare
          ? "No ABN: if Medicare denies it, the patient generally can’t be billed"
          : "A diagnosis the payer’s list covers, or the test is denied",
    );
  }
  return n;
}
export function formatMileage(e: number) {
  if (!Number.isFinite(e) || e <= 0) {
    return null;
  } else if (e < 100) {
    return (Math.round(e * 10) / 10).toFixed(1);
  } else {
    return String(e);
  }
}
export function preventiveCode(e: number, t: boolean) {
  if (!Number.isFinite(e) || e < 0) {
    return null;
  }
  const i = PREVENTIVE_AGE_BANDS.find(([t]) => Math.floor(e) <= t)!;
  return `993${t ? 9 : 8}${i[1]}`;
}
export function psychotherapyCode(e: number, t: boolean) {
  if (!Number.isFinite(e) || e < 16) {
    return null;
  } else if (e <= 37) {
    if (t) {
      return "90833";
    } else {
      return "90832";
    }
  } else if (e <= 52) {
    if (t) {
      return "90836";
    } else {
      return "90834";
    }
  } else if (t) {
    return "90838";
  } else {
    return "90837";
  }
}
export function speechCodes(e: string, t: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e)) {
    return null;
  }
  if (e < "2027-01-01") {
    return {
      codes: ["92507"],
      timed: false,
    };
  }
  const [, a, i] = SPEECH_AREAS[t];
  return {
    codes: [a, i],
    timed: true,
  };
}
export function transitionalCareWindows(e: string) {
  const a = addBusinessDays(e, 2);
  if (a) {
    return {
      contactBy: a,
      visitBy99496: addDays(e, 7),
      visitBy99495: addDays(e, 14),
      periodEnds: addDays(e, 29),
    };
  } else {
    return null;
  }
}
