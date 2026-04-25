"use client";

import { Activity, Globe, Zap } from "lucide-react";

interface HeaderProps {
  demoMode: boolean;
  onToggleDemoMode: () => void;
}

export default function Header({ demoMode, onToggleDemoMode }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0a0e1a]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#0a0e1a] animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-none">
                AarogyaMap <span className="text-gradient">AI</span>
              </h1>
              <p className="text-[10px] text-slate-500 leading-none mt-0.5">
                Hack-Nation Global AI Hackathon
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>Serving A Nation Challenge</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <Zap className="w-3 h-3" />
              Agentic Healthcare Intelligence
            </div>
            <button
              onClick={onToggleDemoMode}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                demoMode
                  ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                  : "border-slate-500/30 bg-slate-500/10 text-slate-300 hover:border-slate-400/40"
              }`}
            >
              Demo Mode {demoMode ? "ON" : "OFF"}
            </button>
          </div>
          <button
            onClick={onToggleDemoMode}
            className={`sm:hidden rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
              demoMode
                ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                : "border-slate-500/30 bg-slate-500/10 text-slate-300"
            }`}
          >
            Demo {demoMode ? "ON" : "OFF"}
          </button>
        </div>
      </div>
    </header>
  );
}
