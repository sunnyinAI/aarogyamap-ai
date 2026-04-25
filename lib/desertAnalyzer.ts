import { FacilityRecord, DesertSummary, DesertRegion, CapabilityCoverage } from "./types";
import { extractCapabilities, getPresentCapabilities } from "./capabilityExtractor";
import SAMPLE_FACILITIES from "./sampleData";

const CRITICAL_CAPABILITIES = [
  "ICU",
  "oxygen support",
  "emergency surgery",
  "dialysis",
  "oncology",
  "trauma care",
  "neonatal care",
  "blood bank",
  "ventilator",
];

interface FacilityAnalysis {
  facility: FacilityRecord;
  presentCaps: string[];
}

function analyzeFacilities(facilities: FacilityRecord[]): FacilityAnalysis[] {
  return facilities.map((f) => ({
    facility: f,
    presentCaps: getPresentCapabilities(extractCapabilities(f)),
  }));
}

function groupByDistrict(
  analyses: FacilityAnalysis[]
): Map<string, FacilityAnalysis[]> {
  const map = new Map<string, FacilityAnalysis[]>();
  for (const a of analyses) {
    const key = `${a.facility.state}::${a.facility.district}`;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(a);
  }
  return map;
}

export function analyzeDeserts(
  facilities: FacilityRecord[] = SAMPLE_FACILITIES
): DesertSummary {
  const analyses = analyzeFacilities(facilities);
  const byDistrict = groupByDistrict(analyses);

  const regions: DesertRegion[] = [];
  const capabilityCount: Record<string, number> = {};
  const capabilityDeserts: Record<string, string[]> = {};

  for (const cap of CRITICAL_CAPABILITIES) {
    capabilityCount[cap] = 0;
    capabilityDeserts[cap] = [];
  }

  for (const [key, districtFacilities] of byDistrict) {
    const [state, district] = key.split("::");
    const allCapsInDistrict = new Set<string>();

    for (const { presentCaps } of districtFacilities) {
      for (const cap of presentCaps) {
        allCapsInDistrict.add(cap);
      }
    }

    const missingCritical: string[] = [];
    for (const cap of CRITICAL_CAPABILITIES) {
      if (allCapsInDistrict.has(cap)) {
        capabilityCount[cap]++;
      } else {
        missingCritical.push(cap);
        capabilityDeserts[cap].push(district);
      }
    }

    const riskLevel: DesertRegion["riskLevel"] =
      missingCritical.length >= 5
        ? "high"
        : missingCritical.length >= 3
        ? "medium"
        : "low";

    const insights: string[] = [];
    if (missingCritical.includes("dialysis")) {
      insights.push(`No dialysis access in ${district} — CKD patients at risk`);
    }
    if (missingCritical.includes("oncology")) {
      insights.push(`Oncology desert — cancer patients must travel for treatment`);
    }
    if (missingCritical.includes("neonatal care")) {
      insights.push(`No NICU/neonatal care — neonatal emergencies are critical risk`);
    }
    if (missingCritical.includes("ICU")) {
      insights.push(`No confirmed ICU — critical care unavailable locally`);
    }
    if (missingCritical.includes("emergency surgery")) {
      insights.push(`Emergency surgery gap — surgical emergencies require long-distance transfer`);
    }

    regions.push({
      state,
      district,
      riskLevel,
      missingCapabilities: missingCritical,
      facilityCount: districtFacilities.length,
      insights,
    });
  }

  const capabilityCoverage: CapabilityCoverage[] = CRITICAL_CAPABILITIES.map((cap) => ({
    capability: cap,
    coveredCount: capabilityCount[cap],
    totalFacilities: byDistrict.size,
    coveragePercent: Math.round((capabilityCount[cap] / Math.max(byDistrict.size, 1)) * 100),
    desertDistricts: capabilityDeserts[cap],
  }));

  const highRiskDistricts = regions.filter((r) => r.riskLevel === "high");
  const criticalDeserts: string[] = [];

  if (capabilityDeserts["dialysis"].length > 0) {
    criticalDeserts.push(
      `Dialysis desert: ${capabilityDeserts["dialysis"].length} districts without confirmed dialysis access`
    );
  }
  if (capabilityDeserts["oncology"].length > 0) {
    criticalDeserts.push(
      `Oncology desert: ${capabilityDeserts["oncology"].length} districts without cancer care`
    );
  }
  if (capabilityDeserts["neonatal care"].length > 0) {
    criticalDeserts.push(
      `Neonatal desert: ${capabilityDeserts["neonatal care"].length} districts without NICU access`
    );
  }

  return {
    totalFacilities: facilities.length,
    highRiskDistricts: highRiskDistricts.length,
    criticalDeserts,
    capabilityCoverage,
    regions: regions.sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.riskLevel] - order[b.riskLevel];
    }),
  };
}
