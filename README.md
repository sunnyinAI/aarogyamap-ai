# AarogyaMap AI

From noisy facility records to verified healthcare intelligence.

Built for the **Hack-Nation Global AI Hackathon** (Serving A Nation).

## Problem Statement

India has thousands of registered healthcare facilities, but real-world capability visibility is weak. Records are often outdated, contradictory, or non-standardized. For families, frontline workers, and planners, this leads to delayed referrals and unsafe assumptions in emergencies.

## Why This Matters

- Reduces time-to-care in urgent scenarios
- Surfaces false or weakly supported claims
- Highlights district-level healthcare deserts for policy action
- Provides explainable, evidence-linked recommendations

## Features

- Natural-language healthcare search with structured query interpretation
- Capability extraction for ICU, oxygen, trauma, surgery, dialysis, oncology, neonatal care, and more
- Trust Score (`0-100`) with contradiction and warning engine
- Facility explainability:
  - `View Audit Trail`
  - `Why Ranked?`
- India healthcare intelligence section:
  - color-coded facility signal map
  - desert analytics and trend charts
- Demo Mode (auto story flow for judging)
- Admin dashboard at `/dashboard`
- Dataset ingestion (`JSON`, `CSV`, `XLSX`)
- Optional Gemini enhancement with local fallback mode

## Architecture

```text
Ingested Records
  -> Capability Extractor (rule-based + optional Gemini)
  -> Contradiction Engine
  -> Trust Scoring Engine
  -> Query Parser
  -> Ranking + Evidence Trail
  -> Desert Analyzer
  -> REST API (Next.js App Router)
  -> UI (Search, Explainability, Map, Dashboard)
```

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Recharts
- Framer Motion
- Zod
- `@google/generative-ai` (optional enhancement)

## Screenshots (Placeholders)

- `docs/screenshots/home.png`
- `docs/screenshots/search-results.png`
- `docs/screenshots/audit-trail.png`
- `docs/screenshots/desert-map.png`
- `docs/screenshots/dashboard.png`

## How to Run

### 1) Install

```bash
npm install
```

### 2) Configure env

```bash
cp .env.example .env.local
```

```env
GEMINI_API_KEY=            # optional
GEMINI_MODEL=gemini-1.5-flash
TAVILY_API_KEY=            # optional
NEXT_PUBLIC_APP_NAME=AarogyaMap AI
```

### 3) Start dev server

```bash
npm run dev -- -p 3004
```

Open [http://localhost:3004](http://localhost:3004)

### 4) Production build

```bash
npm run build
PORT=3004 npm start
```

## API Routes

- `GET /api/health`
- `POST /api/search`
- `GET /api/deserts`
- `POST /api/verify`
- `POST /api/ingest`

## Future Vision

- Integrate state/national public health registries
- Add real geospatial nearest-referral routing
- Launch multilingual field-worker mobile experience
- Add district alert subscriptions and escalation workflows
- Add institutional verification workflows for hospitals
