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

type Props = {
  complaint: Complaint;
};

export const ProcessComplaintPage = ({ complaint }: Props) => {
  const { isLoading, completion, complete } = useCompletion({
    api: "/api/process-complaint",
  });

  useEffect(() => {
    complete(
      Object.entries(complaint)
        .filter(([key]) => !key.includes("ACTION"))
        .map(([key, value]) => `${key}: ${value}`)
        .join("\n")
    );
  }, [complaint, complete]);

  return (
    <AlertDialog open>
      <AlertDialogContent>
        <AlertDialogTitle>Complaint registered into the void</AlertDialogTitle>
        <Card>
          <CardContent>
            {isLoading ? <Spinner className="mx-auto" /> : completion}
          </CardContent>
        </Card>
        <div className="flex justify-end gap-4">
          <AlertDialogAction className="md:w-fit">
            I understand
          </AlertDialogAction>
          <AlertDialogAction className="md:w-fit">
            I TRULY understand
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
};
