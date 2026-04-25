"use client";

import { SearchResponse } from "@/lib/types";
import SAMPLE_FACILITIES from "@/lib/sampleData";

interface KeywordComparisonProps {
  response: SearchResponse | null;
}

function getKeywordOnlyResults(query: string): string[] {
  const lower = query.toLowerCase();
  const keywords = ["icu", "oxygen", "surgery", "dialysis", "neonatal", "trauma", "oncology"];
  const selected = keywords.filter((kw) => lower.includes(kw));
  if (selected.length === 0) return [];

  return SAMPLE_FACILITIES.filter((facility) => {
    const text = [
      facility.notes,
      facility.equipmentLog,
      facility.staffNotes,
      facility.servicesText,
      facility.availabilityText,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return selected.some((kw) => text.includes(kw));
  })
    .slice(0, 3)
    .map((facility) => facility.name);
}

export default function KeywordComparison({ response }: KeywordComparisonProps) {
  if (!response) return null;

  const keywordResults = getKeywordOnlyResults(response.parsedQuery.rawQuery);
  const verifiedResults = response.results.slice(0, 3).map((result) => result.facility.name);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="glass rounded-2xl border border-white/10 p-4">
          <div className="text-xs font-semibold text-slate-300">Keyword Search (Claims-Only)</div>
          <div className="mt-2 space-y-2">
            {keywordResults.length > 0 ? (
              keywordResults.map((name) => (
                <div key={name} className="rounded-lg border border-slate-500/20 bg-slate-500/10 px-3 py-2 text-xs text-slate-300">
                  {name}
                </div>
              ))
            ) : (
              <div className="text-xs text-slate-500">No claim-only keyword match found.</div>
            )}
          </div>
        </div>
        <div className="glass rounded-2xl border border-cyan-500/20 p-4">
          <div className="text-xs font-semibold text-cyan-300">AarogyaMap Verification Ranking</div>
          <div className="mt-2 space-y-2">
            {verifiedResults.map((name) => (
              <div key={name} className="rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-100">
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-sm font-medium text-cyan-300">
        Keyword search finds claims. AarogyaMap verifies capability.
      </p>
    </section>
  );
}
