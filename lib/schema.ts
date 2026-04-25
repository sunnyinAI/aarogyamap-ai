import { z } from "zod";

export const FacilityRecordSchema = z.object({
  id: z.string(),
  name: z.string(),
  state: z.string(),
  district: z.string(),
  pinCode: z.string(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  facilityType: z.string(),
  ownership: z.string().optional(),
  notes: z.string(),
  equipmentLog: z.string().optional(),
  staffNotes: z.string().optional(),
  availabilityText: z.string().optional(),
  servicesText: z.string().optional(),
});

export const SearchRequestSchema = z.object({
  query: z.string().min(1).max(500),
  filters: z
    .object({
      state: z.string().optional(),
      district: z.string().optional(),
      minTrustScore: z.number().min(0).max(100).optional(),
    })
    .optional(),
});

export const VerifyRequestSchema = z.object({
  facilityName: z.string(),
  district: z.string(),
  state: z.string(),
  capabilities: z.array(z.string()),
});

export const IngestRequestSchema = z.object({
  records: z.array(z.record(z.unknown())),
  format: z.enum(["json", "csv", "xlsx"]).optional(),
});

export type FacilityRecordInput = z.infer<typeof FacilityRecordSchema>;
