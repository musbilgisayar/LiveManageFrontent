//src/modules/management-applications/hooks/useApplications.ts
"use client";

import useSWR from "swr";

import { getApplications }
  from "../services/managementApplication.service";

export function useApplications() {
  const {
    data,
    error,
    isLoading,
    mutate,
  } = useSWR(
    "management-applications",
    getApplications,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  return {
    applications:
      data?.data ?? [],

    response: data,

    isLoading,

    error,

    mutate,
  };
}