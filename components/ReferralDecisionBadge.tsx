"use client";

import { ReferralDecision } from "@/lib/types";

interface ReferralDecisionBadgeProps {
  decision: ReferralDecision;
}

const DECISION_STYLE: Record<ReferralDecision, string> = {
  "Safe to Refer": "text-emerald-300 bg-emerald-500/10 border-emerald-500/20",
  "Call Before Referral": "text-amber-300 bg-amber-500/10 border-amber-500/20",
  "Do Not Refer Without Verification": "text-red-300 bg-red-500/10 border-red-500/20",
  "Capability Desert / No Reliable Facility Found":
    "text-slate-300 bg-slate-500/10 border-slate-500/20",
};

export default function ReferralDecisionBadge({
  decision,
}: ReferralDecisionBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${DECISION_STYLE[decision]}`}
    >
      {decision}
    </span>
  );
}
