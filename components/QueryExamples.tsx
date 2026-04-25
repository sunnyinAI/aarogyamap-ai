"use client";

const EXAMPLES = [
  { label: "Emergency surgery in Bihar", query: "Find nearest facility in Bihar with emergency surgery and oxygen support" },
  { label: "Dialysis near Patna", query: "Find dialysis support near Patna with high trust score" },
  { label: "Oncology deserts", query: "Show oncology deserts in eastern India" },
  { label: "ICU + oxygen", query: "ICU with oxygen support and ventilator in Uttar Pradesh" },
  { label: "Surgery claim, no anesthesiologist", query: "Which facilities claim advanced surgery but have no anesthesiologist" },
  { label: "Neonatal emergency", query: "Find neonatal emergency care with oxygen and ambulance in Bihar" },
  { label: "Trauma care gaps", query: "Which districts have trauma care gaps" },
  { label: "Trusted dialysis", query: "Trusted dialysis facility in Karnataka" },
];

interface QueryExamplesProps {
  onSelect: (query: string) => void;
}

export default function QueryExamples({ onSelect }: QueryExamplesProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {EXAMPLES.map(({ label, query }) => (
        <button
          key={label}
          onClick={() => onSelect(query)}
          className="px-3 py-1.5 rounded-full text-xs font-medium glass glass-hover border border-white/5 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/20 transition-all"
        >
          {label}
        </button>
      ))}
    </div>
  );
}
