"use client";

import { getTopDesertSeverityRegions } from "@/lib/desertSeverity";

const regions = getTopDesertSeverityRegions(5);

export default function DesertSeverityPanel() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="glass rounded-2xl border border-red-500/15 p-4">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-red-300">Medical Desert Severity Index</h3>
          <p className="text-xs text-slate-400">
            severity = missing critical capability count + low trust density + contradiction density
          </p>
        </div>
        <div className="space-y-2">
          {regions.map((region) => (
            <div
              key={`${region.state}-${region.district}`}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs"
            >
              <div>
                <div className="font-medium text-slate-200">
                  {region.district}, {region.state}
                </div>
                <div className="text-slate-500">
                  Missing={region.missingCritical} | Low trust density={region.lowTrustDensity} |
                  Contradiction density={region.contradictionDensity}
                </div>
              </div>
              <div className="rounded-full border border-red-500/20 bg-red-500/10 px-2 py-1 text-red-300">
                Severity {region.severity}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
