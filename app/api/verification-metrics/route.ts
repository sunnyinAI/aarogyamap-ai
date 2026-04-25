import { NextResponse } from "next/server";
import { getFacilityStore } from "@/lib/searchEngine";
import { getVerificationBenchmarkMetrics } from "@/lib/verificationMetrics";
import SAMPLE_FACILITIES from "@/lib/sampleData";

export async function GET() {
  try {
    const activeFacilities = getFacilityStore();
    const facilities = activeFacilities.length > 0 ? activeFacilities : SAMPLE_FACILITIES;
    const metrics = getVerificationBenchmarkMetrics(facilities);

    return NextResponse.json({
      ...metrics,
      source: activeFacilities.length > 0 ? "active_dataset" : "sample_dataset",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to compute verification metrics", message: String(error) },
      { status: 500 }
    );
  }
}
