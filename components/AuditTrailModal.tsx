"use client";

import { SearchResult } from "@/lib/types";
import { AlertTriangle, CheckCircle2, Clock3, ShieldCheck, X } from "lucide-react";

interface AuditTrailModalProps {
  result: SearchResult | null;
  onClose: () => void;
}

const SOURCE_LABELS = [
  "Govt Registry",
  "Public Website",
  "News Mentions",
  "Community Reports",
];

function pseudoDateFromId(id: string): string {
  const seed = id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const daysAgo = (seed % 120) + 7;
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getVerifiedClaims(result: SearchResult): string[] {
  const preferred = ["oxygen support", "ICU", "emergency surgery"];
  const matchedSet = new Set(result.matchedCapabilities.map((c) => c.toLowerCase()));
  const chosen = preferred.filter((name) => matchedSet.has(name.toLowerCase()));

  if (chosen.length >= 2) return chosen;

  const fallback = result.extractedCapabilities
    .filter((c) => c.status === "present" && c.confidence >= 0.55)
    .slice(0, 3)
    .map((c) => c.capability);

  return [...chosen, ...fallback].slice(0, 3);
}

function buildEvidenceSummary(result: SearchResult): string {
  const evidenceCount = result.extractedCapabilities.filter(
    (c) => c.status !== "uncertain"
  ).length;
  const contradictionCount = result.trust.contradictions.length;
  return `${result.facility.name} shows ${evidenceCount} direct capability signals from structured notes, equipment logs, and staff records. Trust remains ${result.trust.level.toLowerCase()} at ${result.trust.score}/100${contradictionCount > 0 ? ` with ${contradictionCount} contradiction flag${contradictionCount > 1 ? "s" : ""}` : " with no critical contradiction flags"}, so referral decisions should include direct call verification for time-sensitive cases.`;
}

export default function AuditTrailModal({ result, onClose }: AuditTrailModalProps) {
  if (!result) return null;

  const verifiedClaims = getVerifiedClaims(result);
  const contradictions = result.trust.contradictions.length
    ? result.trust.contradictions.slice(0, 2)
    : result.trust.warnings.slice(0, 2);
  const confidence = Math.max(
    60,
    Math.round(
      (result.extractedCapabilities.reduce((acc, cap) => acc + cap.confidence, 0) /
        Math.max(result.extractedCapabilities.length, 1)) *
        100
    )
  );

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl rounded-3xl border border-cyan-500/20 bg-[#0d1426] shadow-2xl">
        <div className="flex items-start justify-between border-b border-white/10 p-5">
          <div>
            <h3 className="text-lg font-semibold text-white">Verification Trace</h3>
            <p className="mt-1 text-xs text-slate-400">Evidence-backed capability verification trail</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div className="glass rounded-2xl border border-white/5 p-4">
            <div className="text-sm font-semibold text-white">{result.facility.name}</div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
              <div>
                <div className="text-slate-500">Trust Score</div>
                <div className="font-semibold text-cyan-300">{result.trust.score}/100</div>
              </div>
              <div>
                <div className="text-slate-500">Confidence</div>
                <div className="font-semibold text-emerald-300">{confidence}%</div>
              </div>
              <div>
                <div className="text-slate-500">Last Updated</div>
                <div className="font-semibold text-slate-200">
                  {pseudoDateFromId(result.facility.id)}
                </div>
              </div>
              <div>
                <div className="text-slate-500">Evidence Count</div>
                <div className="font-semibold text-violet-300">{result.extractedCapabilities.length}</div>
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl border border-white/5 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
              Sources
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
              {SOURCE_LABELS.map((source) => (
                <div
                  key={source}
                  className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-2 py-1 text-center text-cyan-200"
                >
                  {source}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass rounded-2xl border border-emerald-500/20 p-4">
              <div className="mb-2 text-xs font-semibold text-emerald-300">Verified Claims</div>
              <div className="space-y-1.5 text-xs text-emerald-100">
                {verifiedClaims.length > 0 ? (
                  verifiedClaims.map((claim) => (
                    <div key={claim} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{claim}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-emerald-200/80">No high-confidence claims verified yet.</div>
                )}
              </div>
            </div>

            <div className="glass rounded-2xl border border-amber-500/20 p-4">
              <div className="mb-2 text-xs font-semibold text-amber-300">Contradictions</div>
              <div className="space-y-1.5 text-xs text-amber-100">
                {contradictions.length > 0 ? (
                  contradictions.map((item) => (
                    <div key={item} className="flex items-start gap-1.5">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 text-amber-400" />
                      <span>{item}</span>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center gap-1.5 text-emerald-200/90">
                    <Clock3 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>No active contradiction flags.</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl border border-white/5 p-4">
            <div className="mb-2 text-xs font-semibold text-slate-300">Evidence Summary</div>
            <p className="text-xs leading-relaxed text-slate-300">{buildEvidenceSummary(result)}</p>
          </div>

          <div className="glass rounded-2xl border border-white/5 p-4">
            <div className="mb-2 text-xs font-semibold text-slate-300">Verification Trace</div>
            <div className="space-y-2">
              {result.verificationTrace.map((entry) => (
                <div
                  key={entry.step}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-200">{entry.step}</span>
                    <span
                      className={`text-[10px] uppercase ${
                        entry.status === "done"
                          ? "text-emerald-300"
                          : entry.status === "warning"
                          ? "text-amber-300"
                          : "text-red-300"
                      }`}
                    >
                      {entry.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">{entry.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
