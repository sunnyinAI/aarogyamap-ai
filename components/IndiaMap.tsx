"use client";

import { useMemo, useState } from "react";
import { MapFacility } from "@/data/facilities";
import { MapPin } from "lucide-react";

interface IndiaMapProps {
  facilities: MapFacility[];
}

const LAT_RANGE: [number, number] = [8, 37.5];
const LNG_RANGE: [number, number] = [68, 97];

type PinTone = "green" | "yellow" | "red" | "gray";

function getPinTone(facility: MapFacility): PinTone {
  if (facility.type === "desert") return "gray";
  if (facility.trustScore >= 75 && facility.contradictions.length === 0) return "green";
  if (facility.trustScore >= 55) return "yellow";
  return "red";
}

const PIN_COLOR_MAP: Record<PinTone, string> = {
  green: "#10b981",
  yellow: "#f59e0b",
  red: "#ef4444",
  gray: "#64748b",
};

export default function IndiaMap({ facilities }: IndiaMapProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const mapPoints = useMemo(
    () =>
      facilities.map((facility) => {
        const x = ((facility.lng - LNG_RANGE[0]) / (LNG_RANGE[1] - LNG_RANGE[0])) * 100;
        const y = (1 - (facility.lat - LAT_RANGE[0]) / (LAT_RANGE[1] - LAT_RANGE[0])) * 100;
        const pinTone = getPinTone(facility);
        return { facility, x, y, pinTone };
      }),
    [facilities]
  );

  const active = mapPoints.find((entry) => entry.facility.id === activeId);

  return (
    <div className="glass rounded-2xl border border-white/5 p-4">
      <div className="mb-3 flex items-center gap-2">
        <MapPin className="h-4 w-4 text-cyan-400" />
        <h3 className="text-sm font-semibold text-white">India Healthcare Signal Map</h3>
      </div>

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-cyan-500/15 bg-[#0b1222]">
        <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full">
          <path
            d="M16 10 C30 8, 42 7, 58 11 C67 13, 76 16, 85 22 C90 27, 90 33, 86 39 C81 47, 77 57, 70 64 C62 71, 56 76, 48 76 C40 75, 34 71, 29 65 C24 58, 18 48, 15 38 C13 30, 13 18, 16 10 Z"
            fill="rgba(34,211,238,0.05)"
            stroke="rgba(34,211,238,0.35)"
            strokeWidth="0.5"
          />
        </svg>

        {mapPoints.map(({ facility, x, y, pinTone }) => {
          const color = PIN_COLOR_MAP[pinTone];
          const isActive = activeId === facility.id;
          return (
            <button
              key={facility.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
              onMouseEnter={() => setActiveId(facility.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(facility.id)}
              onBlur={() => setActiveId(null)}
              aria-label={`${facility.name} in ${facility.state}`}
            >
              <span
                className="block h-3.5 w-3.5 rounded-full border border-white/40 shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                style={{
                  backgroundColor: color,
                  transform: isActive ? "scale(1.25)" : "scale(1)",
                  transition: "transform 120ms ease",
                }}
              />
            </button>
          );
        })}

        {active && (
          <div
            className="pointer-events-none absolute z-20 w-52 -translate-x-1/2 rounded-lg border border-white/10 bg-[#0d1426]/95 p-2.5 text-xs shadow-xl"
            style={{
              left: `${active.x}%`,
              top: `${Math.max(8, active.y - 10)}%`,
            }}
          >
            <div className="font-semibold text-slate-100">{active.facility.name}</div>
            <div className="mt-0.5 text-slate-400">
              {active.facility.city}, {active.facility.state}
            </div>
            <div className="mt-1 text-cyan-300">Trust Score: {active.facility.trustScore}</div>
          </div>
        )}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] sm:grid-cols-4">
        {[
          { label: "Trusted", color: PIN_COLOR_MAP.green },
          { label: "Medium", color: PIN_COLOR_MAP.yellow },
          { label: "Risk", color: PIN_COLOR_MAP.red },
          { label: "Desert", color: PIN_COLOR_MAP.gray },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1.5 text-slate-400">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
