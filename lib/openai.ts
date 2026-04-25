import {
  FacilityRecord,
  CapabilityEvidence,
  ParsedQuery,
  SearchResult,
} from "./types";

interface GeminiCapabilityResult {
  capabilities: Array<{
    capability: string;
    status: "present" | "absent" | "uncertain";
    confidence: number;
    evidence: string;
  }>;
}

interface GeminiSearchEnhancementResult {
  queryIntentSummary: string;
  facilities: Array<{
    id: string;
    noteSummary: string;
    recommendationExplanation: string;
    trustScoreReasoning: string;
  }>;
}

function parseJsonObject(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "");
  return JSON.parse(cleaned);
}

function getGeminiModelName(): string {
  return process.env.GEMINI_MODEL || "gemini-1.5-flash";
}

export async function enhanceCapabilityExtraction(
  facility: FacilityRecord,
  localResults: CapabilityEvidence[]
): Promise<CapabilityEvidence[]> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return applyMockCapabilityEnhancement(localResults);
  }

  try {
    const text = [
      facility.notes,
      facility.equipmentLog,
      facility.staffNotes,
      facility.servicesText,
    ]
      .filter(Boolean)
      .join("\n");

    const prompt = `You are a healthcare data analyst. Extract medical capability information from this facility record.

Facility: ${facility.name}, ${facility.district}, ${facility.state}

RECORD TEXT:
${text}

Return a JSON object with a "capabilities" array. For each capability, include:
- capability (string)
- status ("present" | "absent" | "uncertain")
- confidence (0.0 to 1.0)
- evidence (relevant quote from text)

Focus only on: ICU, oxygen support, ventilator, neonatal care, dialysis, oncology, trauma care, emergency surgery, operation theatre, blood bank, anesthesiologist, surgeon.

Return ONLY valid JSON.`;

    const { GoogleGenerativeAI } = await import("@google/generative-ai");
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: getGeminiModelName() });

    const completion = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0,
        responseMimeType: "application/json",
      },
    });

    const content = completion.response.text();
    if (!content) return localResults;

    const parsed = parseJsonObject(content) as GeminiCapabilityResult;
    if (!parsed.capabilities || !Array.isArray(parsed.capabilities)) {
      return applyMockCapabilityEnhancement(localResults);
    }

    const geminiMap = new Map<string, CapabilityEvidence>();
    for (const cap of parsed.capabilities) {
      geminiMap.set(cap.capability, {
        capability: cap.capability,
        status: cap.status,
        confidence: Math.min(1, cap.confidence + 0.1),
        evidence: cap.evidence,
        sourceField: "gemini_enhanced",
      });
    }

    return localResults.map((local) => {
      const enhanced = geminiMap.get(local.capability);
      if (enhanced && enhanced.confidence > local.confidence) {
        return enhanced;
      }
      return local;
    });
  } catch (error) {
    console.error("Gemini capability enhancement failed, using mock mode:", error);
    return applyMockCapabilityEnhancement(localResults);
  }
}

function applyMockCapabilityEnhancement(
  localResults: CapabilityEvidence[]
): CapabilityEvidence[] {
  return localResults.map((item) => ({
    ...item,
    confidence: Math.min(1, item.confidence + 0.03),
    sourceField:
      item.sourceField === "none" ? "mock_demo_enhanced" : item.sourceField,
  }));
}

function applyMockSearchEnhancement(
  parsedQuery: ParsedQuery,
  results: SearchResult[]
): SearchResult[] {
  const fallbackIntent = parsedQuery.intentSummary;
  return results.map((result) => ({
    ...result,
    evidenceTrail: result.evidenceTrail.map((step) => {
      if (step.step === "Query Interpretation") {
        return {
          ...step,
          detail: `Parsed intent: "${fallbackIntent}"`,
        };
      }
      if (step.step === "Facility Record Retrieved") {
        return {
          ...step,
          evidence: `${step.evidence ?? ""} Mock summary: ${result.facility.name} appears to support ${result.matchedCapabilities.slice(0, 3).join(", ") || "general care"} based on local records.`,
        };
      }
      if (step.step === "Trust Score Computation") {
        return {
          ...step,
          evidence: `Mock reasoning: trust=${result.trust.score}/100, contradictions=${result.trust.contradictions.length}, matched=${result.matchedCapabilities.length}.`,
        };
      }
      if (step.step === "Recommendation Generated") {
        return {
          ...step,
          evidence: `Mock explanation: recommend with caution level based on trust score (${result.trust.level}) and missing capabilities (${result.missingCapabilities.length}).`,
        };
      }
      return step;
    }),
  }));
}

export async function enhanceSearchResults(
  parsedQuery: ParsedQuery,
  results: SearchResult[]
): Promise<SearchResult[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || results.length === 0) {
    return applyMockSearchEnhancement(parsedQuery, results);
  }

  try {
    const { GoogleGenerativeAI } = await import("@google/generative-ai");
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: getGeminiModelName() });
    const candidates = results.slice(0, 8).map((r) => ({
      id: r.facility.id,
      name: r.facility.name,
      notes: r.facility.notes,
      equipmentLog: r.facility.equipmentLog,
      staffNotes: r.facility.staffNotes,
      servicesText: r.facility.servicesText,
      matchedCapabilities: r.matchedCapabilities,
      missingCapabilities: r.missingCapabilities,
      trust: r.trust,
    }));

    const prompt = `You are assisting a healthcare search system.
Return valid JSON with this shape:
{
  "queryIntentSummary": string,
  "facilities": [
    {
      "id": string,
      "noteSummary": string,
      "recommendationExplanation": string,
      "trustScoreReasoning": string
    }
  ]
}

Rules:
- Keep each generated field under 45 words.
- Ground all statements only in provided data.
- If uncertain, explicitly mention limited evidence.

Parsed query:
${JSON.stringify(parsedQuery)}

Facility candidates:
${JSON.stringify(candidates)}`;

    const generation = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    });

    const content = generation.response.text();
    if (!content) {
      return applyMockSearchEnhancement(parsedQuery, results);
    }

    const parsed = parseJsonObject(content) as GeminiSearchEnhancementResult;
    if (!parsed.facilities || !Array.isArray(parsed.facilities)) {
      return applyMockSearchEnhancement(parsedQuery, results);
    }

    const byId = new Map(parsed.facilities.map((f) => [f.id, f]));

    return results.map((result) => {
      const enhanced = byId.get(result.facility.id);
      return {
        ...result,
        evidenceTrail: result.evidenceTrail.map((step) => {
          if (step.step === "Query Interpretation") {
            return {
              ...step,
              detail: `Parsed intent: "${parsed.queryIntentSummary || parsedQuery.intentSummary}"`,
            };
          }
          if (step.step === "Facility Record Retrieved" && enhanced?.noteSummary) {
            return {
              ...step,
              evidence: enhanced.noteSummary,
            };
          }
          if (step.step === "Trust Score Computation" && enhanced?.trustScoreReasoning) {
            return {
              ...step,
              evidence: enhanced.trustScoreReasoning,
            };
          }
          if (
            step.step === "Recommendation Generated" &&
            enhanced?.recommendationExplanation
          ) {
            return {
              ...step,
              evidence: enhanced.recommendationExplanation,
            };
          }
          return step;
        }),
      };
    });
  } catch (error) {
    console.error("Gemini search enhancement failed, using mock mode:", error);
    return applyMockSearchEnhancement(parsedQuery, results);
  }
}
