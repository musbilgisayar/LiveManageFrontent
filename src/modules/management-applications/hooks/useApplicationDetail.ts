//src/modules/management-applications/hooks/useApplicationDetail.ts
"use client";
import useSWR from "swr";
import {
  getApplicationDetail,
} from "../services/managementApplication.service";

export function useApplicationDetail(
  applicationId?: string
) {
  const {
    data,
    error,
    isLoading,
    mutate,
  } = useSWR(
    applicationId
      ? [
          "management-application-detail",
          applicationId,
        ]
      : null,

    () =>
      getApplicationDetail(
        applicationId!
      )
  );

  return {
    application: data,
    isLoading,
    error,
    mutate,
  };
}