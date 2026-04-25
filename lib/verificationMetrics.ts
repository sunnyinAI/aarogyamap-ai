import SAMPLE_FACILITIES from "./sampleData";
import { extractCapabilities } from "./capabilityExtractor";
import { computeTrustScore } from "./trustScorer";
import { validateMedicalRules } from "./medicalRuleValidator";
import { FacilityRecord } from "./types";

export interface VerificationBenchmarkMetrics {
  recordsProcessed: number;
  capabilitiesExtracted: number;
  suspiciousClaimsFlagged: number;
  surgeryClaimsWithoutAnesthesiologist: number;
  icuClaimsNeedingAudit: number;
  highConfidenceRecommendations: number;
}

export function getVerificationBenchmarkMetrics(
  facilities: FacilityRecord[] = SAMPLE_FACILITIES
): VerificationBenchmarkMetrics {
  let capabilitiesExtracted = 0;
  let suspiciousClaimsFlagged = 0;
  let surgeryClaimsWithoutAnesthesiologist = 0;
  let icuClaimsNeedingAudit = 0;
  let highConfidenceRecommendations = 0;

  for (const facility of facilities) {
    const caps = extractCapabilities(facility);
    capabilitiesExtracted += caps.filter((c) => c.status !== "uncertain").length;
    const trust = computeTrustScore(caps, facility.notes, facility.staffNotes, facility.equipmentLog);
    const ruleValidation = validateMedicalRules(caps, facility);
    suspiciousClaimsFlagged += ruleValidation.flaggedCount;

    const surgery = caps.find((c) => c.capability === "emergency surgery");
    const anesth = caps.find((c) => c.capability === "anesthesiologist");
    if (surgery?.status === "present" && anesth?.status !== "present") {
      surgeryClaimsWithoutAnesthesiologist += 1;
    }

    const icu = caps.find((c) => c.capability === "ICU");
    const oxygen = caps.find((c) => c.capability === "oxygen support");
    const nurse = caps.find((c) => c.capability === "nurse availability");
    if (
      icu?.status === "present" &&
      (oxygen?.status !== "present" || nurse?.status !== "present")
    ) {
      icuClaimsNeedingAudit += 1;
    }

    if (trust.score >= 75 && ruleValidation.flaggedCount === 0) {
      highConfidenceRecommendations += 1;
    }
  }

  return {
    recordsProcessed: facilities.length,
    capabilitiesExtracted,
    suspiciousClaimsFlagged,
    surgeryClaimsWithoutAnesthesiologist,
    icuClaimsNeedingAudit,
    highConfidenceRecommendations,
  };
}
