"use client";

import { useEffect, useRef, useState } from "react";
import { SearchResponse, SearchResult } from "@/lib/types";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import StatsCards from "@/components/StatsCards";
import SearchPanel, { SearchPanelHandle } from "@/components/SearchPanel";
import FacilityCard from "@/components/FacilityCard";
import FacilityDetailModal from "@/components/FacilityDetailModal";
import AuditTrailModal from "@/components/AuditTrailModal";
import WhyRankedModal from "@/components/WhyRankedModal";
import IndiaMap from "@/components/IndiaMap";
import DesertStats from "@/components/DesertStats";
import QueryInterpreter from "@/components/QueryInterpreter";
import KeywordComparison from "@/components/KeywordComparison";
import VerificationBenchmarkPanel from "@/components/VerificationBenchmarkPanel";
import DesertSeverityPanel from "@/components/DesertSeverityPanel";
import DesertDashboard from "@/components/DesertDashboard";
import SystemArchitecture from "@/components/SystemArchitecture";
import UploadDataset from "@/components/UploadDataset";
import Footer from "@/components/Footer";
import { AlertTriangle, ChevronDown, Search } from "lucide-react";
import { MAP_FACILITIES } from "@/data/facilities";
import { SCENARIO_QUERIES } from "@/data/queries";

export default function Home() {
  const [searchResponse, setSearchResponse] = useState<SearchResponse | null>(null);
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);
  const [auditTrailResult, setAuditTrailResult] = useState<SearchResult | null>(null);
  const [whyRankedResult, setWhyRankedResult] = useState<SearchResult | null>(null);
  const [demoMode, setDemoMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const searchPanelRef = useRef<SearchPanelHandle>(null);
  const latestResultsRef = useRef<SearchResult[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const desertRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleResults = (response: SearchResponse) => {
    setSearchResponse(response);
    latestResultsRef.current = response.results;
    setShowAll(false);
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const visibleResults = showAll
    ? (searchResponse?.results ?? [])
    : (searchResponse?.results ?? []).slice(0, 6);

  const runScenarioQuery = async (query: string) => {
    scrollTo(searchRef);
    await searchPanelRef.current?.runQuery(query);
  };

  useEffect(() => {
    if (!demoMode) return;

    let mounted = true;
    let cycleIndex = 0;

    const runCycle = async () => {
      if (!mounted) return;
      const scenario = SCENARIO_QUERIES[cycleIndex % SCENARIO_QUERIES.length];
      cycleIndex += 1;
      await runScenarioQuery(scenario.query);

      setTimeout(() => {
        if (!mounted) return;
        const top = latestResultsRef.current[0];
        if (top) setWhyRankedResult(top);
      }, 2600);

      setTimeout(() => {
        if (!mounted) return;
        setWhyRankedResult(null);
        const top = latestResultsRef.current[0];
        if (top) setAuditTrailResult(top);
      }, 5200);

      setTimeout(() => {
        if (!mounted) return;
        setAuditTrailResult(null);
        scrollTo(desertRef);
      }, 7800);
    };

    runCycle();
    const interval = setInterval(runCycle, 13000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [demoMode]);

  const ResultSkeleton = () => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="glass rounded-2xl border border-white/10 p-5 animate-pulse">
          <div className="h-4 w-2/3 rounded bg-slate-700/60" />
          <div className="mt-2 h-3 w-1/2 rounded bg-slate-700/40" />
          <div className="mt-4 h-3 w-full rounded bg-slate-700/40" />
          <div className="mt-2 h-3 w-5/6 rounded bg-slate-700/30" />
          <div className="mt-4 flex gap-2">
            <div className="h-6 w-24 rounded bg-slate-700/40" />
            <div className="h-6 w-24 rounded bg-slate-700/40" />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        demoMode={demoMode}
        onToggleDemoMode={() => setDemoMode((prev) => !prev)}
      />

      <main className="flex-1">
        {/* Hero */}
        <HeroSection
          onRunQuery={() => scrollTo(searchRef)}
          onViewDeserts={() => scrollTo(desertRef)}
          onScenarioSelect={runScenarioQuery}
        />

        {/* Stats */}
        <StatsCards />

        {/* Search */}
        <div ref={searchRef}>
          <SearchPanel
            ref={searchPanelRef}
            onResults={handleResults}
            isLoading={isLoading}
            setLoading={setIsLoading}
          />
        </div>

        {/* Results */}
        {(isLoading || searchResponse) && (
          <section
            id="results"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
          >
            {isLoading ? (
              <ResultSkeleton />
            ) : searchResponse ? (
              <>
                {/* Query interpretation */}
                <QueryInterpreter parsedQuery={searchResponse.parsedQuery} />

                {/* Desert insights ribbon */}
                {searchResponse.desertInsights.criticalDeserts &&
                  searchResponse.desertInsights.criticalDeserts.length > 0 && (
                    <div className="glass rounded-xl p-3 border border-amber-500/15 mb-5 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-amber-200/80">
                        <span className="font-semibold text-amber-300">
                          Desert Alert:{" "}
                        </span>
                        {searchResponse.desertInsights.criticalDeserts[0]}
                      </div>
                    </div>
                  )}

                {/* Results header */}
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-white flex items-center gap-2">
                    <Search className="w-4 h-4 text-cyan-400" />
                    {searchResponse.results.length} Facilities Found
                  </h2>
                  <span className="text-xs text-slate-500">
                    Ranked by capability match + trust score
                  </span>
                </div>

                {searchResponse.results.length === 0 ? (
                  <div className="text-center py-16 text-slate-400">
                    <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">
                      No facilities found matching your query.
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Try broadening your search or removing filters.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                      {visibleResults.map((result, i) => (
                        <FacilityCard
                          key={result.facility.id}
                          result={result}
                          rank={i + 1}
                          onViewDetails={setSelectedResult}
                          onViewAuditTrail={setAuditTrailResult}
                          onViewWhyRanked={setWhyRankedResult}
                        />
                      ))}
                    </div>

                    {!showAll &&
                      searchResponse.results.length > 6 && (
                        <div className="flex justify-center mt-6">
                          <button
                            onClick={() => setShowAll(true)}
                            className="btn-secondary text-sm"
                          >
                            Show all {searchResponse.results.length} results
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                  </>
                )}
              </>
            ) : null}
          </section>
        )}

        <KeywordComparison response={searchResponse} />
        <VerificationBenchmarkPanel />

        {/* Phase 2: Map + Desert Intelligence */}
        <section
          ref={desertRef}
          id="deserts"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
        >
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white">India Healthcare Intelligence</h2>
            <p className="mt-1 text-sm text-slate-400">
              Facility trust map with medical desert analytics and risk trends
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <IndiaMap facilities={MAP_FACILITIES} />
            <DesertStats />
          </div>
        </section>
        <DesertSeverityPanel />

        {/* Existing deep-dive desert dashboard */}
        <div>
          <DesertDashboard />
        </div>

        {/* Architecture */}
        <SystemArchitecture />

        {/* Upload */}
        <UploadDataset />
      </main>

      <Footer />

      {/* Detail Modal */}
      <FacilityDetailModal
        result={selectedResult}
        onClose={() => setSelectedResult(null)}
      />
      <AuditTrailModal
        result={auditTrailResult}
        onClose={() => setAuditTrailResult(null)}
      />
      <WhyRankedModal
        result={whyRankedResult}
        onClose={() => setWhyRankedResult(null)}
      />
    </div>
  );
}
