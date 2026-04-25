import {
  CapabilityEvidence,
  ConfidencePanel,
  FacilityRecord,
  ReferralDecision,
  RuleValidationIssue,
  RuleValidationResult,
  TrustScore,
  VerificationTraceStep,
} from "./types";

interface RuleCheck {
  label: string;
  isSatisfied: (caps: CapabilityEvidence[], context: string) => boolean;
}

const RULES: Record<string, RuleCheck[]> = {
  "emergency surgery": [
    { label: "operation theatre", isSatisfied: (caps) => isPresent(caps, "operation theatre") },
    { label: "surgeon", isSatisfied: (caps) => isPresent(caps, "surgeon") },
    { label: "anesthesiologist", isSatisfied: (caps) => isPresent(caps, "anesthesiologist") },
    { label: "oxygen support", isSatisfied: (caps) => isPresent(caps, "oxygen support") },
    { label: "emergency availability (24/7)", isSatisfied: (caps) => isPresent(caps, "24/7 availability") },
  ],
  ICU: [
    { label: "oxygen support", isSatisfied: (caps) => isPresent(caps, "oxygen support") },
    {
      label: "ventilator/monitoring",
      isSatisfied: (caps, context) =>
        isPresent(caps, "ventilator") || /\bmonitor(ing)?\b/i.test(context),
    },
    { label: "nursing staff evidence", isSatisfied: (caps) => isPresent(caps, "nurse availability") },
    {
      label: "critical care evidence",
      isSatisfied: (_caps, context) => /\bcritical care\b|\bintensive care\b/i.test(context),
    },
  ],
  dialysis: [
    {
      label: "dialysis machine evidence",
      isSatisfied: (_caps, context) => /\bdialysis machine\b|\bhemodialysis machine\b|\bhd machine\b/i.test(context),
    },
    {
      label: "technician/nephrology evidence",
      isSatisfied: (_caps, context) => /\btechnician\b|\bdialysis technician\b|\bnephrolog(y|ist)\b/i.test(context),
    },
    {
      label: "recurring availability",
      isSatisfied: (caps, context) =>
        isPresent(caps, "24/7 availability") ||
        /\bdaily\b|\bevery day\b|\bweekly\b|\bregular(ly)?\b|\bscheduled\b/i.test(context),
    },
  ],
  "neonatal care": [
    {
      label: "neonatal equipment evidence",
      isSatisfied: (_caps, context) => /\bnicu\b|\bincubator\b|\bradiant warmer\b|\bphototherapy\b|\bneonatal\b/i.test(context),
    },
    {
      label: "oxygen/incubator support",
      isSatisfied: (caps, context) => isPresent(caps, "oxygen support") || /\bincubator\b/i.test(context),
    },
    { label: "pediatric specialist evidence", isSatisfied: (caps) => isPresent(caps, "pediatric care") },
    { label: "nursing evidence", isSatisfied: (caps) => isPresent(caps, "nurse availability") },
  ],
};

function isPresent(caps: CapabilityEvidence[], name: string): boolean {
  return caps.some(
    (c) =>
      c.capability.toLowerCase() === name.toLowerCase() &&
      c.status === "present" &&
      c.confidence >= 0.5
  );
}

export function validateMedicalRules(
  caps: CapabilityEvidence[],
  facility?: FacilityRecord
): RuleValidationResult {
  const issues: RuleValidationIssue[] = [];
  const context = [
    facility?.notes,
    facility?.equipmentLog,
    facility?.staffNotes,
    facility?.availabilityText,
    facility?.servicesText,
    ...caps.map((c) => c.evidence),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  for (const [claimedCapability, checks] of Object.entries(RULES)) {
    if (!isPresent(caps, claimedCapability)) continue;
    const missingSupports = checks
      .filter((check) => !check.isSatisfied(caps, context))
      .map((check) => check.label);
    if (missingSupports.length === 0) continue;

    issues.push({
      capability: claimedCapability,
      missingSupports,
      message: `Verification gap: ${claimedCapability} claim lacks ${missingSupports.join(", ")} evidence.`,
    });
  }

  return {
    issues,
    flaggedCount: issues.length,
  };
}

export function applyRuleValidationToTrust(
  trust: TrustScore,
  validation: RuleValidationResult
): TrustScore {
  if (validation.flaggedCount === 0) return trust;

  const penalty = Math.min(20, validation.flaggedCount * 6);
  const ruleWarnings = validation.issues.map((issue) => issue.message);

  const score = Math.max(0, trust.score - penalty);
  const level: TrustScore["level"] =
    score >= 70 ? "High" : score >= 45 ? "Medium" : "Low";

  return {
    ...trust,
    score,
    level,
    warnings: [...trust.warnings, ...ruleWarnings],
    contradictions: [
      ...trust.contradictions,
      ...ruleWarnings.map(
        (msg) => `Operational contradiction flagged: ${msg}`
      ),
    ],
  };
}

export function computeReferralDecision(args: {
  trust: TrustScore;
  missingCapabilities: string[];
  validation: RuleValidationResult;
  requestedCapabilities: string[];
}): ReferralDecision {
  const { trust, missingCapabilities, validation, requestedCapabilities } = args;

  if (requestedCapabilities.length > 0 && missingCapabilities.length === requestedCapabilities.length) {
    return "Capability Desert / No Reliable Facility Found";
  }
  if (trust.score < 45 || trust.contradictions.length >= 3 || validation.flaggedCount >= 2) {
    return "Do Not Refer Without Verification";
  }
  if (trust.score >= 75 && trust.contradictions.length === 0 && missingCapabilities.length === 0) {
    return "Safe to Refer";
  }
  return "Call Before Referral";
}

export function buildConfidencePanel(args: {
  caps: CapabilityEvidence[];
  trust: TrustScore;
  validation: RuleValidationResult;
}): ConfidencePanel {
  const { caps, trust, validation } = args;
  const avgConfidence =
    caps.reduce((acc, cap) => acc + cap.confidence, 0) / Math.max(1, caps.length);
  const lower = Math.max(35, Math.round(avgConfidence * 100 - 8));
  const upper = Math.min(97, Math.round(avgConfidence * 100 + 8));

  let dataQuality: ConfidencePanel["dataQuality"] = "High";
  let reason = "Evidence is consistent across notes, staffing, and equipment signals.";

  if (validation.flaggedCount > 0 || trust.contradictions.length > 0) {
    dataQuality = "Medium";
    reason =
      validation.issues[0]?.message ??
      trust.contradictions[0] ??
      "Verification confidence reduced: some capability evidence is incomplete.";
  }
  if (trust.score < 45 || validation.flaggedCount >= 2) {
    dataQuality = "Low";
    reason =
      trust.contradictions[0] ??
      validation.issues[0]?.message ??
      "Low confidence: evidence quality is insufficient for reliable referral.";
  }

  return {
    range: `${lower}-${upper}%`,
    dataQuality,
    reason,
  };
}

export function buildVerificationTrace(args: {
  validation: RuleValidationResult;
  trust: TrustScore;
  decision: ReferralDecision;
}): VerificationTraceStep[] {
  const { validation, trust, decision } = args;
  return [
    {
      step: "Record parsed",
      detail: "Facility records normalized and input fields resolved.",
      status: "done",
    },
    {
      step: "Capabilities extracted",
      detail: "Clinical capabilities inferred from notes, staffing, and equipment.",
      status: "done",
    },
    {
      step: "Medical rule validator checked",
      detail:
        validation.flaggedCount > 0
          ? `${validation.flaggedCount} verification gap(s) detected against clinical readiness rules.`
          : "All claimed critical capabilities passed rule validation checks.",
      status: validation.flaggedCount > 0 ? "warning" : "done",
    },
    {
      step: "Contradictions flagged",
      detail:
        trust.contradictions[0] ?? "No critical contradictions flagged in current record.",
      status: trust.contradictions.length > 0 ? "warning" : "done",
    },
    {
      step: "Trust score assigned",
      detail: `Trust score ${trust.score}/100 (${trust.level}).`,
      status: trust.score < 45 ? "error" : trust.score < 70 ? "warning" : "done",
    },
    {
      step: "Referral decision generated",
      detail: decision,
      status:
        decision === "Safe to Refer"
          ? "done"
          : decision === "Call Before Referral"
          ? "warning"
          : "error",
    },
  ];
}
