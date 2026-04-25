"use client";

import { useState, useEffect } from "react";
import {
  X,
  MapPin,
  Building2,
  CheckCircle,
  XCircle,
  HelpCircle,
  AlertTriangle,
  ShieldCheck,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { SearchResult, VerificationResult } from "@/lib/types";
import TrustScoreBadge from "./TrustScoreBadge";
import EvidenceTrail from "./EvidenceTrail";
import ReferralDecisionBadge from "./ReferralDecisionBadge";

interface FacilityDetailModalProps {
  result: SearchResult | null;
  onClose: () => void;
}

type Tab = "overview" | "capabilities" | "evidence" | "trust" | "verify" | "recommendation";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "capabilities", label: "Capabilities" },
  { id: "evidence", label: "Audit Trail" },
  { id: "trust", label: "Trust Score" },
  { id: "verify", label: "Ext. Verification" },
  { id: "recommendation", label: "Recommendation" },
];

export default function FacilityDetailModal({
  result,
  onClose,
}: FacilityDetailModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [verification, setVerification] = useState<VerificationResult | null>(null);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    if (!result) return;
    setActiveTab("overview");
    setVerification(null);
  }, [result]);

  const handleVerify = async () => {
    if (!result || verifying) return;
    setVerifying(true);
    try {
      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          facilityName: result.facility.name,
          district: result.facility.district,
          state: result.facility.state,
          capabilities: result.matchedCapabilities.slice(0, 3),
        }),
      });
      const data = await res.json();
      setVerification(data);
    } catch {
      setVerification({
        verified: false,
        sources: [],
        note: "Verification request failed.",
      });
    } finally {
      setVerifying(false);
    }
  };

  if (!result) return null;
  const { facility, trust, extractedCapabilities, evidenceTrail } = result;

  const presentCaps = extractedCapabilities.filter((c) => c.status === "present");
  const absentCaps = extractedCapabilities.filter((c) => c.status === "absent");
  const uncertainCaps = extractedCapabilities.filter((c) => c.status === "uncertain");

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full sm:max-w-3xl max-h-[90vh] bg-[#0d1426] border border-white/10 rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-white/5">
          <div className="flex-1 min-w-0 pr-4">
            <h2 className="font-bold text-white text-lg leading-tight">
              {facility.name}
            </h2>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-400">
              <MapPin className="w-3 h-3" />
              {facility.district}, {facility.state} · PIN {facility.pinCode}
            </div>
            <div className="flex items-center gap-2 mt-2">
              <TrustScoreBadge trust={trust} size="sm" />
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                {facility.facilityType}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 p-2 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-0 border-b border-white/5 overflow-x-auto scrollbar-thin">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                if (tab.id === "verify" && !verification) handleVerify();
              }}
              className={`flex-shrink-0 px-4 py-3 text-xs font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-cyan-500 text-cyan-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-5">
          {activeTab === "overview" && (
            <div className="space-y-4">
              <div className="glass rounded-xl p-4 space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Facility Type</div>
                    <div className="text-slate-200">{facility.facilityType}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Ownership</div>
                    <div className="text-slate-200">{facility.ownership ?? "Unknown"}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-1">State</div>
                    <div className="text-slate-200">{facility.state}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-1">District</div>
                    <div className="text-slate-200">{facility.district}</div>
                  </div>
                </div>
              </div>

              {facility.notes && (
                <div>
                  <div className="text-xs font-semibold text-slate-400 mb-2">Facility Notes</div>
                  <p className="text-xs text-slate-300 leading-relaxed glass rounded-xl p-4">
                    {facility.notes}
                  </p>
                </div>
              )}

              {facility.availabilityText && (
                <div>
                  <div className="text-xs font-semibold text-slate-400 mb-2">Availability</div>
                  <p className="text-xs text-slate-300 glass rounded-xl p-3">
                    {facility.availabilityText}
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === "capabilities" && (
            <div className="space-y-4">
              {presentCaps.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-emerald-400 mb-2 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Confirmed ({presentCaps.length})
                  </div>
                  <div className="space-y-2">
                    {presentCaps.map((cap) => (
                      <div key={cap.capability} className="glass rounded-xl p-3 border border-emerald-500/15">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-emerald-300">{cap.capability}</span>
                          <span className="text-[10px] text-slate-500">
                            {Math.round(cap.confidence * 100)}% conf · {cap.sourceField}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 italic">{cap.evidence}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {absentCaps.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-red-400 mb-2 flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5" /> Absent ({absentCaps.length})
                  </div>
                  <div className="space-y-2">
                    {absentCaps.map((cap) => (
                      <div key={cap.capability} className="glass rounded-xl p-3 border border-red-500/15">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-red-300">{cap.capability}</span>
                          <span className="text-[10px] text-slate-500">{cap.sourceField}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 italic">{cap.evidence}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {uncertainCaps.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5" /> Uncertain ({uncertainCaps.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {uncertainCaps.map((cap) => (
                      <span key={cap.capability} className="badge bg-slate-500/10 border border-slate-500/20 text-slate-400">
                        {cap.capability}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "evidence" && (
            <EvidenceTrail steps={evidenceTrail} />
          )}

          {activeTab === "trust" && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <TrustScoreBadge trust={trust} size="lg" />
              </div>
              <p className="text-sm text-slate-300 glass rounded-xl p-4">{trust.explanation}</p>

              {trust.contradictions.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-red-400 mb-2 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Contradictions
                  </div>
                  <div className="space-y-2">
                    {trust.contradictions.map((c, i) => (
                      <div key={i} className="text-xs text-red-300 glass rounded-lg p-3 border border-red-500/20">
                        {c}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {trust.warnings.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-amber-400 mb-2 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Warnings
                  </div>
                  <div className="space-y-2">
                    {trust.warnings.map((w, i) => (
                      <div key={i} className="text-xs text-amber-300 glass rounded-lg p-3 border border-amber-500/20">
                        {w}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {trust.positiveEvidence.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-emerald-400 mb-2 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Positive Evidence
                  </div>
                  <div className="space-y-2">
                    {trust.positiveEvidence.map((p, i) => (
                      <div key={i} className="text-xs text-emerald-300 glass rounded-lg p-3 border border-emerald-500/20">
                        {p}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "verify" && (
            <div className="space-y-4">
              {verifying ? (
                <div className="flex items-center gap-3 text-slate-400 py-8 justify-center">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="text-sm">Searching external sources...</span>
                </div>
              ) : verification ? (
                <div className="space-y-4">
                  <div className={`glass rounded-xl p-4 border ${verification.verified ? "border-emerald-500/20" : "border-slate-500/20"}`}>
                    <p className="text-sm text-slate-300">{verification.note}</p>
                  </div>
                  {verification.sources.map((src, i) => (
                    <div key={i} className="glass rounded-xl p-4 border border-white/5">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-medium text-slate-200 line-clamp-2">{src.title}</h4>
                        <a href={src.url} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 text-cyan-400 hover:text-cyan-300">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                      <p className="text-xs text-slate-400 mt-2 line-clamp-3">{src.snippet}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400 text-sm">
                  <p>Click the tab to run external verification.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === "recommendation" && (
            <div className="space-y-4">
              <div className="glass rounded-xl border border-cyan-500/20 p-4">
                <div className="mb-2 text-xs font-semibold text-cyan-300">Safe-to-Refer Decision</div>
                <ReferralDecisionBadge decision={result.referralDecision} />
              </div>

              {(() => {
                const rec = evidenceTrail[evidenceTrail.length - 1];
                return (
                  <div className={`glass rounded-xl p-5 border ${
                    trust.level === "High" ? "border-emerald-500/20" :
                    trust.level === "Medium" ? "border-amber-500/20" : "border-red-500/20"
                  }`}>
                    <div className={`text-sm font-semibold mb-2 ${
                      trust.level === "High" ? "text-emerald-400" :
                      trust.level === "Medium" ? "text-amber-400" : "text-red-400"
                    }`}>
                      {rec?.detail}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{rec?.evidence}</p>
                  </div>
                );
              })()}

              <div className="glass rounded-xl border border-white/5 p-4">
                <div className="mb-2 text-xs font-semibold text-slate-300">
                  Confidence / Data Quality
                </div>
                <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                  <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <div className="text-slate-500">Confidence range</div>
                    <div className="mt-1 text-slate-100">
                      {result.confidencePanel.range}
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <div className="text-slate-500">Data quality</div>
                    <div className="mt-1 text-slate-100">
                      {result.confidencePanel.dataQuality}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-300">{result.confidencePanel.reason}</p>
              </div>

              <div className="glass rounded-xl p-4 border border-white/5">
                <div className="text-xs font-semibold text-slate-400 mb-3">Quick Summary</div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="flex flex-col gap-1">
                    <span className="text-slate-500">Trust Level</span>
                    <span className={trust.level === "High" ? "text-emerald-400" : trust.level === "Medium" ? "text-amber-400" : "text-red-400"}>
                      {trust.level} ({trust.score}/100)
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-slate-500">Contradictions</span>
                    <span className={trust.contradictions.length > 0 ? "text-red-400" : "text-emerald-400"}>
                      {trust.contradictions.length > 0 ? `${trust.contradictions.length} found` : "None"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-slate-500">Capabilities Matched</span>
                    <span className="text-slate-200">{result.matchedCapabilities.length}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-slate-500">Capabilities Missing</span>
                    <span className={result.missingCapabilities.length > 0 ? "text-amber-400" : "text-emerald-400"}>
                      {result.missingCapabilities.length}
                    </span>
                  </div>
                </div>
              </div>

              <div className="glass rounded-xl p-4 border border-amber-500/10 text-xs text-amber-200/60 leading-relaxed">
                ⚠️ This is not a medical diagnosis. Always verify facility capabilities by direct contact before making referral decisions.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
