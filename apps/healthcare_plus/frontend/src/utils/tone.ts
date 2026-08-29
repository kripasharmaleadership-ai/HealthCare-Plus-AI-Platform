export type Tone = "success" | "warning" | "error";

// For values where HIGHER is WORSE (a risk/probability): success -> warning -> error as it climbs.
export function toneForRatio(ratio: number): Tone {
  if (ratio < 0.4) return "success";
  if (ratio < 0.7) return "warning";
  return "error";
}

// For values where HIGHER is BETTER (a quality/confidence score): the inverse of toneForRatio.
export function toneForGoodness(ratio: number): Tone {
  if (ratio >= 0.7) return "success";
  if (ratio >= 0.4) return "warning";
  return "error";
}

export function toneForRiskLevel(level: "LOW" | "MEDIUM" | "HIGH"): Tone {
  if (level === "LOW") return "success";
  if (level === "MEDIUM") return "warning";
  return "error";
}
