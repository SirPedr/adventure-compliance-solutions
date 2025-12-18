import { ComplaintLogEntry, ComplaintResponse } from "@/consts/schema";
import { getComplaintTag } from "../../lib/get-complaint-tag";

export const useComplaintLog = () => {
  const getLog = () => {
    const currentLog = localStorage.getItem("complaintLog");
    return currentLog ? (JSON.parse(currentLog) as ComplaintLogEntry[]) : [];
  };

  const addComplaintToLog = (complaint: ComplaintResponse) => {
    const currentLog = getLog();

    currentLog.push({
      title: complaint.title,
      summary: complaint.summary,
      tag: getComplaintTag(),
    });

    localStorage.setItem("complaintLog", JSON.stringify(currentLog));
  };

  return {
    addComplaintToLog,
    getLog,
  };
};
