import { processComplaint } from "@/modules/process-complaint/endpoints/process-complaint";

export const POST = async (request: Request) => {
  const { prompt } = await request.json();

  return processComplaint(prompt);
};
