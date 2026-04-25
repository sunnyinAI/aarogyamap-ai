# AarogyaMap AI — Project Summary

**Challenge:** Serving A Nation — Agentic Healthcare Maps for 1.4 Billion Lives
**Hackathon:** Hack-Nation Global AI Hackathon

## Problem

India has over 10,000+ registered healthcare facilities, but most records are
unstructured, contradictory, and unverified. A family in rural Bihar cannot
easily discover which hospital nearby actually has ICU beds, oxygen, and a
qualified surgeon — versus one that merely claims to.

This gap between listed capability and actual capability costs lives.

## What AarogyaMap AI Does

AarogyaMap AI is an agentic healthcare intelligence system that:

1. **Extracts 30+ medical capabilities** from messy free-text facility records
   using a rule-based engine with optional LLM enhancement.

2. **Detects contradictions** — facilities claiming surgery without an
   anesthesiologist, ICUs without oxygen, dialysis camps without machines.

3. **Computes a 0–100 Trust Score** with evidence-weighted reasoning,
   contradiction penalties, and data quality signals.

4. **Answers natural-language queries** — "Find a trusted facility in Bihar
   for emergency appendectomy with oxygen" — and ranks results by capability
   match + trust + location proximity.

5. **Maps healthcare deserts** — districts without dialysis, oncology, or
   emergency trauma — giving policy planners actionable regional intelligence.

6. **Provides a full Agentic Audit Trail** for every recommendation, showing
   exactly how the system reached its conclusion.

## Technical Highlights

- Local rule engine with zero API dependencies
- Optional Gemini JSON-mode for enhanced extraction and reasoning
- Optional Tavily web verification for external signals
- Deployable on Vercel, runnable locally in under 60 seconds
- Built with Next.js 14 App Router, TypeScript, Tailwind, Recharts, Zod

## Impact Potential

Scaled to India's full facility database, AarogyaMap AI could reduce
discovery-to-care time for millions of patients in emergency situations,
expose capability fraud in government health records, and give district
administrators a real-time view of healthcare desert risk.
