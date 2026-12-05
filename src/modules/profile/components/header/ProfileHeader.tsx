// src/modules/profile/components/header/ProfileHeader.tsx

"use client";

import {
  Avatar,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import type { ProfileMeDto } from "../../types/ProfileMeDto";

type Props = {
  profile: ProfileMeDto;
  locale: string;
  t: (key: string) => string;
};

export default function ProfileHeader({
  profile,
  locale,
  t,
}: Props) {
  const user = profile.user;

  const displayName =
    profile.profile?.fullName ||
    user?.fullName ||
    [
      user?.firstName,
      user?.lastName,
    ]
      .filter(Boolean)
      .join(" ")
      .trim() ||
    user?.userName ||
    "—";

  const email =
    user?.email ||
    profile.profile?.emailForNotifications ||
    "—";

  const userName =
    user?.userName ||
    "—";

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 3,
        borderRadius: 3,
      }}
    >
      <Stack
        direction={{
          xs: "column",
          md: "row",
        }}
        justifyContent="space-between"
        spacing={2}
      >
        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
        >
          <Avatar
            sx={{
              width: 72,
              height: 72,
            }}
          >
            {displayName
              ?.charAt(0)
              ?.toUpperCase()}
          </Avatar>

          <Stack spacing={0.5}>
            <Typography
              variant="h5"
              fontWeight={700}
            >
              {displayName}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              @{userName}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {email}
            </Typography>
          </Stack>
        </Stack>

        <Stack
          direction="row"
          spacing={1}
          flexWrap="wrap"
        >
          <Chip
            color={
              user?.isEmailConfirmed
                ? "success"
                : "warning"
            }
            label={
              user?.isEmailConfirmed
                ? "E-Posta Doğrulandı"
                : "E-Posta Doğrulanmadı"
            }
            variant="outlined"
          />

          <Chip
            color={
              user?.isPhoneConfirmed
                ? "success"
                : "warning"
            }
            label={
              user?.isPhoneConfirmed
                ? "Telefon Doğrulandı"
                : "Telefon Doğrulanmadı"
            }
            variant="outlined"
          />
        </Stack>
      </Stack>
    </Paper>
  );
}