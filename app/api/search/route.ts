import { NextRequest, NextResponse } from "next/server";
import { SearchRequestSchema } from "@/lib/schema";
import { parseQuery } from "@/lib/queryParser";
import { search } from "@/lib/searchEngine";
import { analyzeDeserts } from "@/lib/desertAnalyzer";
import { enhanceSearchResults } from "@/lib/openai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = SearchRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { query, filters } = parsed.data;
    const parsedQuery = parseQuery(query);
    const localResults = search(parsedQuery, filters, 12);
    const results = await enhanceSearchResults(parsedQuery, localResults);

    // Get desert insights for the queried region
    const desertSummary = analyzeDeserts();
    const desertInsights = {
      highRiskDistricts: desertSummary.highRiskDistricts,
      criticalDeserts: desertSummary.criticalDeserts.slice(0, 3),
      capabilityCoverage: desertSummary.capabilityCoverage.slice(0, 6),
    };

    return NextResponse.json({
      parsedQuery,
      results,
      desertInsights,
    });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Search failed", message: String(error) },
      { status: 500 }
    );
  }
}
