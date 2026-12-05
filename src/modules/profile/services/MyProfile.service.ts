
//src/modules/profile/services/MyProfile.service.ts

import type { ProfileMeDto } from "../types/ProfileMeDto";


export async function getMyProfile(): Promise<ProfileMeDto> {
  const response = await fetch(
    "/api/v1.0/userprofile/me",
    {
      method: "GET",
      credentials: "include",
      headers: {
        Accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      "profile:errors.profileLoadFailed"
    );
  }

  const json = await response.json();

  return (
    json?.data?.data ??
    json?.data ??
    json
  ) as ProfileMeDto;
}