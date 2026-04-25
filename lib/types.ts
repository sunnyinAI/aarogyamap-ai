export interface FacilityRecord {
  id: string;
  name: string;
  state: string;
  district: string;
  pinCode: string;
  latitude?: number;
  longitude?: number;
  facilityType: string;
  ownership?: string;
  notes: string;
  equipmentLog?: string;
  staffNotes?: string;
  availabilityText?: string;
  servicesText?: string;
}

export interface CapabilityEvidence {
  capability: string;
  status: "present" | "absent" | "uncertain";
  confidence: number;
  evidence: string;
  sourceField: string;
}

export interface TrustScore {
  score: number;
  level: "High" | "Medium" | "Low";
  warnings: string[];
  contradictions: string[];
  positiveEvidence: string[];
  explanation: string;
}

export interface EvidenceStep {
  step: string;
  status: "success" | "warning" | "info" | "error";
  detail: string;
  evidence?: string;
}

export interface SearchResult {
  facility: FacilityRecord;
  extractedCapabilities: CapabilityEvidence[];
  matchedCapabilities: string[];
  missingCapabilities: string[];
  trust: TrustScore;
  rankScore: number;
  evidenceTrail: EvidenceStep[];
}

export interface ParsedQuery {
  rawQuery: string;
  requestedCapabilities: string[];
  locationHints: {
    state?: string;
    district?: string;
    pinCode?: string;
    isRural?: boolean;
  };
  urgency: "emergency" | "routine" | "unknown";
  negativeConstraints: string[];
  trustPreference: "high" | "any";
  specialistRequired: string[];
  intentSummary: string;
}

export interface DesertRegion {
  state: string;
  district: string;
  riskLevel: "high" | "medium" | "low";
  missingCapabilities: string[];
  facilityCount: number;
  population?: number;
  insights: string[];
}

export interface DesertSummary {
  totalFacilities: number;
  highRiskDistricts: number;
  criticalDeserts: string[];
  capabilityCoverage: CapabilityCoverage[];
  regions: DesertRegion[];
}

export interface CapabilityCoverage {
  capability: string;
  coveredCount: number;
  totalFacilities: number;
  coveragePercent: number;
  desertDistricts: string[];
}

export interface TavilySource {
  title: string;
  url: string;
  snippet: string;
}

export interface VerificationResult {
  verified: boolean;
  sources: TavilySource[];
  note: string;
}

export interface SearchFilters {
  state?: string;
  district?: string;
  minTrustScore?: number;
}

export interface SearchRequest {
  query: string;
  filters?: SearchFilters;
}

export interface SearchResponse {
  parsedQuery: ParsedQuery;
  results: SearchResult[];
  desertInsights: Partial<DesertSummary>;
}
