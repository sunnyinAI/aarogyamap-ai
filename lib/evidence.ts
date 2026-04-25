import { EvidenceStep, CapabilityEvidence, TrustScore, ParsedQuery } from "./types";

export function buildEvidenceTrail(
  parsedQuery: ParsedQuery,
  facilityName: string,
  capabilities: CapabilityEvidence[],
  trust: TrustScore,
  matchedCapabilities: string[],
  missingCapabilities: string[]
): EvidenceStep[] {
  const steps: EvidenceStep[] = [];

  // Step 1: Query parsing
  steps.push({
    step: "Query Interpretation",
    status: "info",
    detail: `Parsed intent: "${parsedQuery.intentSummary}"`,
    evidence: `Detected capabilities: [${parsedQuery.requestedCapabilities.join(", ")}] | Location: ${parsedQuery.locationHints.state ?? "any"} ${parsedQuery.locationHints.district ? "/ " + parsedQuery.locationHints.district : ""} | Urgency: ${parsedQuery.urgency}`,
  });

  // Step 2: Record retrieval
  steps.push({
    step: "Facility Record Retrieved",
    status: "info",
    detail: `Processing facility: ${facilityName}`,
    evidence: `Facility records loaded from local dataset. ${capabilities.length} capability fields analyzed across notes, equipment log, staff notes, and service text.`,
  });

  // Step 3: Capability extraction
  const presentCaps = capabilities.filter((c) => c.status === "present");
  const absentCaps = capabilities.filter((c) => c.status === "absent");
  const uncertainCaps = capabilities.filter((c) => c.status === "uncertain");

  steps.push({
    step: "Capability Extraction",
    status: presentCaps.length >= 3 ? "success" : "warning",
    detail: `Extracted ${presentCaps.length} confirmed, ${absentCaps.length} absent, ${uncertainCaps.length} uncertain capabilities`,
    evidence:
      presentCaps.length > 0
        ? `Confirmed: ${presentCaps
            .slice(0, 4)
            .map((c) => c.capability)
            .join(", ")}${presentCaps.length > 4 ? "..." : ""}`
        : "No capabilities confirmed with high confidence",
  });

  // Step 4: Match analysis
  if (matchedCapabilities.length > 0) {
    steps.push({
      step: "Query Match Analysis",
      status: "success",
      detail: `${matchedCapabilities.length}/${parsedQuery.requestedCapabilities.length} requested capabilities matched`,
      evidence: `Matched: [${matchedCapabilities.join(", ")}]`,
    });
  }

  if (missingCapabilities.length > 0) {
    steps.push({
      step: "Missing Capability Alert",
      status: "warning",
      detail: `${missingCapabilities.length} requested capabilities not confirmed`,
      evidence: `Missing: [${missingCapabilities.join(", ")}] — These capabilities were requested but not verified in facility records`,
    });
  }

  // Step 5: Contradiction check
  if (trust.contradictions.length > 0) {
    steps.push({
      step: "Contradiction Detector",
      status: "error",
      detail: `${trust.contradictions.length} data contradiction(s) detected`,
      evidence: trust.contradictions[0],
    });
  } else {
    steps.push({
      step: "Contradiction Detector",
      status: "success",
      detail: "No critical contradictions detected in facility records",
      evidence: "Capabilities appear internally consistent",
    });
  }

  // Step 6: Trust computation
  steps.push({
    step: "Trust Score Computation",
    status:
      trust.level === "High"
        ? "success"
        : trust.level === "Medium"
        ? "warning"
        : "error",
    detail: `Trust score: ${trust.score}/100 — Level: ${trust.level}`,
    evidence: trust.explanation,
  });

  // Step 7: Recommendation
  const recommendation = generateRecommendation(
    trust,
    matchedCapabilities,
    missingCapabilities,
    parsedQuery
  );
  steps.push({
    step: "Recommendation Generated",
    status: trust.score >= 70 ? "success" : "warning",
    detail: recommendation.summary,
    evidence: recommendation.detail,
  });

  return steps;
}

function generateRecommendation(
  trust: TrustScore,
  matched: string[],
  missing: string[],
  query: ParsedQuery
): { summary: string; detail: string } {
  if (trust.score >= 75 && missing.length === 0) {
    return {
      summary: "Recommended — High confidence, all requested capabilities confirmed",
      detail:
        "This facility meets all requested criteria with strong evidence quality. Safe for referral or planning.",
    };
  }

  if (trust.score >= 60 && missing.length <= 1) {
    return {
      summary: "Conditionally recommended — Most capabilities confirmed",
      detail: `Verify ${missing.length > 0 ? missing.join(", ") : "minor data gaps"} before referral. Core capabilities appear reliable.`,
    };
  }

  if (trust.contradictions.length > 0) {
    return {
      summary: "Caution — Critical contradictions detected",
      detail: `${trust.contradictions[0]} — Do not rely on this record without direct phone/visit verification.`,
    };
  }

  if (query.urgency === "emergency" && trust.score < 50) {
    return {
      summary: "Not recommended for emergency — Low trust score",
      detail:
        "For emergency care, seek a facility with higher trust score. This record has data quality issues that cannot be resolved without direct contact.",
    };
  }

  return {
    summary: "Requires verification — Data quality insufficient",
    detail:
      "Contact facility directly before referral. Multiple capability claims lack supporting evidence.",
  };
}
