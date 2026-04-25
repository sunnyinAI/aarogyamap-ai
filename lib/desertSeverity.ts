import SAMPLE_FACILITIES from "./sampleData";
import { analyzeDeserts } from "./desertAnalyzer";
import { extractCapabilities } from "./capabilityExtractor";
import { computeTrustScore } from "./trustScorer";

export interface DesertSeverityRegion {
  state: string;
  district: string;
  severity: number;
  missingCritical: number;
  lowTrustDensity: number;
  contradictionDensity: number;
}

export function getTopDesertSeverityRegions(limit = 5): DesertSeverityRegion[] {
  const summary = analyzeDeserts(SAMPLE_FACILITIES);
  const districtMap = new Map<string, typeof SAMPLE_FACILITIES>();

  for (const facility of SAMPLE_FACILITIES) {
    const key = `${facility.state}::${facility.district}`;
    const list = districtMap.get(key) ?? [];
    list.push(facility);
    districtMap.set(key, list);
  }

  const regions = summary.regions.map((region) => {
    const key = `${region.state}::${region.district}`;
    const facilities = districtMap.get(key) ?? [];
    let lowTrustCount = 0;
    let contradictionCount = 0;

    for (const facility of facilities) {
      const caps = extractCapabilities(facility);
      const trust = computeTrustScore(caps, facility.notes, facility.staffNotes, facility.equipmentLog);
      if (trust.score < 55) lowTrustCount += 1;
      if (trust.contradictions.length > 0) contradictionCount += 1;
    }

    const denominator = Math.max(1, facilities.length);
    const lowTrustDensity = Math.round((lowTrustCount / denominator) * 10);
    const contradictionDensity = Math.round((contradictionCount / denominator) * 10);
    const missingCritical = region.missingCapabilities.length;
    const severity = missingCritical + lowTrustDensity + contradictionDensity;

    return {
      state: region.state,
      district: region.district,
      severity,
      missingCritical,
      lowTrustDensity,
      contradictionDensity,
    };
  });

  return regions.sort((a, b) => b.severity - a.severity).slice(0, limit);
}
