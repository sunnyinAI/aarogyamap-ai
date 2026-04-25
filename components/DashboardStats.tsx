"use client";

import { AlertTriangle, CheckCircle2, Hospital, MapPinned } from "lucide-react";

const STATS = [
  { label: "Total Facilities", value: "10,000+", icon: Hospital, tone: "text-cyan-300 border-cyan-500/20" },
  { label: "Trusted", value: "6,420", icon: CheckCircle2, tone: "text-emerald-300 border-emerald-500/20" },
  { label: "At Risk", value: "2,010", icon: AlertTriangle, tone: "text-amber-300 border-amber-500/20" },
  { label: "Deserts", value: "1,570", icon: MapPinned, tone: "text-red-300 border-red-500/20" },
];

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {STATS.map((item) => (
        <div key={item.label} className={`glass rounded-2xl border p-4 ${item.tone}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">{item.label}</span>
            <item.icon className="h-4 w-4" />
          </div>
          <div className="mt-3 text-2xl font-bold text-white">{item.value}</div>
        </div>
      ))}
    </div>
  );
}
