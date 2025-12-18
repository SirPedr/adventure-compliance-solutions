import { z } from "zod";

export const complaintResponseSchema = z.object({
  title: z
    .string()
    .describe(
      "A brief title summarizing the complaint response for internal tracking purposes"
    ),
  summary: z
    .string()
    .describe(
      "A small summary of the response for logs or notifications (2 sentences maximum)"
    ),
  response: z
    .string()
    .describe("The actual corporate response to the complaint (2-5 sentences)"),
});

export type ComplaintResponse = z.infer<typeof complaintResponseSchema>;
export type ComplaintLogEntry = Pick<ComplaintResponse, "title" | "summary"> & {
  tag: string;
};
