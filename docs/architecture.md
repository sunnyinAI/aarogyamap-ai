# AarogyaMap AI — Technical Architecture

## Pipeline

```
Raw Facility Records
    │
    ▼
Capability Extraction Engine (lib/capabilityExtractor.ts)
  - 30+ capability patterns via regex
  - Optional Gemini JSON-mode enhancement
  - Per-field evidence extraction
  - Absent/Present/Uncertain classification
    │
    ▼
Contradiction Validator + Trust Scorer (lib/trustScorer.ts)
  - 20+ trust rules
  - Critical contradiction detection
  - Evidence-weighted scoring (0–100)
    │
    ▼
Query Parser (lib/queryParser.ts)
  - Natural language → structured intent
  - Location extraction (state/district/PIN)
  - Capability keywords mapping
  - Urgency/trust preference detection
    │
    ▼
Search & Ranking Engine (lib/searchEngine.ts)
  - Capability match scoring
  - Location proximity boosting
  - Trust score weighting
  - Contradiction penalty
    │
    ▼
Evidence Trail Builder (lib/evidence.ts)
  - Agentic audit steps
  - Recommendation generation
    │
    ▼
Desert Analyzer (lib/desertAnalyzer.ts)
  - District-level aggregation
  - Coverage gap detection
  - Risk level classification
    │
    ▼
REST API (app/api/)
  POST /api/search → full search pipeline
  GET  /api/deserts → desert analysis
  POST /api/verify → Tavily external verification
  POST /api/ingest → dataset upload/ingestion
  GET  /api/health → health check
    │
    ▼
Next.js UI (app/page.tsx + components/)
```

## Key Design Decisions

**No vendor lock-in:** The entire pipeline runs with zero API keys. Gemini
and Tavily are progressive enhancements, not dependencies.

**Evidence-first:** Every trust score and recommendation is traceable to
specific evidence sentences from the facility record. No black-box reasoning.

**Conservative by default:** When contradictions are detected, trust score
drops significantly. Uncertain capabilities are not counted as present.

**Scalable data model:** The FacilityRecord schema accommodates messy real-world
data with flexible optional fields. The ingestion API normalizes field names
to handle diverse dataset formats.
