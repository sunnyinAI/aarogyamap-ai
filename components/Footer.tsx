"use client";

import { Activity, AlertTriangle, Github, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">AarogyaMap AI</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Turning messy facility records into trusted healthcare intelligence for
              India&apos;s 1.4 billion people.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-300 mb-3">
              Built for Hack-Nation
            </h4>
            <div className="space-y-1.5 text-xs text-slate-500">
              <div>Challenge: Serving A Nation</div>
              <div>Agentic Healthcare Maps</div>
              <div>1.4 Billion Lives</div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-300 mb-3">
              Tech Stack
            </h4>
            <div className="space-y-1.5 text-xs text-slate-500">
              <div>Next.js 14 App Router · TypeScript</div>
              <div>Tailwind CSS · Recharts · Zod</div>
              <div>Gemini (optional) · Tavily (optional)</div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-amber-400/80 glass rounded-lg px-3 py-2 border border-amber-500/15">
            <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
            <span>
              Not a medical diagnosis tool. For emergencies, contact local emergency
              services (112). This prototype supports discovery and planning only.
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-400" /> for India
            </span>
            <span>·</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-slate-300 transition-colors"
            >
              <Github className="w-3 h-3" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
