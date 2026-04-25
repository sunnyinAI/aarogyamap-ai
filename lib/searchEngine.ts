import { FacilityRecord, SearchResult, ParsedQuery, SearchFilters } from "./types";
import { extractCapabilities, getPresentCapabilities } from "./capabilityExtractor";
import { computeTrustScore } from "./trustScorer";
import { buildEvidenceTrail } from "./evidence";
import {
  applyRuleValidationToTrust,
  buildConfidencePanel,
  buildVerificationTrace,
  computeReferralDecision,
  validateMedicalRules,
} from "./medicalRuleValidator";
import SAMPLE_FACILITIES from "./sampleData";

let facilityStore: FacilityRecord[] = [...SAMPLE_FACILITIES];

export function loadFacilities(facilities: FacilityRecord[]) {
  facilityStore = facilities;
}

export function addFacilities(facilities: FacilityRecord[]) {
  const existingIds = new Set(facilityStore.map((f) => f.id));
  const newFacilities = facilities.filter((f) => !existingIds.has(f.id));
  facilityStore = [...facilityStore, ...newFacilities];
}

export function getFacilityStore(): FacilityRecord[] {
  return facilityStore;
}

function locationScore(facility: FacilityRecord, query: ParsedQuery): number {
  let score = 0;
  const { locationHints } = query;

  if (
    locationHints.state &&
    facility.state.toLowerCase() === locationHints.state.toLowerCase()
  ) {
    score += 30;
  }

  if (
    locationHints.district &&
    facility.district.toLowerCase().includes(locationHints.district.toLowerCase())
  ) {
    score += 40;
  }

  if (locationHints.pinCode && facility.pinCode === locationHints.pinCode) {
    score += 50;
  }

  return score;
}

function capabilityScore(
  presentCaps: string[],
  requestedCaps: string[]
): { score: number; matched: string[]; missing: string[] } {
  if (requestedCaps.length === 0) {
    return { score: 30, matched: [], missing: [] };
  }

  const matched: string[] = [];
  const missing: string[] = [];

  for (const req of requestedCaps) {
    const found = presentCaps.some(
      (p) =>
        p.toLowerCase() === req.toLowerCase() ||
        p.toLowerCase().includes(req.toLowerCase()) ||
        req.toLowerCase().includes(p.toLowerCase())
    );
    if (found) {
      matched.push(req);
    } else {
      missing.push(req);
    }
  }

  const matchRatio = matched.length / requestedCaps.length;
  return {
    score: Math.round(matchRatio * 60),
    matched,
    missing,
  };
}

export function search(
  query: ParsedQuery,
  filters?: SearchFilters,
  limit = 10
): SearchResult[] {
  let facilities = [...facilityStore];

  // Apply filters
  if (filters?.state) {
    facilities = facilities.filter((f) =>
      f.state.toLowerCase().includes(filters.state!.toLowerCase())
    );
  }
  if (filters?.district) {
    facilities = facilities.filter((f) =>
      f.district.toLowerCase().includes(filters.district!.toLowerCase())
    );
  }

  const results: SearchResult[] = [];

  for (const facility of facilities) {
    const extractedCapabilities = extractCapabilities(facility);
    const presentCaps = getPresentCapabilities(extractedCapabilities);
    const baseTrust = computeTrustScore(
      extractedCapabilities,
      facility.notes,
      facility.staffNotes,
      facility.equipmentLog
    );
    const ruleValidation = validateMedicalRules(extractedCapabilities, facility);
    const trust = applyRuleValidationToTrust(baseTrust, ruleValidation);

    if (filters?.minTrustScore && trust.score < filters.minTrustScore) {
      continue;
    }

    const { score: capScore, matched, missing } = capabilityScore(
      presentCaps,
      query.requestedCapabilities
    );

    const locScore = locationScore(facility, query);
    const trustBoost = trust.level === "High" ? 20 : trust.level === "Medium" ? 10 : 0;
    const trustPreferenceBoost = query.trustPreference === "high" && trust.level === "High" ? 15 : 0;

    // Penalize contradictions for ranking
    const contradictionPenalty = trust.contradictions.length * 8;

    let rankScore =
      capScore +
      locScore +
      trustBoost +
      trustPreferenceBoost -
      contradictionPenalty;

    // Boost if no missing capabilities
    if (missing.length === 0 && query.requestedCapabilities.length > 0) {
      rankScore += 20;
    }

    rankScore = Math.max(0, Math.min(200, rankScore));

    const evidenceTrail = buildEvidenceTrail(
      query,
      facility.name,
      extractedCapabilities,
      trust,
      matched,
      missing
    );
    const referralDecision = computeReferralDecision({
      trust,
      missingCapabilities: missing,
      validation: ruleValidation,
      requestedCapabilities: query.requestedCapabilities,
    });
    const confidencePanel = buildConfidencePanel({
      caps: extractedCapabilities,
      trust,
      validation: ruleValidation,
    });
    const verificationTrace = buildVerificationTrace({
      validation: ruleValidation,
      trust,
      decision: referralDecision,
    });

    results.push({
      facility,
      extractedCapabilities,
      matchedCapabilities: matched,
      missingCapabilities: missing,
      trust,
      rankScore,
      evidenceTrail,
      referralDecision,
      confidencePanel,
      ruleValidation,
      verificationTrace,
    });
  }

  // Sort by rank score descending
  results.sort((a, b) => b.rankScore - a.rankScore);

  // If no location specified, show top results by capability match + trust
  return results.slice(0, limit);
}
