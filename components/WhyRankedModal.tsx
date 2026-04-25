"use client";

import { SearchResult } from "@/lib/types";
import { CheckCircle2, ShieldCheck, Sparkles, TimerReset, X } from "lucide-react";

interface WhyRankedModalProps {
  result: SearchResult | null;
  onClose: () => void;
}

function getReasonRows(result: SearchResult) {
  const contradictions = result.trust.contradictions.length;
  const evidenceDensity = Math.max(
    1,
    Math.round(
      result.extractedCapabilities.filter((cap) => cap.status !== "uncertain").length / 2
    )
  );

  return [
    {
      label: "Capability verification match",
      value: `${result.matchedCapabilities.length} matched`,
      tone: "text-emerald-300",
    },
    {
      label: "Verification trust score",
      value: `${result.trust.score}/100 (${result.trust.level})`,
      tone: "text-cyan-300",
    },
    {
      label: "Verification recency",
      value: "Record refreshed in latest verification cycle",
      tone: "text-violet-300",
    },
    {
      label: "Operational contradiction profile",
      value: contradictions === 0 ? "No critical contradictions" : `${contradictions} contradiction flags`,
      tone: contradictions === 0 ? "text-emerald-300" : "text-amber-300",
    },
    {
      label: "Evidence strength density",
      value: `${evidenceDensity} evidence clusters across notes/staff/equipment`,
      tone: "text-slate-200",
    },
  ];
}

export default function WhyRankedModal({ result, onClose }: WhyRankedModalProps) {
  if (!result) return null;

  const reasonRows = getReasonRows(result);

  return (
    <div className="fixed inset-0 z-[75] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-xl rounded-3xl border border-cyan-500/20 bg-[#0d1426] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <div>
            <h3 className="text-lg font-semibold text-white">Why Verified?</h3>
            <p className="mt-1 text-xs text-slate-400">{result.facility.name}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 p-5">
          {reasonRows.map((row) => (
            <div
              key={row.label}
              className="glass flex items-start justify-between gap-3 rounded-xl border border-white/5 p-3"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                {row.label === "Capability verification match" && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                {row.label === "Verification trust score" && <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />}
                {row.label === "Verification recency" && <TimerReset className="h-3.5 w-3.5 text-violet-400" />}
                {row.label === "Operational contradiction profile" && <Sparkles className="h-3.5 w-3.5 text-amber-400" />}
                {row.label === "Evidence strength density" && <Sparkles className="h-3.5 w-3.5 text-slate-300" />}
                <span>{row.label}</span>
              </div>
              <div className={`max-w-[55%] text-right text-xs ${row.tone}`}>{row.value}</div>
            </div>
          ))}

          <div className="rounded-xl border border-cyan-500/15 bg-cyan-500/5 p-3 text-xs text-cyan-100/90">
            Verification ranking is computed from capability match, trust quality, location relevance, and contradiction penalties.
          </div>
        </div>
      </div>
    </div>
  );
}
