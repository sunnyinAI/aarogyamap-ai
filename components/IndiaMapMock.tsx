"use client";

import { DesertRegion } from "@/lib/types";

interface IndiaMapMockProps {
  regions: DesertRegion[];
}

const STATE_POSITIONS: Record<string, { x: number; y: number; abbr: string }> = {
  "Jammu and Kashmir": { x: 18, y: 8, abbr: "J&K" },
  "Himachal Pradesh": { x: 25, y: 14, abbr: "HP" },
  Punjab: { x: 20, y: 17, abbr: "PB" },
  Uttarakhand: { x: 32, y: 16, abbr: "UK" },
  Haryana: { x: 24, y: 22, abbr: "HR" },
  Delhi: { x: 27, y: 23, abbr: "DL" },
  Rajasthan: { x: 18, y: 32, abbr: "RJ" },
  "Uttar Pradesh": { x: 38, y: 28, abbr: "UP" },
  Bihar: { x: 52, y: 30, abbr: "BR" },
  Jharkhand: { x: 54, y: 38, abbr: "JH" },
  "West Bengal": { x: 62, y: 34, abbr: "WB" },
  Assam: { x: 72, y: 22, abbr: "AS" },
  Gujarat: { x: 12, y: 40, abbr: "GJ" },
  "Madhya Pradesh": { x: 32, y: 40, abbr: "MP" },
  Chhattisgarh: { x: 46, y: 44, abbr: "CG" },
  Odisha: { x: 57, y: 44, abbr: "OD" },
  Maharashtra: { x: 25, y: 55, abbr: "MH" },
  Telangana: { x: 38, y: 57, abbr: "TS" },
  "Andhra Pradesh": { x: 42, y: 65, abbr: "AP" },
  Karnataka: { x: 28, y: 68, abbr: "KA" },
  "Tamil Nadu": { x: 38, y: 78, abbr: "TN" },
  Kerala: { x: 28, y: 80, abbr: "KL" },
  Goa: { x: 20, y: 66, abbr: "GA" },
};

const RISK_COLORS = {
  high: "#ef4444",
  medium: "#f59e0b",
  low: "#10b981",
};

export default function IndiaMapMock({ regions }: IndiaMapMockProps) {
  const regionMap = new Map<string, DesertRegion>();
  for (const r of regions) {
    regionMap.set(r.state, r);
  }

  const stateEntries = Object.entries(STATE_POSITIONS);

  return (
    <div className="relative w-full" style={{ paddingBottom: "90%" }}>
      <div className="absolute inset-0">
        <svg viewBox="0 0 100 90" className="w-full h-full">
          {/* Background */}
          <rect width="100" height="90" fill="transparent" />

          {/* India outline (simplified decorative) */}
          <path
            d="M 15 10 Q 60 5 80 15 Q 90 25 85 45 Q 80 60 70 75 Q 55 88 40 88 Q 25 88 18 75 Q 8 60 10 40 Q 8 25 15 10 Z"
            fill="rgba(99,179,237,0.03)"
            stroke="rgba(99,179,237,0.1)"
            strokeWidth="0.5"
          />

          {stateEntries.map(([stateName, pos]) => {
            const region = regionMap.get(stateName);
            const riskLevel = region?.riskLevel ?? "low";
            const color = region ? RISK_COLORS[riskLevel] : "#334155";
            const hasData = !!region;

            return (
              <g key={stateName}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={hasData ? 4.5 : 3.5}
                  fill={color}
                  fillOpacity={hasData ? 0.85 : 0.3}
                  stroke={color}
                  strokeOpacity={hasData ? 0.5 : 0.2}
                  strokeWidth="0.5"
                />
                {hasData && riskLevel === "high" && (
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={7}
                    fill="none"
                    stroke={color}
                    strokeOpacity={0.25}
                    strokeWidth="0.8"
                  />
                )}
                <text
                  x={pos.x}
                  y={pos.y + 7.5}
                  textAnchor="middle"
                  fontSize="3"
                  fill={hasData ? "#e2e8f0" : "#475569"}
                  fontWeight={hasData ? "600" : "400"}
                >
                  {pos.abbr}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-2 right-2 flex flex-col gap-1.5">
          {[
            { color: "#ef4444", label: "High Risk" },
            { color: "#f59e0b", label: "Medium Risk" },
            { color: "#10b981", label: "Covered" },
            { color: "#334155", label: "No Data" },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-[10px] text-slate-400">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
