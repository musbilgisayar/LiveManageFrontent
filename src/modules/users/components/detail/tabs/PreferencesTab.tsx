//src/modules/users/components/detail/tabs/PreferencesTab.tsx
"use client";

import type { AdminUserDetailDto } from "../../../types/detail/AdminUserDetailDto";

import UserDetailSectionGrid from "../UserDetailSectionGrid";

import UserLanguageCard from "../cards/UserLanguageCard";
import UserTimeZoneCard from "../cards/UserTimeZoneCard";
import UserVisibilityCard from "../cards/UserVisibilityCard";
import UserCurrencyCard from "../cards/UserCurrencyCard";

type UserDetailTFunction = (
  key: string
) => string;

type Props = {
  data: AdminUserDetailDto;
  t: UserDetailTFunction;
};

export default function PreferencesTab({
  data,
}: Props) {
  const preferences =
    data.preferences;

  return (
    <UserDetailSectionGrid>
      <UserLanguageCard
        currentCultureCode={
          preferences?.cultureCode ?? ""
        }
      />

      <UserTimeZoneCard
        currentTimeZone={
          preferences?.timeZone ?? ""
        }
      />

      <UserCurrencyCard
        currentCurrency={
          preferences?.preferredCurrency ?? ""
        }
      />

      <UserVisibilityCard
        currentIsPublic={
          preferences?.isPublic ?? false
        }
        currentVisibilityLevel={
          String(
            preferences?.visibilityLevel ?? ""
          )
        }
      />
    </UserDetailSectionGrid>
  );
}