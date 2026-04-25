"use client";

import { CheckCircle, AlertTriangle, Info, XCircle, ChevronRight } from "lucide-react";
import { EvidenceStep } from "@/lib/types";

interface EvidenceTrailProps {
  steps: EvidenceStep[];
}

const statusConfig = {
  success: {
    icon: CheckCircle,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    line: "bg-emerald-500/30",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    line: "bg-amber-500/30",
  },
  info: {
    icon: Info,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    line: "bg-cyan-500/30",
  },
  error: {
    icon: XCircle,
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    line: "bg-red-500/30",
  },
};

export default function EvidenceTrail({ steps }: EvidenceTrailProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 mb-4">
        <ChevronRight className="w-4 h-4 text-cyan-400" />
        <h3 className="text-sm font-semibold text-slate-300">
          Agentic Audit Trail
        </h3>
        <span className="text-xs text-slate-500">({steps.length} steps)</span>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-3 bottom-3 w-px bg-white/5" />

        <div className="space-y-2">
          {steps.map((step, i) => {
            const cfg = statusConfig[step.status];
            const { icon: Icon } = cfg;

            return (
              <div key={i} className="relative flex gap-3">
                <div
                  className={`relative z-10 flex-shrink-0 w-8 h-8 rounded-lg ${cfg.bg} border ${cfg.border} flex items-center justify-center`}
                >
                  <Icon className={`w-4 h-4 ${cfg.color}`} />
                </div>

                <div className={`flex-1 rounded-xl ${cfg.bg} border ${cfg.border} p-3`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className={`text-xs font-semibold ${cfg.color}`}>
                        Step {i + 1}: {step.step}
                      </span>
                      <p className="text-xs text-slate-300 mt-1">{step.detail}</p>
                      {step.evidence && (
                        <p className="text-xs text-slate-500 mt-1.5 italic leading-relaxed">
                          {step.evidence}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
