import { CapabilityEvidence, TrustScore } from "./types";

function getCapStatus(
  caps: CapabilityEvidence[],
  name: string
): "present" | "absent" | "uncertain" {
  const cap = caps.find((c) => c.capability === name);
  return cap?.status ?? "uncertain";
}

function isPresent(caps: CapabilityEvidence[], name: string): boolean {
  const cap = caps.find((c) => c.capability === name);
  return cap?.status === "present" && (cap.confidence ?? 0) > 0.5;
}

function isAbsent(caps: CapabilityEvidence[], name: string): boolean {
  const cap = caps.find((c) => c.capability === name);
  return cap?.status === "absent";
}

function getEvidence(caps: CapabilityEvidence[], name: string): string {
  const cap = caps.find((c) => c.capability === name);
  return cap?.evidence ?? "";
}

function extractNurseCount(text: string): number | null {
  const match = text.match(/nurses?\s*[:=]\s*(\d+)/i);
  if (!match) return null;
  return Number.parseInt(match[1], 10);
}

function parseLastUpdatedDate(text: string): Date | null {
  const match = text.match(/last[\s_-]*updated\s*[:=]\s*(\d{4}-\d{2}-\d{2})/i);
  if (!match) return null;
  const parsed = new Date(match[1]);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function computeTrustScore(
  caps: CapabilityEvidence[],
  facilityNotes: string,
  staffNotes?: string,
  equipmentLog?: string
): TrustScore {
  let score = 70;
  const warnings: string[] = [];
  const contradictions: string[] = [];
  const positiveEvidence: string[] = [];
  const rawText = [facilityNotes, staffNotes, equipmentLog].filter(Boolean).join(" ");
  const allText = rawText.toLowerCase();

  // Positive adjustments
  const highConfidencePresent = caps.filter(
    (c) => c.status === "present" && c.confidence > 0.8
  );
  if (highConfidencePresent.length >= 3) {
    score += 10;
    positiveEvidence.push(
      `${highConfidencePresent.length} capabilities verified with high confidence evidence`
    );
  }

  if (isPresent(caps, "oxygen support") && isPresent(caps, "ICU")) {
    score += 5;
    positiveEvidence.push("ICU supported by confirmed oxygen supply");
  }

  if (isPresent(caps, "24/7 availability") && isPresent(caps, "emergency surgery")) {
    score += 5;
    positiveEvidence.push("24/7 availability confirmed with emergency surgery");
  }

  if (isPresent(caps, "anesthesiologist") && isPresent(caps, "surgeon") && isPresent(caps, "operation theatre")) {
    score += 5;
    positiveEvidence.push("Complete surgical team: surgeon + anesthesiologist + OT confirmed");
  }

  if (isPresent(caps, "nurse availability") && isPresent(caps, "physician")) {
    score += 3;
    positiveEvidence.push("Core medical staff (physician + nursing) confirmed");
  }

  // Contradiction checks — Surgery without support
  if (
    (isPresent(caps, "emergency surgery") || isPresent(caps, "appendectomy")) &&
    (isAbsent(caps, "anesthesiologist") || !isPresent(caps, "anesthesiologist"))
  ) {
    score -= 25;
    contradictions.push(
      "CRITICAL: Advanced surgery claimed but no anesthesiologist evidence found"
    );
    warnings.push(
      "Surgery without anesthesiologist is unsafe — verify before referral"
    );
  }

  if (
    (isPresent(caps, "emergency surgery") || isPresent(caps, "appendectomy")) &&
    !isPresent(caps, "operation theatre")
  ) {
    score -= 15;
    contradictions.push(
      "Surgery claimed but no functional operation theatre confirmed"
    );
  }

  // OT claimed but no anesthesiologist (even without emergency surgery claim)
  if (
    isPresent(caps, "operation theatre") &&
    isAbsent(caps, "anesthesiologist") &&
    !isPresent(caps, "emergency surgery")
  ) {
    score -= 15;
    contradictions.push(
      "Operation theatre listed but no anesthesiologist confirmed — surgical safety concern"
    );
  }

  // ICU without support
  if (
    isPresent(caps, "ICU") &&
    !isPresent(caps, "oxygen support") &&
    !isPresent(caps, "ventilator")
  ) {
    score -= 20;
    contradictions.push(
      "ICU listed but no oxygen or ventilator support confirmed — ICU claim unreliable"
    );
    warnings.push("ICU without oxygen/ventilator is a critical data contradiction");
  }

  if (isPresent(caps, "ICU") && !isPresent(caps, "nurse availability")) {
    score -= 8;
    warnings.push("ICU listed but nursing staff availability unconfirmed");
  }

  const nurseCount = extractNurseCount(rawText);
  if (isPresent(caps, "ICU") && nurseCount === 0) {
    score -= 14;
    contradictions.push(
      "ICU capability claimed but nurse_count is 0 in staffing records"
    );
  }

  // NICU without pediatric support
  if (
    isPresent(caps, "neonatal care") &&
    !isPresent(caps, "pediatric care") &&
    !isPresent(caps, "oxygen support")
  ) {
    score -= 15;
    contradictions.push(
      "NICU/neonatal care claimed but no pediatric specialist or oxygen evidence"
    );
  }

  if (
    isPresent(caps, "neonatal care") &&
    (staffNotes ?? "").toLowerCase().includes("no pediatrician")
  ) {
    score -= 12;
    contradictions.push(
      "Neonatal care listed but staff notes confirm no pediatrician on staff"
    );
  }

  // Dialysis without nephrologist
  if (isPresent(caps, "dialysis") && !isPresent(caps, "physician")) {
    score -= 10;
    warnings.push("Dialysis listed but supporting medical staff unclear");
  }

  const dialysisEv = getEvidence(caps, "dialysis");
  if (
    isPresent(caps, "dialysis") &&
    (dialysisEv.toLowerCase().includes("monthly") ||
      dialysisEv.toLowerCase().includes("camp"))
  ) {
    score -= 15;
    contradictions.push(
      "Dialysis listed as permanent service but evidence suggests only monthly camp availability"
    );
    warnings.push("Dialysis may not be consistently available — confirm before referral");
  }

  // Vague claims penalty
  if (
    allText.includes("all facilities available") ||
    allText.includes("all services available") ||
    allText.includes("complete healthcare") ||
    allText.includes("all facilities")
  ) {
    score -= 10;
    warnings.push(
      "Records contain vague blanket claims (\"all facilities available\") without specific evidence"
    );
  }

  // Missing staff details
  if (!staffNotes || staffNotes.length < 20) {
    score -= 10;
    warnings.push("Staff details are missing or insufficient");
  }

  // Data staleness
  if (
    allText.includes("2019") ||
    allText.includes("2018") ||
    allText.includes("2017")
  ) {
    score -= 10;
    warnings.push("Records reference data from 2017-2019 — potentially stale");
  }

  const lastUpdated = parseLastUpdatedDate(rawText);
  if (lastUpdated) {
    const ageDays = Math.floor(
      (Date.now() - lastUpdated.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (ageDays > 365) {
      score -= 10;
      warnings.push(`Record is stale: last updated ${ageDays} days ago`);
    }
  }

  const oxygenCap = caps.find((c) => c.capability === "oxygen support");
  if (
    oxygenCap?.status === "present" &&
    (oxygenCap.confidence < 0.55 ||
      oxygenCap.evidence.toLowerCase().includes("no mention"))
  ) {
    score -= 8;
    warnings.push("Oxygen support listed but evidence quality is insufficient");
  }

  // Uncertain extractions
  const uncertainCount = caps.filter((c) => c.status === "uncertain").length;
  if (uncertainCount > 8) {
    score -= 5;
    warnings.push(
      `${uncertainCount} capabilities have uncertain status — data completeness is low`
    );
  }

  // Part-time doctors reduce reliability
  if (
    isPresent(caps, "part-time doctors") &&
    isPresent(caps, "24/7 availability")
  ) {
    score -= 8;
    contradictions.push(
      "24/7 availability claimed but doctors are documented as part-time"
    );
  }

  // Non-functional equipment
  if (
    allText.includes("non-functional") ||
    allText.includes("under repair") ||
    allText.includes("broken")
  ) {
    score -= 5;
    warnings.push("Equipment listed as non-functional or under repair in records");
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  const level: "High" | "Medium" | "Low" =
    score >= 70 ? "High" : score >= 45 ? "Medium" : "Low";

  const explanation = generateExplanation(
    score,
    level,
    warnings,
    contradictions,
    positiveEvidence
  );

  return { score, level, warnings, contradictions, positiveEvidence, explanation };
}

function generateExplanation(
  score: number,
  level: "High" | "Medium" | "Low",
  warnings: string[],
  contradictions: string[],
  positiveEvidence: string[]
): string {
  if (level === "High") {
    return `Trust score ${score}/100 — Evidence quality is strong. ${positiveEvidence[0] ?? "Multiple capabilities verified with direct evidence."}`;
  }
  if (level === "Medium") {
    const mainIssue = warnings[0] ?? contradictions[0] ?? "Some data gaps present";
    return `Trust score ${score}/100 — Moderate confidence. ${mainIssue}. Verify before critical referral.`;
  }
  return `Trust score ${score}/100 — Low confidence. ${contradictions[0] ?? warnings[0] ?? "Significant data quality issues detected."}. Do not rely on this record without direct verification.`;
}
