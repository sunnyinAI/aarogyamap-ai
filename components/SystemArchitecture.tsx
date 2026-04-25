"use client";

import { ArrowRight, Brain, Database, FileSearch, Map, Shield, Zap } from "lucide-react";

const PIPELINE = [
  {
    icon: Database,
    label: "Raw Facility Records",
    desc: "10,000+ unstructured records",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    icon: FileSearch,
    label: "Capability Extraction",
    desc: "30+ capabilities via regex + LLM",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    icon: Brain,
    label: "Validator Agent",
    desc: "Contradiction detection",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    icon: Shield,
    label: "Trust Scorer",
    desc: "0–100 evidence-weighted",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    icon: Zap,
    label: "Retrieval & Ranking",
    desc: "Query-matched + location boost",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: Map,
    label: "Evidence-Backed Map",
    desc: "Desert intelligence + audit trail",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
  },
];

export default function SystemArchitecture() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">System Architecture</h2>
        <p className="text-sm text-slate-400">
          Agentic pipeline from raw records to trusted healthcare intelligence
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 overflow-x-auto">
        {PIPELINE.map((step, i) => {
          const { icon: Icon } = step;
          return (
            <div key={step.label} className="flex items-center gap-2">
              <div
                className={`flex-shrink-0 glass rounded-xl p-3 border ${step.border} flex flex-col items-center gap-2 min-w-[110px] text-center`}
              >
                <div className={`w-9 h-9 rounded-lg ${step.bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${step.color}`} />
                </div>
                <div className={`text-xs font-semibold ${step.color} leading-tight`}>
                  {step.label}
                </div>
                <div className="text-[10px] text-slate-500 leading-tight">{step.desc}</div>
              </div>
              {i < PIPELINE.length - 1 && (
                <ArrowRight className="w-4 h-4 text-slate-600 flex-shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            title: "Local Rule Engine",
            desc: "Regex-based extraction works without any API keys. Reliable, deterministic, and instant.",
            status: "Always Active",
            color: "text-emerald-400",
          },
          {
            title: "Gemini Enhancement",
            desc: "When GEMINI_API_KEY is set, Gemini improves summaries and reasoning quality.",
            status: "Optional",
            color: "text-blue-400",
          },
          {
            title: "Tavily Verification",
            desc: "External web search validates facility claims against public sources.",
            status: "Optional",
            color: "text-violet-400",
          },
        ].map(({ title, desc, status, color }) => (
          <div key={title} className="glass rounded-2xl p-4 border border-white/5">
            <div className={`text-xs font-semibold ${color} mb-1 flex items-center gap-1.5`}>
              <span className={`w-1.5 h-1.5 rounded-full bg-current`} />
              {title} · {status}
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
