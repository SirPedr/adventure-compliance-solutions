import z from "zod";

export const COMPLAINT_SCHEMA = z.object({
  name: z.string(),
  offendingParty: z.string(),
  severityLevel: z.string(),
  description: z.string(),
});

export type Complaint = z.infer<typeof COMPLAINT_SCHEMA>;
