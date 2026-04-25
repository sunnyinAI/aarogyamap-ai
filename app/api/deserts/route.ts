import { NextResponse } from "next/server";
import { analyzeDeserts } from "@/lib/desertAnalyzer";

export async function GET() {
  try {
    const summary = analyzeDeserts();
    return NextResponse.json(summary);
  } catch (error) {
    console.error("Desert analysis error:", error);
    return NextResponse.json(
      { error: "Desert analysis failed", message: String(error) },
      { status: 500 }
    );
  }
}
