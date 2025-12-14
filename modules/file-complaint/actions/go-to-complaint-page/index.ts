"use server";

import { redirect, RedirectType } from "next/navigation";

export const goToComplaintPage = async (formData: FormData) => {
  const qs = new URLSearchParams();

  formData.forEach((value, key) => {
    if (typeof value === "string") {
      qs.append(key, value);
    }
  });

  redirect(`/complaint?${qs.toString()}`, RedirectType.push);
};
