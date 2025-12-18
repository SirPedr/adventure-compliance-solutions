"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Complaint } from "./index.consts";
import { experimental_useObject as useObject } from "@ai-sdk/react";
import { useEffect, useRef } from "react";
import { match, P } from "ts-pattern";
import { redirect, RedirectType } from "next/navigation";
import {
  ComplaintResponse,
  complaintResponseSchema,
} from "../../../../consts/schema";
import { useComplaintLog } from "@/modules/complaint-log/hooks/use-complaint-log";

type Props = {
  complaint: Complaint;
};

export const ProcessComplaintPage = ({ complaint }: Props) => {
  const { submit, object, isLoading, error } = useObject({
    api: "/api/process-complaint",
    schema: complaintResponseSchema,
  });

  const hasSubmitted = useRef(false);

  const { addComplaintToLog } = useComplaintLog();

  useEffect(() => {
    if (!hasSubmitted.current) {
      hasSubmitted.current = true;
      submit(
        Object.entries(complaint)
          .filter(([key]) => !key.includes("ACTION"))
          .map(([key, value]) => `${key}: ${value}`)
          .join("\n")
      );
    }
  }, [submit, complaint]);

  const onAcknowledged = () => {
    const validatedComplaint = complaintResponseSchema.safeParse(object);

    if (validatedComplaint.success) {
      addComplaintToLog(validatedComplaint.data);
    }

    redirect("/", RedirectType.push);
  };

  return (
    <AlertDialog open>
      <AlertDialogContent>
        <AlertDialogTitle>Complaint registered into the void</AlertDialogTitle>
        <Card className="max-h-72 md:max-h-max">
          <CardContent>
            {match({ isLoading, error, object })
              .with(
                { error: P.not(P.nullish) },
                () =>
                  'Your request was received successfully but could not be processed due to unresolved metaphysical dependencies. This outcome has been logged as "Expected Under Current Conditions." Please resubmit once reality stabilizes or after completing Form 12-A (Intent to Retry).'
              )
              .with({ isLoading: true }, () => (
                <div className="flex flex-col items-center">
                  <Spinner className="mb-2" />
                  Processing...
                </div>
              ))
              .with(
                { isLoading: false, object: P.not(P.nullish) },
                ({ object }) => (
                  <div className="flex flex-col gap-3">
                    {object.response && <p>{object.response}</p>}
                  </div>
                )
              )
              .otherwise(() => null)}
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
