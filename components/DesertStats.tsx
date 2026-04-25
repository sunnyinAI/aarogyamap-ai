"use client";

import { DESERT_GAP_METRICS, DESERT_TREND_SERIES } from "@/data/deserts";
import { BarChart3 } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const TONE_STYLES = {
  red: {
    border: "border-red-500/20",
    text: "text-red-300",
    accent: "#ef4444",
  },
  amber: {
    border: "border-amber-500/20",
    text: "text-amber-300",
    accent: "#f59e0b",
  },
  violet: {
    border: "border-violet-500/20",
    text: "text-violet-300",
    accent: "#8b5cf6",
  },
  slate: {
    border: "border-slate-500/20",
    text: "text-slate-300",
    accent: "#64748b",
  },
};

export default function DesertStats() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {DESERT_GAP_METRICS.map((metric) => {
          const style = TONE_STYLES[metric.tone];
          return (
            <div key={metric.key} className={`glass rounded-xl border p-4 ${style.border}`}>
              <div className={`text-2xl font-bold ${style.text}`}>{metric.count}</div>
              <div className="mt-1 text-xs text-slate-300">{metric.label}</div>
              <div className="mt-1 text-[11px] text-slate-500">
                {metric.changePct}% improvement in last quarter
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass rounded-2xl border border-white/5 p-4">
        <div className="mb-3 flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-slate-100">Desert Gap Trend</h3>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={DESERT_TREND_SERIES}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="month" tick={{ fill: "#94a3b8", fontSize: 11 }} />
            <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                background: "#0d1426",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10,
                color: "#e2e8f0",
              }}
            />
            <Bar dataKey="dialysis" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
            <Bar dataKey="trauma" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="neonatal" stackId="a" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="oxygen" stackId="a" fill="#64748b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
