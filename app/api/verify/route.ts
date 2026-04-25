import { NextRequest, NextResponse } from "next/server";
import { VerifyRequestSchema } from "@/lib/schema";
import { verifyWithTavily } from "@/lib/tavily";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = VerifyRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { facilityName, district, state, capabilities } = parsed.data;
    const result = await verifyWithTavily(facilityName, district, state, capabilities);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Verify error:", error);
    return NextResponse.json(
      {
        verified: false,
        sources: [],
        note: "Verification service unavailable",
      },
      { status: 500 }
    );
  }
}
