import { ProcessComplaintPage } from "@/modules/process-complaint/pages/process-complaint-page";
import { Complaint } from "@/modules/process-complaint/pages/process-complaint-page/index.consts";

export default async function ComplaintPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return <ProcessComplaintPage complaint={(await searchParams) as Complaint} />;
}
