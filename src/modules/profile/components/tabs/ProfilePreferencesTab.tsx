"use client";

import UserDetailSectionGrid
  from "@/modules/users/components/detail/UserDetailSectionGrid";

import UserLanguageCard
  from "@/modules/users/components/detail/cards/UserLanguageCard";

import UserTimeZoneCard
  from "@/modules/users/components/detail/cards/UserTimeZoneCard";

import UserCurrencyCard
  from "@/modules/users/components/detail/cards/UserCurrencyCard";

import UserVisibilityCard
  from "@/modules/users/components/detail/cards/UserVisibilityCard";

import type { ProfileMeDto }
  from "../../types/ProfileMeDto";

type Props = {
  profile: ProfileMeDto;
};

export default function ProfilePreferencesTab({
  profile,
}: Props) {
  return (
    <UserDetailSectionGrid>

      <UserLanguageCard
        currentCultureCode={
          profile.user?.cultureCode ?? ""
        }
      />

      <UserTimeZoneCard
        currentTimeZone={
          profile.user?.timeZone ?? ""
        }
      />

      <UserCurrencyCard
        currentCurrency={
          profile.profile?.preferredCurrency ?? ""
        }
      />

      <UserVisibilityCard
        currentIsPublic={
          profile.profile?.isPublic ?? false
        }
        currentVisibilityLevel={
          String(
            profile.profile?.visibilityLevel ?? 0
          )
        }
      />

    </UserDetailSectionGrid>
  );
}