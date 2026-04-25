import { ParsedQuery } from "./types";

const INDIAN_STATES: Record<string, string> = {
  bihar: "Bihar",
  "uttar pradesh": "Uttar Pradesh",
  up: "Uttar Pradesh",
  maharashtra: "Maharashtra",
  "tamil nadu": "Tamil Nadu",
  tn: "Tamil Nadu",
  assam: "Assam",
  rajasthan: "Rajasthan",
  delhi: "Delhi",
  karnataka: "Karnataka",
  "west bengal": "West Bengal",
  wb: "West Bengal",
  odisha: "Odisha",
  "madhya pradesh": "Madhya Pradesh",
  mp: "Madhya Pradesh",
  gujarat: "Gujarat",
  kerala: "Kerala",
  punjab: "Punjab",
  haryana: "Haryana",
  jharkhand: "Jharkhand",
  chhattisgarh: "Chhattisgarh",
  uttarakhand: "Uttarakhand",
  himachal: "Himachal Pradesh",
  goa: "Goa",
};

const INDIAN_CITIES: Record<string, { state: string; district: string }> = {
  patna: { state: "Bihar", district: "Patna" },
  gaya: { state: "Bihar", district: "Gaya" },
  muzaffarpur: { state: "Bihar", district: "Muzaffarpur" },
  lucknow: { state: "Uttar Pradesh", district: "Lucknow" },
  varanasi: { state: "Uttar Pradesh", district: "Varanasi" },
  gorakhpur: { state: "Uttar Pradesh", district: "Gorakhpur" },
  agra: { state: "Uttar Pradesh", district: "Agra" },
  mumbai: { state: "Maharashtra", district: "Mumbai" },
  nagpur: { state: "Maharashtra", district: "Nagpur" },
  aurangabad: { state: "Maharashtra", district: "Aurangabad" },
  pune: { state: "Maharashtra", district: "Pune" },
  chennai: { state: "Tamil Nadu", district: "Chennai" },
  madurai: { state: "Tamil Nadu", district: "Madurai" },
  coimbatore: { state: "Tamil Nadu", district: "Coimbatore" },
  guwahati: { state: "Assam", district: "Kamrup" },
  jaipur: { state: "Rajasthan", district: "Jaipur" },
  udaipur: { state: "Rajasthan", district: "Udaipur" },
  bikaner: { state: "Rajasthan", district: "Bikaner" },
  barmer: { state: "Rajasthan", district: "Barmer" },
  bengaluru: { state: "Karnataka", district: "Bengaluru Urban" },
  bangalore: { state: "Karnataka", district: "Bengaluru Urban" },
  kolkata: { state: "West Bengal", district: "Kolkata" },
  bhubaneswar: { state: "Odisha", district: "Khordha" },
  sambalpur: { state: "Odisha", district: "Sambalpur" },
  delhi: { state: "Delhi", district: "Delhi" },
};

const CAPABILITY_KEYWORDS: Record<string, string[]> = {
  ICU: ["icu", "intensive care", "critical care"],
  "oxygen support": ["oxygen", "o2", "oxygen support"],
  ventilator: ["ventilator", "ventilation"],
  "neonatal care": ["neonatal", "nicu", "newborn", "incubator"],
  dialysis: ["dialysis", "hemodialysis", "kidney care"],
  oncology: ["oncology", "cancer", "chemotherapy", "chemo", "radiotherapy"],
  "trauma care": ["trauma", "accident", "polytrauma"],
  "emergency surgery": ["emergency surgery", "surgical emergency"],
  appendectomy: ["appendectomy", "appendix", "appendicitis"],
  "operation theatre": ["operation theatre", "ot", "operating room"],
  "blood bank": ["blood bank", "blood storage"],
  ambulance: ["ambulance", "emergency vehicle"],
  "CT scan": ["ct scan", "ct", "computed tomography"],
  MRI: ["mri", "magnetic resonance"],
  cardiology: ["cardiac", "cardiology", "heart"],
  anesthesiologist: ["anesthesiologist", "anesthesia"],
  surgeon: ["surgeon", "surgical"],
  "maternity care": ["maternity", "obstetric", "delivery"],
  "pediatric care": ["pediatric", "children", "child"],
  "24/7 availability": ["24/7", "round the clock", "always open"],
};

export function parseQuery(rawQuery: string): ParsedQuery {
  const lower = rawQuery.toLowerCase();

  // Location detection
  const locationHints: ParsedQuery["locationHints"] = {};

  for (const [key, state] of Object.entries(INDIAN_STATES)) {
    if (lower.includes(key)) {
      locationHints.state = state;
      break;
    }
  }

  for (const [city, loc] of Object.entries(INDIAN_CITIES)) {
    if (lower.includes(city)) {
      locationHints.district = loc.district;
      if (!locationHints.state) locationHints.state = loc.state;
      break;
    }
  }

  // Rural hint
  if (
    lower.includes("rural") ||
    lower.includes("village") ||
    lower.includes("remote") ||
    lower.includes("block")
  ) {
    locationHints.isRural = true;
  }

  // PIN code detection
  const pinMatch = rawQuery.match(/\b\d{6}\b/);
  if (pinMatch) {
    locationHints.pinCode = pinMatch[0];
  }

  // Capability detection
  const requestedCapabilities: string[] = [];
  for (const [capability, keywords] of Object.entries(CAPABILITY_KEYWORDS)) {
    for (const kw of keywords) {
      if (lower.includes(kw)) {
        if (!requestedCapabilities.includes(capability)) {
          requestedCapabilities.push(capability);
        }
        break;
      }
    }
  }

  // Urgency
  let urgency: ParsedQuery["urgency"] = "unknown";
  if (
    lower.includes("emergency") ||
    lower.includes("urgent") ||
    lower.includes("critical") ||
    lower.includes("immediate")
  ) {
    urgency = "emergency";
  } else if (
    lower.includes("routine") ||
    lower.includes("elective") ||
    lower.includes("scheduled")
  ) {
    urgency = "routine";
  }

  // Negative constraints
  const negativeConstraints: string[] = [];
  if (
    lower.includes("no missing") ||
    lower.includes("complete records") ||
    lower.includes("verified data")
  ) {
    negativeConstraints.push("incomplete records");
  }
  if (
    lower.includes("not suspicious") ||
    lower.includes("trusted only") ||
    lower.includes("reliable")
  ) {
    negativeConstraints.push("suspicious data");
  }
  if (lower.includes("no contradiction")) {
    negativeConstraints.push("contradictions");
  }
  if (lower.includes("claim") && lower.includes("no ")) {
    negativeConstraints.push("unverified claims");
  }

  // Trust preference
  const trustPreference: ParsedQuery["trustPreference"] =
    lower.includes("high trust") ||
    lower.includes("trusted") ||
    lower.includes("verified") ||
    lower.includes("reliable")
      ? "high"
      : "any";

  // Specialist detection
  const specialistRequired: string[] = [];
  if (lower.includes("anesthesiologist") || lower.includes("anesthesia")) {
    specialistRequired.push("anesthesiologist");
  }
  if (lower.includes("nephrologist") || lower.includes("kidney specialist")) {
    specialistRequired.push("nephrologist");
  }
  if (lower.includes("oncologist") || lower.includes("cancer specialist")) {
    specialistRequired.push("oncologist");
  }
  if (lower.includes("cardiologist") || lower.includes("heart specialist")) {
    specialistRequired.push("cardiologist");
  }
  if (lower.includes("neonatologist") || lower.includes("newborn specialist")) {
    specialistRequired.push("neonatologist");
  }

  // Desert query detection
  if (lower.includes("desert") || lower.includes("gap") || lower.includes("scarcity")) {
    if (!requestedCapabilities.includes("oncology") && lower.includes("oncol")) {
      requestedCapabilities.push("oncology");
    }
    if (!requestedCapabilities.includes("dialysis") && lower.includes("dialysis")) {
      requestedCapabilities.push("dialysis");
    }
  }

  const intentSummary = buildIntentSummary(
    requestedCapabilities,
    locationHints,
    urgency,
    trustPreference,
    negativeConstraints
  );

  return {
    rawQuery,
    requestedCapabilities,
    locationHints,
    urgency,
    negativeConstraints,
    trustPreference,
    specialistRequired,
    intentSummary,
  };
}

function buildIntentSummary(
  capabilities: string[],
  location: ParsedQuery["locationHints"],
  urgency: string,
  trust: string,
  negative: string[]
): string {
  const parts: string[] = [];

  if (urgency === "emergency") parts.push("Emergency");
  if (capabilities.length > 0) {
    parts.push(`facility with ${capabilities.slice(0, 3).join(", ")}`);
    if (capabilities.length > 3) parts.push(`and ${capabilities.length - 3} more`);
  } else {
    parts.push("healthcare facility");
  }

  if (location.district) parts.push(`in ${location.district}`);
  else if (location.state) parts.push(`in ${location.state}`);

  if (location.isRural) parts.push("(rural area)");
  if (trust === "high") parts.push("with high trust score");
  if (negative.length > 0) parts.push(`excluding ${negative.join(", ")}`);

  return parts.join(" ");
}
