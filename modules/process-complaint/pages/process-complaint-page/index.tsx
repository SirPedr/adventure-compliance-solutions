"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { getRandomHrResponse } from "../../helpers/get-random-hr-response";
import { Complaint } from "./index.consts";
import { Typewriter } from "@/components/typewriter";

type Props = {
  complaint: Complaint;
};

export const ProcessComplaintPage = ({ complaint }: Props) => {
  const router = useRouter();

  const onAcknowledged = () => {
    router.push("/");
  };

  const response = useMemo(() => {
    const formData = new FormData();

    formData.append("name", complaint.name);
    formData.append("offendingParty", complaint.offendingParty);
    formData.append("category", complaint.severityLevel);

    return getRandomHrResponse()(formData);
  }, [complaint.name, complaint.offendingParty, complaint.severityLevel]);

  return (
    <AlertDialog open>
      <AlertDialogContent>
        <AlertDialogTitle>Complaint registered into the void</AlertDialogTitle>
        <Card className="max-h-72 md:max-h-max">
          <CardContent>
            <Typewriter text={response} delay={20} />
          </CardContent>
        </Card>
        <div className="flex flex-col md:justify-end md:flex-row gap-4">
          <AlertDialogAction
            className="md:w-fit"
            role="link"
            onClick={onAcknowledged}
          >
            I understand
          </AlertDialogAction>

          <AlertDialogAction
            className="md:w-fit"
            role="link"
            onClick={onAcknowledged}
          >
            I TRULY understand
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
};
