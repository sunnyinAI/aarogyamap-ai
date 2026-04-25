"use client";

import { SCENARIO_QUERIES } from "@/data/queries";

interface ScenarioButtonsProps {
  onSelect: (query: string) => void;
}

export default function ScenarioButtons({ onSelect }: ScenarioButtonsProps) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
      {SCENARIO_QUERIES.map((scenario) => (
        <button
          key={scenario.id}
          onClick={() => onSelect(scenario.query)}
          className="rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3 py-1.5 text-xs font-medium text-cyan-300 transition hover:border-cyan-400/35 hover:bg-cyan-500/10 hover:text-cyan-200"
        >
          {scenario.label}
        </button>
      ))}
    </div>
  );
}
