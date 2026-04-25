import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "AarogyaMap AI",
    version: "1.0.0",
    features: {
      localSearch: true,
      tavilyEnabled: !!process.env.TAVILY_API_KEY,
      openaiEnabled: !!process.env.GEMINI_API_KEY,
      geminiEnabled: !!process.env.GEMINI_API_KEY,
    },
    timestamp: new Date().toISOString(),
  });
}
