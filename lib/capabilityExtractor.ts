import { FacilityRecord, CapabilityEvidence } from "./types";

const CAPABILITY_PATTERNS: Record<
  string,
  { patterns: RegExp[]; negations: RegExp[] }
> = {
  ICU: {
    patterns: [
      /\bicu\b/i,
      /intensive care unit/i,
      /critical care/i,
      /intensive care bed/i,
    ],
    negations: [/no icu/i, /icu.*not available/i, /without icu/i],
  },
  "oxygen support": {
    patterns: [
      /\boxygen\b/i,
      /o2 support/i,
      /oxygen cylinder/i,
      /oxygen pipeline/i,
      /oxygen supply/i,
      /oxygen concentrator/i,
    ],
    negations: [/no oxygen/i, /oxygen.*unavailable/i],
  },
  ventilator: {
    patterns: [
      /ventilator/i,
      /mechanical ventilation/i,
      /vent support/i,
      /life support/i,
    ],
    negations: [
      /no.*ventilator/i,
      /ventilator.*non.functional/i,
      /ventilator.*broken/i,
      /ventilators?: 0/i,
    ],
  },
  "neonatal care": {
    patterns: [
      /\bnicu\b/i,
      /neonatal/i,
      /newborn care/i,
      /incubator/i,
      /neonatal intensive/i,
      /neonate/i,
    ],
    negations: [/no nicu/i, /neonatal.*not available/i, /no incubator/i],
  },
  dialysis: {
    patterns: [
      /dialysis/i,
      /hemodialysis/i,
      /\bhd\b.*machine/i,
      /renal replacement/i,
      /\bcapd\b/i,
    ],
    negations: [/no dialysis/i, /dialysis.*unavailable/i],
  },
  oncology: {
    patterns: [
      /oncology/i,
      /cancer care/i,
      /chemotherapy/i,
      /\bchemo\b/i,
      /radiotherapy/i,
      /cancer treatment/i,
    ],
    negations: [/no oncology/i, /oncology.*not available/i],
  },
  "trauma care": {
    patterns: [
      /trauma/i,
      /trauma center/i,
      /trauma bay/i,
      /accident.*emergency/i,
      /polytrauma/i,
    ],
    negations: [/no trauma/i, /trauma.*not available/i],
  },
  "emergency surgery": {
    patterns: [
      /emergency surgery/i,
      /emergency.*operation/i,
      /emergency ot/i,
      /surgical emergency/i,
      /advanced surgery/i,
      /major surgery/i,
      /complex surgery/i,
      /\bot: \d.*major/i,
      /major.*\bot\b/i,
    ],
    negations: [
      /no emergency surgery/i,
      /emergency surgery.*not/i,
      /minor.*surgery only/i,
      /minor procedures only/i,
    ],
  },
  appendectomy: {
    patterns: [/appendectomy/i, /appendix surgery/i, /appendicitis/i],
    negations: [/no appendectomy/i],
  },
  "operation theatre": {
    patterns: [
      /operation theatre/i,
      /\bot\b.*available/i,
      /operating room/i,
      /\bot: \d/i,
      /surgical suite/i,
    ],
    negations: [/no ot/i, /no operation theatre/i, /\bot: none/i],
  },
  "blood bank": {
    patterns: [
      /blood bank/i,
      /blood storage/i,
      /blood transfusion/i,
      /\bblood bank: active/i,
    ],
    negations: [
      /no blood bank/i,
      /blood bank.*inactive/i,
      /blood bank.*not functional/i,
    ],
  },
  ambulance: {
    patterns: [
      /ambulance/i,
      /emergency vehicle/i,
      /mobile emergency/i,
      /\bambulance: \d/i,
    ],
    negations: [
      /no ambulance/i,
      /ambulance.*non.functional/i,
      /ambulance.*not functional/i,
    ],
  },
  pharmacy: {
    patterns: [/pharmacy/i, /dispensary/i, /medicine store/i, /drug store/i],
    negations: [/no pharmacy/i],
  },
  diagnostics: {
    patterns: [/diagnostic/i, /pathology/i, /investigation/i, /\blab\b/i],
    negations: [/no diagnostic/i, /no lab/i],
  },
  "X-ray": {
    patterns: [/x.ray/i, /radiograph/i, /\bxray\b/i],
    negations: [/no x.ray/i, /x.ray.*broken/i, /x.ray.*not functional/i],
  },
  "CT scan": {
    patterns: [/\bct\b.*scan/i, /computed tomography/i, /ct scan/i, /\bct: yes\b/i],
    negations: [/no ct/i, /ct.*not available/i],
  },
  MRI: {
    patterns: [/\bmri\b/i, /magnetic resonance/i],
    negations: [/no mri/i, /mri.*outsourced/i, /mri.*not available/i],
  },
  "lab testing": {
    patterns: [
      /laboratory/i,
      /\blab\b/i,
      /pathology lab/i,
      /blood test/i,
      /clinical test/i,
    ],
    negations: [/no lab/i, /no laboratory/i],
  },
  "maternity care": {
    patterns: [
      /maternity/i,
      /obstetric/i,
      /delivery/i,
      /antenatal/i,
      /postnatal/i,
      /labour ward/i,
    ],
    negations: [/no maternity/i],
  },
  "pediatric care": {
    patterns: [/pediatric/i, /paediatric/i, /child care/i, /children/i],
    negations: [/no pediatric/i],
  },
  cardiology: {
    patterns: [
      /cardiology/i,
      /cardiac/i,
      /heart/i,
      /cath lab/i,
      /echocardiograph/i,
    ],
    negations: [/no cardiac/i, /no cardiology/i],
  },
  anesthesiologist: {
    patterns: [
      /anesthesiologist/i,
      /anaesthesiologist/i,
      /anesthesia/i,
      /anaesthesia/i,
    ],
    negations: [
      /no anesthesiologist/i,
      /no.*anesthesiologist/i,
      /anesthesiologist.*not/i,
      /without anesthesiologist/i,
    ],
  },
  surgeon: {
    patterns: [
      /\bsurgeon\b/i,
      /surgical staff/i,
      /general surgeon/i,
      /orthopedic surgeon/i,
    ],
    negations: [/no surgeon/i, /no.*surgeon/i, /without surgeon/i],
  },
  physician: {
    patterns: [
      /physician/i,
      /general physician/i,
      /\bmbbs\b/i,
      /\bmd\b.*doctor/i,
    ],
    negations: [/no physician/i],
  },
  "nurse availability": {
    patterns: [
      /nursing staff/i,
      /nurses available/i,
      /nurse.*shift/i,
      /\bnurses?: \d/i,
    ],
    negations: [/no nurse/i, /no nursing staff/i],
  },
  "24/7 availability": {
    patterns: [
      /24\/7/i,
      /round the clock/i,
      /24 hours/i,
      /all.*time/i,
      /always open/i,
    ],
    negations: [/not 24\/7/i, /daytime only/i, /no overnight/i],
  },
  "part-time doctors": {
    patterns: [
      /part.time/i,
      /visiting doctor/i,
      /doctor.*days a week/i,
      /on call/i,
    ],
    negations: [/full.time doctor/i],
  },
};

function searchText(
  text: string,
  patterns: RegExp[]
): { found: boolean; match: string } {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      const start = Math.max(0, (match.index ?? 0) - 40);
      const end = Math.min(text.length, (match.index ?? 0) + match[0].length + 40);
      const snippet = "..." + text.slice(start, end) + "...";
      return { found: true, match: snippet };
    }
  }
  return { found: false, match: "" };
}

function extractFromField(
  fieldValue: string | undefined,
  fieldName: string,
  capability: string,
  patterns: RegExp[],
  negations: RegExp[]
): CapabilityEvidence | null {
  if (!fieldValue) return null;

  const negCheck = searchText(fieldValue, negations);
  if (negCheck.found) {
    return {
      capability,
      status: "absent",
      confidence: 0.8,
      evidence: negCheck.match,
      sourceField: fieldName,
    };
  }

  const posCheck = searchText(fieldValue, patterns);
  if (posCheck.found) {
    return {
      capability,
      status: "present",
      confidence: 0.75,
      evidence: posCheck.match,
      sourceField: fieldName,
    };
  }

  return null;
}

export function extractCapabilities(
  facility: FacilityRecord
): CapabilityEvidence[] {
  const results: CapabilityEvidence[] = [];
  const fields: Array<{ value: string | undefined; name: string; weight: number }> = [
    { value: facility.notes, name: "notes", weight: 1.0 },
    { value: facility.equipmentLog, name: "equipmentLog", weight: 1.1 },
    { value: facility.staffNotes, name: "staffNotes", weight: 1.0 },
    { value: facility.availabilityText, name: "availabilityText", weight: 0.9 },
    { value: facility.servicesText, name: "servicesText", weight: 0.9 },
  ];

  for (const [capability, { patterns, negations }] of Object.entries(
    CAPABILITY_PATTERNS
  )) {
    const evidenceList: CapabilityEvidence[] = [];

    for (const field of fields) {
      const ev = extractFromField(
        field.value,
        field.name,
        capability,
        patterns,
        negations
      );
      if (ev) {
        ev.confidence = Math.min(1, ev.confidence * field.weight);
        evidenceList.push(ev);
      }
    }

    if (evidenceList.length === 0) {
      results.push({
        capability,
        status: "uncertain",
        confidence: 0.3,
        evidence: "No mention found in facility records",
        sourceField: "none",
      });
      continue;
    }

    // Prefer absent signals over present (conservative)
    const absentEvidence = evidenceList.find((e) => e.status === "absent");
    if (absentEvidence) {
      results.push(absentEvidence);
      continue;
    }

    // Multiple present signals → higher confidence
    const presentEvidence = evidenceList.filter((e) => e.status === "present");
    if (presentEvidence.length > 0) {
      const best = presentEvidence.sort((a, b) => b.confidence - a.confidence)[0];
      if (presentEvidence.length > 1) {
        best.confidence = Math.min(0.95, best.confidence + 0.1);
      }
      results.push(best);
    }
  }

  return results;
}

export function getCapabilityStatus(
  capabilities: CapabilityEvidence[],
  name: string
): CapabilityEvidence | undefined {
  return capabilities.find((c) => c.capability === name);
}

export function getPresentCapabilities(
  capabilities: CapabilityEvidence[]
): string[] {
  return capabilities
    .filter((c) => c.status === "present" && c.confidence > 0.5)
    .map((c) => c.capability);
}
