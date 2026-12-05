//src/modules/profile/hooks/useMyProfile.ts
"use client";

import useSWR from "swr";
import { getMyProfile } from "../services/MyProfile.service";

export function useMyProfile() {
  const { data, error, isLoading, mutate } =
    useSWR(
      "profile-me",
      getMyProfile,
      {
        revalidateOnFocus: false,
        shouldRetryOnError: false,
      }
    );

  return {
    profile: data,
    isLoading,
    error,
    mutate,
  };
}