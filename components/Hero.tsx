"use client";

import { ArrowRight, BarChart3, Heart, Map, Search } from "lucide-react";

interface HeroProps {
  onRunQuery: () => void;
  onViewDeserts: () => void;
}

export default function Hero({ onRunQuery, onViewDeserts }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-20 px-4 text-center">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-8">
          <Heart className="w-4 h-4" />
          <span>1.4 Billion Lives. Every Facility. One Trusted Map.</span>
        </div>

        <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
          Find the care that{" "}
          <span className="text-gradient">actually exists.</span>
        </h2>

        <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          An AI agent that turns messy Indian facility records into trusted
          healthcare maps — with evidence-backed recommendations, contradiction
          detection, and medical desert intelligence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={onRunQuery} className="btn-primary text-base">
            <Search className="w-5 h-5" />
            Run Healthcare Query
            <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={onViewDeserts} className="btn-secondary text-base">
            <BarChart3 className="w-5 h-5" />
            View Medical Deserts
          </button>
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: Map, value: "10,000+", label: "Facility Records" },
            { icon: Heart, value: "30+", label: "Capabilities Extracted" },
            { icon: Search, value: "Trust", label: "Score 0–100" },
            { icon: BarChart3, value: "Evidence", label: "Backed Results" },
          ].map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="glass rounded-xl p-4 text-center"
            >
              <Icon className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
              <div className="text-lg font-bold text-white">{value}</div>
              <div className="text-xs text-slate-400">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
