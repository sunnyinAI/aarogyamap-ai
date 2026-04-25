import { TavilySource, VerificationResult } from "./types";

export async function verifyWithTavily(
  facilityName: string,
  district: string,
  state: string,
  capabilities: string[]
): Promise<VerificationResult> {
  const apiKey = process.env.TAVILY_API_KEY;

  if (!apiKey) {
    return {
      verified: false,
      sources: [],
      note: "External web verification unavailable — local evidence only. Set TAVILY_API_KEY to enable.",
    };
  }

  try {
    const capabilityStr = capabilities.slice(0, 3).join(" ");
    const query = `${facilityName} ${district} ${state} hospital ${capabilityStr}`;

    const response = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        api_key: apiKey,
        query,
        search_depth: "basic",
        max_results: 3,
        include_answer: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`Tavily API error: ${response.status}`);
    }

    const data = await response.json();
    const sources: TavilySource[] = (data.results ?? []).slice(0, 3).map(
      (r: { title?: string; url?: string; content?: string }) => ({
        title: r.title ?? "Untitled",
        url: r.url ?? "",
        snippet: r.content ? r.content.slice(0, 200) : "No snippet available",
      })
    );

    const verified = sources.length > 0;
    const note = verified
      ? `Found ${sources.length} web source(s) referencing this facility`
      : "No web sources found for this facility — data is unverified externally";

    return { verified, sources, note };
  } catch (error) {
    console.error("Tavily verification failed:", error);
    return {
      verified: false,
      sources: [],
      note: "External verification failed — proceeding with local evidence only.",
    };
  }
}
