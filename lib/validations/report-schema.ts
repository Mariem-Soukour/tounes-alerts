import { z } from "zod";

export const reportSchema = z.object({
  type: z.enum(["water_outage", "electricity_outage", "flooded_road"]),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  description: z.string().max(280).optional(),
  photoUrl: z.string().url().optional(),
  governorateId: z.number().int().optional(),
  municipalityId: z.number().int().optional(),
});
