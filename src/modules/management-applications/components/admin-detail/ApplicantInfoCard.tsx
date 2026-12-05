"use client";

import React from "react";

import { Chip, Stack } from "@mui/material";

import {
  IconMailCheck,
  IconPhoneCheck,
  IconUser,
} from "@tabler/icons-react";

import { useI18nNs } from "@/app/context/i18nContext";

import SectionCard from "./shared/SectionCard";
import InfoRow from "./shared/InfoRow";

import type {
  ManagementApplicationApplicantDto,
} from "../../types/ManagementApplication.types";

type ApplicantInfoCardProps = {
  applicant: ManagementApplicationApplicantDto;
  applicantType?: number | null;
  identityNumberMasked?: string | null;
  taxNumberMasked?: string | null;
  mersisNumberMasked?: string | null;
};

// Backend: ManagedPropertyApplicantType (Individual = 1, Corporate = 2)
const APPLICANT_TYPE_KEYS: Record<number, string> = {
  1: "admin.detail.applicant.applicantTypes.individual",
  2: "admin.detail.applicant.applicantTypes.corporate",
};

export default function ApplicantInfoCard({
  applicant,
  applicantType,
  identityNumberMasked,
  taxNumberMasked,
  mersisNumberMasked,
}: ApplicantInfoCardProps) {
  const { t } = useI18nNs("management-applications");

  const applicantTypeKey =
    applicantType != null ? APPLICANT_TYPE_KEYS[applicantType] : undefined;

  const applicantTypeLabel = applicantTypeKey ? t(applicantTypeKey) : null;

  return (
    <SectionCard
      title={t("admin.detail.applicant.title")}
      icon={<IconUser size={19} />}
    >
      <Stack spacing={1}>
        <InfoRow
          label={t("admin.detail.applicant.fullName")}
          value={applicant.fullName}
        />

        <InfoRow
          label={t("admin.detail.applicant.email")}
          value={applicant.email}
        />

        <InfoRow
          label={t("admin.detail.applicant.phone")}
          value={applicant.phone}
        />

        <InfoRow
          label={t("admin.detail.applicant.applicantType")}
          value={applicantTypeLabel}
        />

        <InfoRow
          label={t("admin.detail.applicant.identityNumber")}
          value={identityNumberMasked ?? applicant.identityNumberMasked}
        />

        <InfoRow
          label={t("admin.detail.applicant.taxNumber")}
          value={taxNumberMasked}
        />

        <InfoRow
          label={t("admin.detail.applicant.mersisNumber")}
          value={mersisNumberMasked}
        />

        <Stack
          direction="row"
          spacing={1}
          flexWrap="wrap"
          useFlexGap
          sx={{ pt: 0.75 }}
        >
          <Chip
            size="small"
            icon={<IconMailCheck size={15} />}
            label={
              applicant.isEmailVerified
                ? t("admin.detail.applicant.emailVerified")
                : t("admin.detail.applicant.emailNotVerified")
            }
            color={applicant.isEmailVerified ? "success" : "warning"}
            variant="outlined"
            sx={{ fontWeight: 800, borderRadius: 999 }}
          />

          <Chip
            size="small"
            icon={<IconPhoneCheck size={15} />}
            label={
              applicant.isPhoneVerified
                ? t("admin.detail.applicant.phoneVerified")
                : t("admin.detail.applicant.phoneNotVerified")
            }
            color={applicant.isPhoneVerified ? "success" : "warning"}
            variant="outlined"
            sx={{ fontWeight: 800, borderRadius: 999 }}
          />
        </Stack>
      </Stack>
    </SectionCard>
  );
}