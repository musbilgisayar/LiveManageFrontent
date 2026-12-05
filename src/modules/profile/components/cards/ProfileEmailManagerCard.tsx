"use client";

import { useState } from "react";

import {
  Box,
  Button,
  Chip,
  Collapse,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import AlternateEmailOutlinedIcon from "@mui/icons-material/AlternateEmailOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import MarkEmailUnreadOutlinedIcon from "@mui/icons-material/MarkEmailUnreadOutlined";

import { useI18nNs } from "@/app/context/i18nContext";

import EmailChangeCard
  from "@/modules/users/components/detail/cards/EmailChangeCard";

import UserDetailCard
  from "@/modules/users/components/detail/cards/UserDetailCard";

import type { ProfileMeDto }
  from "../../types/ProfileMeDto";

type Props = {
  profile: ProfileMeDto;
};

export default function ProfileEmailManagerCard({
  profile,
}: Props) {
  const { t } =
    useI18nNs(["profile", "users", "common"]);

  const [isOpen, setIsOpen] =
    useState(false);

  const tr = (
    key: string,
    fallback: string
  ) => {
    const value = t(key);

    return value === `[${key}]`
      ? fallback
      : value;
  };

  const email =
    profile.user?.email ??
    "—";

  const isVerified =
    !!profile.user?.isEmailConfirmed;

  return (
    <UserDetailCard
      title={tr(
        "profile:contact.email",
        "E-posta iletişimi"
      )}
      icon={
        <AlternateEmailOutlinedIcon
          fontSize="small"
        />
      }
    >
      <Stack
        spacing={2}
        divider={<Divider />}
      >
        <Box>
          <Typography
            variant="body2"
            color="text.secondary"
          >
            {tr(
              "profile:fields.email",
              "E-posta"
            )}
          </Typography>

          <Typography
            variant="body1"
            fontWeight={700}
          >
            {email}
          </Typography>
        </Box>

        <Box>
          <Chip
            icon={
              isVerified
                ? <VerifiedOutlinedIcon />
                : <MarkEmailUnreadOutlinedIcon />
            }
            label={
              isVerified
                ? tr(
                    "profile:email.verified",
                    "Doğrulanmış"
                  )
                : tr(
                    "profile:email.unverified",
                    "Doğrulanmamış"
                  )
            }
            color={
              isVerified
                ? "success"
                : "warning"
            }
            size="small"
          />
        </Box>

        <Box>
          <Button
            variant="outlined"
            startIcon={
              <EditOutlinedIcon />
            }
            onClick={() =>
              setIsOpen(!isOpen)
            }
          >
            {isOpen
              ? tr(
                  "common:close",
                  "Kapat"
                )
              : tr(
                  "common:update",
                  "Güncelle"
                )}
          </Button>
        </Box>

        <Collapse
          in={isOpen}
          timeout="auto"
          unmountOnExit
        >
          <EmailChangeCard
            initialEmail={
              profile.user?.email ?? ""
            }
          />
        </Collapse>
      </Stack>
    </UserDetailCard>
  );
}