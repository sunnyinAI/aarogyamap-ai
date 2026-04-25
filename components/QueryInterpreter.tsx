"use client";

import { ParsedQuery } from "@/lib/types";

interface QueryInterpreterProps {
  parsedQuery: ParsedQuery;
}

export default function QueryInterpreter({ parsedQuery }: QueryInterpreterProps) {
  const location =
    parsedQuery.locationHints.district ??
    parsedQuery.locationHints.state ??
    (parsedQuery.locationHints.pinCode ? `PIN ${parsedQuery.locationHints.pinCode}` : "Any");
  const need =
    parsedQuery.requestedCapabilities.length > 0
      ? parsedQuery.requestedCapabilities.slice(0, 2).join(", ")
      : "General care";
  const urgency =
    parsedQuery.urgency === "emergency"
      ? "High"
      : parsedQuery.urgency === "routine"
      ? "Routine"
      : "Unknown";

  return (
    <div className="glass mb-6 flex flex-wrap items-start gap-3 rounded-2xl border border-cyan-500/15 p-4">
      <div className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
        Location: {location}
      </div>
      <div className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
        Need: {need}
      </div>
      <div className="rounded-full border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium text-violet-300">
        Urgency: {urgency}
      </div>
      <p className="w-full text-xs text-slate-300">{parsedQuery.intentSummary}</p>
    </div>
  );
}
