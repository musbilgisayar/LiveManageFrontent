"use client";

import { Alert, Grid, Stack } from "@mui/material";

import { useI18nNs } from "@/app/context/i18nContext";

import PhoneManagerCard_ultimate
  from "@/modules/users/components/detail/tabs/phone-manager/PhoneManagerCard_ultimate";

import AddressManagerCard
  from "@/modules/users/components/detail/cards/AddressManagerCard";

import SocialMediaManagerCard
  from "@/modules/users/components/detail/cards/SocialMedia/SocialMediaManagerCard";

import type { ProfileMeDto }
  from "../../types/ProfileMeDto";

import ProfileEmailManagerCard
  from "../cards/ProfileEmailManagerCard";

type Props = {
  profile: ProfileMeDto;
};

export default function ProfileContactTab({
  profile,
}: Props) {
  const { t } =
    useI18nNs(["profile", "users", "common"]);

  const tr = (
    key: string,
    fallback: string
  ) => {
    const value = t(key);

    return value === `[${key}]`
      ? fallback
      : value;
  };

  const userId =
    profile.user?.id?.trim() ??
    "";

  const hasValidUserId =
    userId.length > 0;

  return (
    <Stack spacing={3}>

      {!hasValidUserId && (
        <Alert severity="warning">
          {tr(
            "profile:contact.userNotFound",
            "Kullanıcı bilgileri yüklenemedi."
          )}
        </Alert>
      )}

      <Grid container spacing={3}>

        <Grid size={{ xs: 12, md: 6 }}>
          <ProfileEmailManagerCard
            profile={profile}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          {hasValidUserId && (
            <PhoneManagerCard_ultimate
              userId={userId}
            />
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          {hasValidUserId && (
            <AddressManagerCard
              userId={userId}
            />
          )}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          {hasValidUserId && (
            <SocialMediaManagerCard
              ownerType="User"
              ownerId={userId}
              canEdit
              title={tr(
                "profile:contact.socialMedia",
                "Sosyal medya hesapları"
              )}
            />
          )}
        </Grid>

      </Grid>

    </Stack>
  );
}