"use client";

import { ArrowRight, BarChart3, Heart, Map, Search } from "lucide-react";
import ScenarioButtons from "./ScenarioButtons";

interface HeroSectionProps {
  onRunQuery: () => void;
  onViewDeserts: () => void;
  onScenarioSelect: (query: string) => void;
}

export default function HeroSection({
  onRunQuery,
  onViewDeserts,
  onScenarioSelect,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden px-4 py-20 text-center">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/5 blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 h-[300px] w-[300px] rounded-full bg-blue-500/5 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-4xl">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 px-4 py-2 text-sm font-medium text-cyan-400 glass">
          <Heart className="h-4 w-4" />
          <span>1.4 Billion Lives. Every Facility. One Trusted Map.</span>
        </div>

        <h2 className="mb-6 text-5xl font-bold leading-tight text-white sm:text-6xl">
          Find the care that <span className="text-gradient">actually exists.</span>
        </h2>

        <p className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-slate-400 sm:text-xl">
          AI that verifies hospitals, detects false claims, and maps healthcare deserts.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button onClick={onRunQuery} className="btn-primary text-base">
            <Search className="h-5 w-5" />
            Run Healthcare Query
            <ArrowRight className="h-4 w-4" />
          </button>
          <button onClick={onViewDeserts} className="btn-secondary text-base">
            <BarChart3 className="h-5 w-5" />
            View Medical Deserts
          </button>
        </div>

        <ScenarioButtons onSelect={onScenarioSelect} />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: Map, value: "10,000+", label: "Facility Records" },
            { icon: Heart, value: "30+", label: "Capabilities Extracted" },
            { icon: Search, value: "Trust", label: "Score 0-100" },
            { icon: BarChart3, value: "Evidence", label: "Backed Results" },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="glass rounded-xl p-4 text-center">
              <Icon className="mx-auto mb-2 h-5 w-5 text-cyan-400" />
              <div className="text-lg font-bold text-white">{value}</div>
              <div className="text-xs text-slate-400">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
