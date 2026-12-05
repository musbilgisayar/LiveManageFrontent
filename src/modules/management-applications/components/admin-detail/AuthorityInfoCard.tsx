"use client";

import React from "react";

import { Stack } from "@mui/material";

import { IconUserShield } from "@tabler/icons-react";

import { useI18nNs } from "@/app/context/i18nContext";

import SectionCard from "./shared/SectionCard";
import InfoRow from "./shared/InfoRow";

import type {
  ManagementApplicationAuthorityDto,
} from "../../types/ManagementApplication.types";

type AuthorityInfoCardProps = {
  authority: ManagementApplicationAuthorityDto;
};

export default function AuthorityInfoCard({
  authority,
}: AuthorityInfoCardProps) {
  const { t } =
    useI18nNs([
      "management-applications",
      "common",
    ]);

  return (
    <SectionCard
      title={t(
        "admin.detail.authority.title"
      )}
      description={t(
        "admin.detail.authority.description"
      )}
      icon={
        <IconUserShield size={19} />
      }
    >
      <Stack spacing={1}>

        <InfoRow
          label={t(
            "admin.detail.authority.representationType"
          )}
          value={
            authority.representationTypeText ??
            authority.representationType
          }
        />

        <InfoRow
          label={t(
            "admin.detail.authority.requestedRole"
          )}
          value={
            authority.requestedRoleName ??
            t(
              "admin.detail.common.notProvided"
            )
          }
        />

        <InfoRow
          label={t(
            "admin.detail.authority.scope"
          )}
          value={
            authority.authorityScope ??
            t(
              "admin.detail.common.notProvided"
            )
          }
        />

        <InfoRow
          label={t(
            "admin.detail.authority.authorityStartDate"
          )}
          value={
            authority.authorityStartDateUtc
          }
        />

        <InfoRow
          label={t(
            "admin.detail.authority.authorityEndDate"
          )}
          value={
            authority.authorityEndDateUtc ??
            t(
              "admin.detail.common.notProvided"
            )
          }
        />

 <InfoRow
  label={t(
    "admin.detail.authority.indefinite"
  )}
  value={
    authority.isAuthorityIndefinite
      ? t("common:yes")
      : t("common:no")
  }
/>

        <InfoRow
          label={t(
            "admin.detail.authority.applicantNote"
          )}
          value={
            authority.applicantNote ??
            t(
              "admin.detail.common.notProvided"
            )
          }
          wide
        />

      </Stack>
    </SectionCard>
  );
}