"use client";

import {
  AlertTriangle,
  CheckCircle,
  ChevronRight,
  MapPin,
  XCircle,
} from "lucide-react";
import { SearchResult } from "@/lib/types";
import TrustScoreBadge from "./TrustScoreBadge";
import { motion } from "framer-motion";
import ReferralDecisionBadge from "./ReferralDecisionBadge";

interface FacilityCardProps {
  result: SearchResult;
  rank: number;
  onViewDetails: (result: SearchResult) => void;
  onViewAuditTrail: (result: SearchResult) => void;
  onViewWhyRanked: (result: SearchResult) => void;
}

export default function FacilityCard({
  result,
  rank,
  onViewDetails,
  onViewAuditTrail,
  onViewWhyRanked,
}: FacilityCardProps) {
  const { facility, trust, matchedCapabilities, missingCapabilities, evidenceTrail } = result;

  const hasContradictions = trust.contradictions.length > 0;
  const hasWarnings = trust.warnings.length > 0;

  return (
    <motion.div
      className={`glass glass-hover rounded-2xl p-5 border cursor-pointer transition-all duration-200 ${
        hasContradictions
          ? "border-red-500/20 hover:border-red-500/40"
          : trust.level === "High"
          ? "border-emerald-500/15 hover:border-emerald-500/30"
          : trust.level === "Medium"
          ? "border-amber-500/15 hover:border-amber-500/30"
          : "border-red-500/10 hover:border-red-500/20"
      }`}
      onClick={() => onViewDetails(result)}
      whileHover={{ y: -3, boxShadow: "0 8px 28px rgba(34,211,238,0.12)" }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-xs font-bold text-slate-400 border border-white/10">
            #{rank}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-white text-sm leading-tight truncate">
              {facility.name}
            </h3>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-400">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">
                {facility.district}, {facility.state} · PIN {facility.pinCode}
              </span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              {facility.facilityType}
              {facility.ownership && ` · ${facility.ownership}`}
            </div>
          </div>
        </div>
        <TrustScoreBadge trust={trust} size="sm" />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <ReferralDecisionBadge decision={result.referralDecision} />
        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300">
          Confidence {result.confidencePanel.range}
        </span>
        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-400">
          Data quality: {result.confidencePanel.dataQuality}
        </span>
      </div>

      {/* Matched capabilities */}
      {matchedCapabilities.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {matchedCapabilities.map((cap) => (
            <span
              key={cap}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-medium"
            >
              <CheckCircle className="w-2.5 h-2.5" />
              {cap}
            </span>
          ))}
        </div>
      )}

      {/* Missing capabilities */}
      {missingCapabilities.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {missingCapabilities.map((cap) => (
            <span
              key={cap}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-500/10 border border-slate-500/20 text-slate-400 text-[11px] font-medium"
            >
              <XCircle className="w-2.5 h-2.5" />
              {cap}
            </span>
          ))}
        </div>
      )}

      {/* Warnings / Contradictions */}
      {(hasContradictions || hasWarnings) && (
        <div className="mt-3 space-y-1">
          {trust.contradictions.slice(0, 1).map((c, i) => (
            <div
              key={i}
              className="flex items-start gap-2 text-xs text-red-300 bg-red-500/10 rounded-lg px-3 py-2 border border-red-500/20"
            >
              <AlertTriangle className="w-3 h-3 flex-shrink-0 mt-0.5 text-red-400" />
              <span className="line-clamp-2">{c}</span>
            </div>
          ))}
          {!hasContradictions && trust.warnings.slice(0, 1).map((w, i) => (
            <div
              key={i}
              className="flex items-start gap-2 text-xs text-amber-300 bg-amber-500/10 rounded-lg px-3 py-2 border border-amber-500/20"
            >
              <AlertTriangle className="w-3 h-3 flex-shrink-0 mt-0.5 text-amber-400" />
              <span className="line-clamp-2">{w}</span>
            </div>
          ))}
        </div>
      )}
      {result.ruleValidation.flaggedCount > 0 && (
        <div className="mt-2 rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
          Medical rule validator flagged {result.ruleValidation.flaggedCount} operational contradiction
          {result.ruleValidation.flaggedCount > 1 ? "s" : ""}.
        </div>
      )}

      {/* Evidence snippet */}
      {evidenceTrail.length > 0 && (
        <p className="mt-3 text-xs text-slate-500 italic line-clamp-2">
          {evidenceTrail[2]?.evidence ?? evidenceTrail[0]?.detail}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-slate-600">
          Verification rank: {Math.round(result.rankScore)}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewWhyRanked(result);
            }}
            className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-300 transition hover:border-violet-400/40 hover:text-violet-200"
          >
            Why Verified?
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewAuditTrail(result);
            }}
            className="flex items-center gap-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
          >
            View Verification Trace
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
