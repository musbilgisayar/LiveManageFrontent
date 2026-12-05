// src/modules/users/components/detail/tabs/UserOverviewTab.tsx

"use client";

import * as React from "react";
import { Chip, Grid } from "@mui/material";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import AlternateEmailOutlinedIcon from "@mui/icons-material/AlternateEmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import WcOutlinedIcon from "@mui/icons-material/WcOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import BlockOutlinedIcon from "@mui/icons-material/BlockOutlined";
import TranslateOutlinedIcon from "@mui/icons-material/TranslateOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import EventOutlinedIcon from "@mui/icons-material/EventOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";

import { useI18nNs } from "@/app/context/i18nContext";
import UserInfoCard from "../cards/UserInfoCard";

import type { AdminUserDetailDto } from "@/modules/users/types/detail/AdminUserDetailDto";

import type { UserDetailMode } from "../../../config/userDetailTabs.config";

type Props = {
  user: AdminUserDetailDto;
  mode: UserDetailMode;
};

function formatDate(value?: string | null) {
  if (!value) return "—";

  const d = new Date(value);

  if (isNaN(d.getTime())) {
    return value;
  }

  return d.toLocaleString();
}

function boolText(v?: boolean | null) {
  if (v == null) return "—";

  return v ? "Evet" : "Hayır";
}

export default function UserOverviewTab({ user, mode }: Props) {
  const { t } = useI18nNs(["users", "common"]);

  const isAdminMode = mode === "admin";

  const identity = user.identity;
  const contact = user.contact;
  const verification = user.verification;
  const security = user.security;
  const profile = user.profile;
  const preferences = user.preferences;
  const audit = user.audit;
  const roles = user.roles;

  // Primary phone number'ı bul
 
  const primaryPhone =
  contact?.phoneNumbers?.find(
    (phone) => phone.isPrimary
  ) ??
  contact?.phoneNumbers?.[0];

  const activeStatus = security?.isSuspended
    ? t("users:detail.status.inactive")
    : t("users:detail.status.active");

  const verifiedStatus = verification?.isEmailConfirmed
    ? t("users:detail.status.verified")
    : t("users:detail.status.notVerified");

  const suspendedStatus = security?.isSuspended
    ? t("users:detail.status.suspended")
    : t("users:detail.status.notSuspended");

  // Gender değerini string olarak göster
  const genderDisplay = profile?.gender
    ? profile.gender.toString()
    : "—";

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <UserInfoCard
          title={t("users:detail.overview.cards.identity")}
          items={[
            {
              label: "ID",
              value: identity?.id,
              icon: <BadgeOutlinedIcon fontSize="small" />,
            },
            {
              label: t("users:list.columns.fullName"),
              value: identity?.fullName,
              icon: <PersonOutlineOutlinedIcon fontSize="small" />,
            },
            {
              label: t("users:list.columns.userName"),
              value: identity?.userName,
              icon: <AlternateEmailOutlinedIcon fontSize="small" />,
            },
            {
              label: "First Name",
              value: identity?.firstName,
              icon: <PersonOutlineOutlinedIcon fontSize="small" />,
            },
            {
              label: "Last Name",
              value: identity?.lastName,
              icon: <PersonOutlineOutlinedIcon fontSize="small" />,
            },
          ]}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <UserInfoCard
          title={t("users:detail.tabs.contact")}
          items={[
            {
              label: t("users:list.columns.email"),
              value: contact?.email,
              icon: <AlternateEmailOutlinedIcon fontSize="small" />,
            },
            {
              label: t("users:list.columns.phoneNumber"),
              value: primaryPhone?.fullNumber || "—",
              icon: <PhoneOutlinedIcon fontSize="small" />,
            },
       
            {
              label: "Email for Notifications",
              value: contact?.emailForNotifications || "—",
              icon: <AlternateEmailOutlinedIcon fontSize="small" />,
            },
          ]}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <UserInfoCard
          title={t("users:detail.tabs.identity")}
          items={[
            {
              label: "Birth Date",
              value: formatDate(profile?.dateOfBirth),
              icon: <EventOutlinedIcon fontSize="small" />,
            },
            {
              label: "Gender",
              value: genderDisplay,
              icon: <WcOutlinedIcon fontSize="small" />,
            },
            {
              label: "Job Title",
              value: profile?.jobTitle || "—",
              icon: <WorkOutlineOutlinedIcon fontSize="small" />,
            },
            {
              label: "Company",
              value: profile?.companyName || "—",
              icon: <ApartmentOutlinedIcon fontSize="small" />,
            },
            {
              label: "Department",
              value: profile?.department || "—",
              icon: <ApartmentOutlinedIcon fontSize="small" />,
            },
          ]}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <UserInfoCard
          title={t("users:detail.tabs.security")}
          items={[
            {
              label: "Status",
              icon: <SecurityOutlinedIcon fontSize="small" />,
              value: (
                <Chip
                  label={activeStatus}
                  color={security?.isSuspended ? "default" : "success"}
                  size="small"
                />
              ),
            },
            {
              label: "Verified",
              icon: <VerifiedUserOutlinedIcon fontSize="small" />,
              value: (
                <Chip
                  label={verifiedStatus}
                  color={verification?.isEmailConfirmed ? "info" : "default"}
                  size="small"
                />
              ),
            },
            {
              label: "Suspended",
              icon: <BlockOutlinedIcon fontSize="small" />,
              value: (
                <Chip
                  label={suspendedStatus}
                  color={security?.isSuspended ? "warning" : "success"}
                  size="small"
                />
              ),
            },
            {
              label: "Email Confirmed",
              value: boolText(verification?.isEmailConfirmed),
              icon: <AlternateEmailOutlinedIcon fontSize="small" />,
            },
            {
              label: "Phone Confirmed",
              value: boolText(verification?.isPhoneConfirmed),
              icon: <PhoneOutlinedIcon fontSize="small" />,
            },
            {
              label: "2FA",
              value: boolText(security?.twoFactorEnabled),
              icon: <SecurityOutlinedIcon fontSize="small" />,
            },
          ]}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <UserInfoCard
          title="Preferences"
          items={[
            {
              label: "Culture",
              value: preferences?.cultureCode || "—",
              icon: <TranslateOutlinedIcon fontSize="small" />,
            },
            {
              label: "Timezone",
              value: preferences?.timeZone || "—",
              icon: <ScheduleOutlinedIcon fontSize="small" />,
            },
            {
              label: "Currency",
              value: preferences?.preferredCurrency || "—",
              icon: <PaymentsOutlinedIcon fontSize="small" />,
            },
          ]}
        />
      </Grid>

      {isAdminMode && (
        <Grid size={{ xs: 12, sm: 6 }}>
          <UserInfoCard
            title={t("users:detail.tabs.audit")}
            items={[
              {
                label: "Created",
                value: formatDate(audit?.createdAt),
                icon: <EventOutlinedIcon fontSize="small" />,
              },
              {
                label: "Updated",
                value: formatDate(audit?.updatedAt),
                icon: <EventOutlinedIcon fontSize="small" />,
              },
              {
                label: "Deleted",
                value: audit?.isDeleted ? formatDate(audit?.deletedAt) : "—",
                icon: <DeleteOutlineOutlinedIcon fontSize="small" />,
              },
            ]}
          />
        </Grid>
      )}

      {isAdminMode && (
        <Grid size={{ xs: 12, sm: 6 }}>
          <UserInfoCard
            title={t("users:list.columns.roles")}
            items={[
              {
                label: "Roles",
                icon: <AdminPanelSettingsOutlinedIcon fontSize="small" />,
                value:
                  roles && roles.length > 0
                    ? roles.map((role) => role.roleName).join(", ")
                    : "—",
              },
            ]}
          />
        </Grid>
      )}
    </Grid>
  );
}