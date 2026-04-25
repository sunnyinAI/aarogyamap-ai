"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";
import { AlertTriangle, BarChart3, Loader2, MapPin } from "lucide-react";
import { DesertSummary } from "@/lib/types";
import IndiaMapMock from "./IndiaMapMock";

const RISK_COLORS = {
  high: "#ef4444",
  medium: "#f59e0b",
  low: "#10b981",
};

const CAP_COLORS = ["#22d3ee", "#818cf8", "#10b981", "#f59e0b", "#ef4444", "#ec4899", "#8b5cf6", "#06b6d4", "#84cc16"];

export default function DesertDashboard() {
  const [summary, setSummary] = useState<DesertSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/deserts")
      .then((r) => r.json())
      .then(setSummary)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 gap-3 text-slate-400">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="text-sm">Analyzing healthcare deserts...</span>
      </div>
    );
  }

  if (!summary) return null;

  const riskDistribution = [
    { name: "High Risk", value: summary.regions.filter((r) => r.riskLevel === "high").length, color: "#ef4444" },
    { name: "Medium Risk", value: summary.regions.filter((r) => r.riskLevel === "medium").length, color: "#f59e0b" },
    { name: "Covered", value: summary.regions.filter((r) => r.riskLevel === "low").length, color: "#10b981" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="deserts-deepdive">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">Healthcare Desert Dashboard</h2>
          <p className="text-xs text-slate-400">
            District-level capability gaps and high-risk regions
          </p>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="glass rounded-xl p-4 border border-white/5">
          <div className="text-2xl font-bold text-white">{summary.totalFacilities}</div>
          <div className="text-xs text-slate-400 mt-1">Facilities Analyzed</div>
        </div>
        <div className="glass rounded-xl p-4 border border-red-500/20">
          <div className="text-2xl font-bold text-red-400">{summary.highRiskDistricts}</div>
          <div className="text-xs text-slate-400 mt-1">High-Risk Districts</div>
        </div>
        <div className="glass rounded-xl p-4 border border-amber-500/20">
          <div className="text-2xl font-bold text-amber-400">
            {summary.regions.filter((r) => r.riskLevel === "medium").length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Medium-Risk Districts</div>
        </div>
        <div className="glass rounded-xl p-4 border border-emerald-500/20">
          <div className="text-2xl font-bold text-emerald-400">
            {summary.regions.filter((r) => r.riskLevel === "low").length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Covered Districts</div>
        </div>
      </div>

      {/* Critical deserts */}
      {summary.criticalDeserts.length > 0 && (
        <div className="glass rounded-2xl p-4 border border-red-500/15 mb-6">
          <div className="text-xs font-semibold text-red-400 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-3.5 h-3.5" />
            Critical Desert Alerts
          </div>
          <div className="space-y-2">
            {summary.criticalDeserts.map((d, i) => (
              <div key={i} className="text-xs text-red-200/80 flex items-start gap-2">
                <span className="text-red-400 mt-0.5">•</span>
                {d}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map mock */}
        <div className="lg:col-span-2">
          <div className="glass rounded-2xl p-4 border border-white/5">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-slate-200">Regional Risk Map</span>
            </div>
            <IndiaMapMock regions={summary.regions} />
          </div>
        </div>

        {/* Risk distribution pie */}
        <div className="glass rounded-2xl p-4 border border-white/5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-slate-200">Risk Distribution</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
              >
                {riskDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} opacity={0.85} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#0d1426",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                  fontSize: "12px",
                }}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(value) => (
                  <span className="text-xs text-slate-300">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Capability coverage chart */}
      <div className="mt-6 glass rounded-2xl p-4 border border-white/5">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-medium text-slate-200">
            Critical Capability Coverage by District
          </span>
          <span className="text-xs text-slate-500">(% districts covered)</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={summary.capabilityCoverage}
            margin={{ top: 5, right: 10, left: 0, bottom: 40 }}
          >
            <XAxis
              dataKey="capability"
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              angle={-30}
              textAnchor="end"
              interval={0}
            />
            <YAxis
              tick={{ fontSize: 10, fill: "#94a3b8" }}
              tickFormatter={(v) => `${v}%`}
              domain={[0, 100]}
            />
            <Tooltip
              contentStyle={{
                background: "#0d1426",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "#e2e8f0",
                fontSize: "12px",
              }}
              formatter={(value: number) => [`${value}%`, "Coverage"]}
            />
            <Bar dataKey="coveragePercent" radius={[4, 4, 0, 0]}>
              {summary.capabilityCoverage.map((entry, i) => (
                <Cell
                  key={i}
                  fill={
                    entry.coveragePercent >= 70
                      ? "#10b981"
                      : entry.coveragePercent >= 40
                      ? "#f59e0b"
                      : "#ef4444"
                  }
                  opacity={0.8}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* District table */}
      <div className="mt-6 glass rounded-2xl border border-white/5 overflow-hidden">
        <div className="px-4 py-3 border-b border-white/5">
          <span className="text-sm font-medium text-slate-200">
            District Risk Summary
          </span>
        </div>
        <div className="divide-y divide-white/5 max-h-64 overflow-y-auto scrollbar-thin">
          {summary.regions.map((region, i) => (
            <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-white/2 transition-colors">
              <div
                className="flex-shrink-0 w-2 h-2 rounded-full mt-1.5"
                style={{ backgroundColor: RISK_COLORS[region.riskLevel] }}
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-slate-200">
                  {region.district}, {region.state}
                </div>
                {region.insights[0] && (
                  <div className="text-[10px] text-slate-500 mt-0.5 truncate">
                    {region.insights[0]}
                  </div>
                )}
              </div>
              <div className="flex-shrink-0 flex items-center gap-2">
                <span className="text-[10px] text-slate-500">
                  {region.facilityCount} {region.facilityCount === 1 ? "facility" : "facilities"}
                </span>
                <span
                  className="text-[10px] font-medium capitalize px-2 py-0.5 rounded-full"
                  style={{
                    color: RISK_COLORS[region.riskLevel],
                    background: `${RISK_COLORS[region.riskLevel]}18`,
                  }}
                >
                  {region.riskLevel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
