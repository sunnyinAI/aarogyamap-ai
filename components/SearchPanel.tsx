"use client";

import { forwardRef, useImperativeHandle, useState } from "react";
import { Loader2, Search, Sliders, X } from "lucide-react";
import { SearchResponse } from "@/lib/types";
import QueryExamples from "./QueryExamples";

interface SearchPanelProps {
  onResults: (response: SearchResponse) => void;
  isLoading: boolean;
  setLoading: (v: boolean) => void;
}

export interface SearchPanelHandle {
  runQuery: (query: string) => Promise<void>;
}

const SearchPanel = forwardRef<SearchPanelHandle, SearchPanelProps>(function SearchPanel(
  { onResults, isLoading, setLoading },
  ref
) {
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [stateFilter, setStateFilter] = useState("");
  const [minTrust, setMinTrust] = useState("");

  const handleSearch = async (q?: string) => {
    const searchQuery = q ?? query;
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: searchQuery,
          filters: {
            state: stateFilter || undefined,
            minTrustScore: minTrust ? parseInt(minTrust) : undefined,
          },
        }),
      });

      if (!res.ok) throw new Error("Search failed");
      const data = await res.json();
      onResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExample = (q: string) => {
    setQuery(q);
    handleSearch(q);
  };

  useImperativeHandle(ref, () => ({
    runQuery: async (nextQuery: string) => {
      setQuery(nextQuery);
      await handleSearch(nextQuery);
    },
  }));

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="search">
      <div className="space-y-4">
        {/* Search bar */}
        <div className="relative glass rounded-2xl border border-white/10 focus-within:border-cyan-500/40 transition-all">
          <div className="flex items-center gap-3 p-4">
            <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Find nearest facility in Bihar with emergency surgery, oxygen, and high trust score..."
              className="flex-1 bg-transparent text-slate-200 placeholder-slate-500 outline-none text-sm"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="text-slate-500 hover:text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-1.5 rounded-lg transition-colors ${
                showFilters ? "text-cyan-400 bg-cyan-500/10" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Sliders className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleSearch()}
              disabled={isLoading || !query.trim()}
              className="flex-shrink-0 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed text-black text-sm font-semibold transition-colors flex items-center gap-2"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              {isLoading ? "Searching..." : "Search"}
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="px-4 pb-4 pt-0 border-t border-white/5 flex flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <label className="text-xs text-slate-400">State:</label>
                <input
                  type="text"
                  value={stateFilter}
                  onChange={(e) => setStateFilter(e.target.value)}
                  placeholder="Bihar, Delhi..."
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500/40 w-32"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-slate-400">Min Trust:</label>
                <input
                  type="number"
                  value={minTrust}
                  onChange={(e) => setMinTrust(e.target.value)}
                  placeholder="0–100"
                  min="0"
                  max="100"
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500/40 w-20"
                />
              </div>
            </div>
          )}
        </div>

        {/* Example queries */}
        <div>
          <p className="text-xs text-slate-500 mb-2">Try an example:</p>
          <QueryExamples onSelect={handleExample} />
        </div>
      </div>
    </section>
  );
});

export default SearchPanel;
