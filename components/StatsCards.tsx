"use client";

import { Activity, CheckCircle, Database, Map, Shield, Zap } from "lucide-react";

const stats = [
  {
    icon: Database,
    value: "10,000+",
    label: "Facility Records Supported",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    icon: Activity,
    value: "30+",
    label: "Medical Capabilities Detected",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    icon: Shield,
    value: "0–100",
    label: "Trust Score Range",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    icon: CheckCircle,
    value: "Evidence",
    label: "Backed Recommendations",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    icon: Map,
    value: "Desert",
    label: "Gap Intelligence",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: Zap,
    value: "Agentic",
    label: "Audit Trail",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
  },
];

export default function StatsCards() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {stats.map(({ icon: Icon, value, label, color, bg, border }) => (
          <div
            key={label}
            className={`glass rounded-2xl p-4 border ${border} flex flex-col gap-2`}
          >
            <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center`}>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <div className={`text-xl font-bold ${color}`}>{value}</div>
            <div className="text-[11px] text-slate-400 leading-tight">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
