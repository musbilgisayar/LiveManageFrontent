// src/modules/profile/views/MyProfileView.tsx

"use client";

import { useState } from "react";

import {
  Alert,
  Box,
  CircularProgress,
  Stack,
} from "@mui/material";

import { useI18nNs } from "@/app/context/i18nContext";

import { useMyProfile } from "../hooks/useMyProfile";

import ProfileHeader from "../components/header/ProfileHeader";
import ProfileTabs from "../components/tabs/ProfileTabs";

import ProfileOverviewTab from "../components/tabs/ProfileOverviewTab";
import ProfileContactTab from "../components/tabs/ProfileContactTab";
import ProfilePreferencesTab from "../components/tabs/ProfilePreferencesTab";

import {
  profileTabs,
  ProfileTabKey,
} from "../config/profileTabs.config";

type Props = {
  locale: string;
};

export default function MyProfileView({
  locale,
}: Props) {
  const { t, ready } = useI18nNs([
    "profile",
    "users",
    "common",
    "account",
  ]);

  const [activeTab, setActiveTab] =
    useState<ProfileTabKey>("overview");

  const {
    profile,
    isLoading,
    error,
  } = useMyProfile();

  const tr = (
    key: string,
    fallback: string
  ) => {
    const value = t(key);

    return value === `[${key}]`
      ? fallback
      : value;
  };

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        py={6}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">
        {error?.message ??
          tr(
            "common:error",
            "Bir hata oluştu."
          )}
      </Alert>
    );
  }

  if (!profile) {
    return (
      <Alert severity="info">
        {tr(
          "profile:empty",
          "Profil bilgileri bulunamadı."
        )}
      </Alert>
    );
  }

  return (
    <Stack spacing={3}>
      <ProfileHeader
        profile={profile}
        locale={locale}
        t={t}
      />

      {!ready && (
        <Alert severity="warning">
          {tr(
            "common:loadingTranslations",
            "Çeviriler yükleniyor."
          )}
        </Alert>
      )}

      <ProfileTabs
        tabs={profileTabs}
        activeTab={activeTab}
        onChange={setActiveTab}
        t={t}
      />

      <Box>
        {activeTab === "overview" && (
          <ProfileOverviewTab
            profile={profile}
          />
        )}

        {activeTab === "contact" && (
          <ProfileContactTab
            profile={profile}
          />
        )}

        {activeTab === "preferences" && (
          <ProfilePreferencesTab
            profile={profile}
          />
        )}

        {activeTab === "security" && (
          <>ProfileSecurityTab</>
        )}
      </Box>
    </Stack>
  );
}