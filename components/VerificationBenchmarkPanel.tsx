"use client";

import { VerificationBenchmarkMetrics } from "@/lib/verificationMetrics";
import { useEffect, useMemo, useState } from "react";

const FALLBACK_METRICS: VerificationBenchmarkMetrics = {
  recordsProcessed: 0,
  capabilitiesExtracted: 0,
  suspiciousClaimsFlagged: 0,
  surgeryClaimsWithoutAnesthesiologist: 0,
  icuClaimsNeedingAudit: 0,
  highConfidenceRecommendations: 0,
};

interface ApiBenchmarkMetrics extends VerificationBenchmarkMetrics {
  source?: "active_dataset" | "sample_dataset";
}

export default function VerificationBenchmarkPanel() {
  const [metrics, setMetrics] = useState<ApiBenchmarkMetrics>(FALLBACK_METRICS);

  useEffect(() => {
    let mounted = true;
    const fetchMetrics = async () => {
      try {
        const res = await fetch("/api/verification-metrics", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as ApiBenchmarkMetrics;
        if (!mounted) return;
        setMetrics(data);
      } catch {
        // Keep fallback metrics when request fails.
      }
    };
    fetchMetrics();
    return () => {
      mounted = false;
    };
  }, []);

  const items = useMemo(
    () => [
      { label: "Facility records processed", value: metrics.recordsProcessed.toLocaleString() },
      { label: "Capabilities extracted", value: metrics.capabilitiesExtracted.toLocaleString() },
      {
        label: "Suspicious claims flagged",
        value: metrics.suspiciousClaimsFlagged.toLocaleString(),
      },
      {
        label: "Surgery claims without anesthesiologist evidence",
        value: metrics.surgeryClaimsWithoutAnesthesiologist.toString(),
      },
      { label: "ICU claims needing audit", value: metrics.icuClaimsNeedingAudit.toString() },
      {
        label: "High-confidence recommendations",
        value: metrics.highConfidenceRecommendations.toString(),
      },
    ],
    [metrics]
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-white">Verification Benchmark Panel</h2>
        <p className="text-xs text-slate-400">
          Capability verification throughput and risk indicators from current dataset.
        </p>
        <p className="mt-1 text-[11px] text-slate-500">
          Source: {metrics.source === "active_dataset" ? "Active uploaded dataset" : "Sample dataset"}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.label} className="glass rounded-xl border border-white/10 p-4">
            <div className="text-2xl font-bold text-cyan-300">{item.value}</div>
            <div className="mt-1 text-xs text-slate-400">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
