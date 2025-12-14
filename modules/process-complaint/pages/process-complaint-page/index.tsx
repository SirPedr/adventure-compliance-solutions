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
import { useCompletion } from "@ai-sdk/react";
import { useEffect } from "react";
import { match, P } from "ts-pattern";
import { redirect, RedirectType } from "next/navigation";
type Props = {
  complaint: Complaint;
};

export const ProcessComplaintPage = ({ complaint }: Props) => {
  const { complete, ...aiCompletion } = useCompletion({
    api: "/api/process-complaint",
  });

  useEffect(() => {
    complete(
      Object.entries(complaint)
        .filter(([key]) => !key.includes("ACTION"))
        .map(([key, value]) => `${key}: ${value}`)
        .join("\n")
    );
  }, [complete, complaint]);

  const onAcknowledged = () => {
    redirect("/", RedirectType.push);
  };

  return (
    <AlertDialog open>
      <AlertDialogContent>
        <AlertDialogTitle>Complaint registered into the void</AlertDialogTitle>
        <Card className="max-h-72 md:max-h-max">
          <CardContent>
            {match(aiCompletion)
              .with(
                { error: P.not(P.nullish) },
                () =>
                  "Your request was received successfully but could not be processed due to unresolved metaphysical dependencies. This outcome has been logged as “Expected Under Current Conditions.” Please resubmit once reality stabilizes or after completing Form 12-A (Intent to Retry)."
              )
              .with({ isLoading: true }, () => (
                <div className="flex flex-col items-center">
                  <Spinner className="mb-2" />
                  Processing...
                </div>
              ))
              .with(
                { isLoading: false, completion: P.string },
                ({ completion }) => completion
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
