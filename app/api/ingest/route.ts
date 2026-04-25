import { NextRequest, NextResponse } from "next/server";
import { FacilityRecord } from "@/lib/types";
import { FacilityRecordSchema } from "@/lib/schema";
import { addFacilities } from "@/lib/searchEngine";

function normalizeRecord(raw: Record<string, unknown>): Partial<FacilityRecord> {
  // Field name normalization map
  const fieldMap: Record<string, keyof FacilityRecord> = {
    facility_name: "name",
    facilityname: "name",
    name: "name",
    facility_type: "facilityType",
    facilitytype: "facilityType",
    pin_code: "pinCode",
    pincode: "pinCode",
    pin: "pinCode",
    equipment_log: "equipmentLog",
    equipmentlog: "equipmentLog",
    staff_notes: "staffNotes",
    staffnotes: "staffNotes",
    availability_text: "availabilityText",
    availabilitytext: "availabilityText",
    services_text: "servicesText",
    servicestext: "servicesText",
    lat: "latitude",
    lng: "longitude",
    lon: "longitude",
  };

  const normalized: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(raw)) {
    const lowerKey = key.toLowerCase().replace(/\s+/g, "_");
    const mappedKey = fieldMap[lowerKey] ?? lowerKey;
    normalized[mappedKey] = value;
  }

  // Ensure required fields have defaults
  if (!normalized.id) {
    normalized.id = `imported-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }
  if (!normalized.notes) {
    normalized.notes = [normalized.servicesText, normalized.equipmentLog]
      .filter(Boolean)
      .join(". ") || "No notes available";
  }

  return normalized as Partial<FacilityRecord>;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawRecords: Record<string, unknown>[] = Array.isArray(body.records)
      ? body.records
      : [body];

    const validated: FacilityRecord[] = [];
    const errors: Array<{ index: number; error: string }> = [];

    for (let i = 0; i < rawRecords.length; i++) {
      const normalized = normalizeRecord(rawRecords[i]);
      const result = FacilityRecordSchema.safeParse(normalized);

      if (result.success) {
        validated.push(result.data);
      } else {
        errors.push({
          index: i,
          error: result.error.issues[0]?.message ?? "Validation failed",
        });
      }
    }

    if (validated.length > 0) {
      addFacilities(validated);
    }

    return NextResponse.json({
      ingested: validated.length,
      errors: errors.length,
      errorDetails: errors.slice(0, 5),
      message: `Successfully ingested ${validated.length} of ${rawRecords.length} records`,
    });
  } catch (error) {
    console.error("Ingest error:", error);
    return NextResponse.json(
      { error: "Ingest failed", message: String(error) },
      { status: 500 }
    );
  }
}
