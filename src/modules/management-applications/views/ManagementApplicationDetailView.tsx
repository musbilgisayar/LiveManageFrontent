// src/modules/management-applications/views/ManagementApplicationDetailView.tsx

"use client";

import {
  Alert,
  Box,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";

import ApplicantInfoCard from "../components/admin-detail/ApplicantInfoCard";
import AdminDecisionPanel from "../components/admin-detail/AdminDecisionPanel";
import AuthorityInfoCard from "../components/admin-detail/AuthorityInfoCard";
import DocumentsCard from "../components/admin-detail/DocumentsCard";
import PropertyInfoCard from "../components/admin-detail/PropertyInfoCard";
import SystemChecksCard from "../components/admin-detail/SystemChecksCard";
import TimelineCard from "../components/admin-detail/TimelineCard";
import ApplicantTasksCard from "../components/applicant-detail/ApplicantTasksCard";
import MetaChip from "../components/admin-detail/shared/MetaChip";

import { useI18nNs } from "@/app/context/i18nContext";

import { useApplicationDetail } from "../hooks/useApplicationDetail";

type Props = {
  applicationId: string;
};

// Backend: ManagedPropertyApplicationStatus (detay DTO'sunda sayı olarak gelir)
const STATUS_CODES = [
  "Pending",
  "UnderReview",
  "WaitingForApplicant",
  "Approved",
  "Rejected",
  "Cancelled",
] as const;

function resolveStatusCode(status: unknown): string | null {
  const value =
    typeof status === "number"
      ? status
      : typeof status === "object" && status !== null && "value" in status
        ? Number((status as { value: unknown }).value)
        : NaN;

  return STATUS_CODES[value] ?? null;
}

export default function ManagementApplicationDetailView({
  applicationId,
}: Props) {
  const { t } = useI18nNs([
    "management-applications",
    "property",
    "common",
  ]);

  const {
    application,
    isLoading,
    error,
    mutate,
  } = useApplicationDetail(applicationId);

  if (isLoading) {
    return (
      <Box
        sx={{
          py: 10,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // Arka plan yenilemesi (odak/yeniden bağlanma) başarısız olursa eldeki veriyle devam edilir;
  // aksi halde sayfa ve paneldeki işlem sonucu (ör. onay hatası) kaybolur.
  if (!application) {
    return (
      <Alert severity="error">
        {t("admin.detail.load.error")}
      </Alert>
    );
  }

  const sections = application.uiState?.sections ?? {
    summary: true,
    documents: true,
    timeline: true,
    workflow: true,
    decisionPanel: true,
    applicantTasks: true,
  };

  const statusCode = resolveStatusCode(application.status);
  const statusLabel = statusCode
    ? t(`property:application.status.${statusCode}`)
    : String(application.status ?? "-");

  const riskCode = (application.riskLevel ?? "").trim().toLowerCase();
  const riskLabel = riskCode
    ? t(`admin.detail.risk.${riskCode}`)
    : "-";

  return (
    <Stack spacing={2.5}>
      {/* Yenileme hatası: veri eski olabilir, sayfa korunur */}
      {error && (
        <Alert severity="warning">
          {t("admin.detail.load.error")}
        </Alert>
      )}

      {/* HEADER */}

      <Stack spacing={1}>
        <Typography
          variant="h4"
          fontWeight={900}
        >
          {application.applicationNumber}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          {t("admin.detail.subtitle")}
        </Typography>
      </Stack>

      {/* META */}

      <Stack
        direction="row"
        spacing={1}
        flexWrap="wrap"
      >
        <MetaChip
          label={`${t("admin.detail.meta.status")}: ${statusLabel}`}
        />

        <MetaChip
          label={`${t("admin.detail.risk.label")}: ${riskLabel}`}
        />

        <MetaChip
          label={`${t("admin.detail.meta.active")}: ${
            application.isActive
              ? t("common:yes")
              : t("common:no")
          }`}
        />
      </Stack>

      {/* BAŞVURANDAN İSTENENLER (sadece başvuran görür; backend sections.applicantTasks ile belirler) */}

      {sections.applicantTasks &&
        statusCode === "WaitingForApplicant" &&
        application.activeWorkflow && (
          <ApplicantTasksCard
            applicationId={application.id}
            workflow={application.activeWorkflow}
            onCompleted={() => {
              void mutate();
            }}
          />
        )}

      {/* ÜST GRID */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "1fr 1fr 360px",
          },
          gap: 2,
          alignItems: "start",
        }}
      >
        {/* SOL ÜST */}

        {sections.summary && (
          <ApplicantInfoCard
            applicant={application.applicant}
            applicantType={application.applicantType}
            identityNumberMasked={
              application.identityNumberMasked
            }
            taxNumberMasked={
              application.taxNumberMasked
            }
            mersisNumberMasked={
              application.mersisNumberMasked
            }
          />
        )}

        {/* ORTA ÜST */}

        {sections.summary && (
          <PropertyInfoCard
            property={application.property}
          />
        )}

        {/* SAĞ SIDEBAR */}

        {sections.decisionPanel && (
          <Box
            sx={{
              gridRow: {
                lg: "span 2",
              },
              position: {
                lg: "sticky",
              },
              top: {
                lg: 88,
              },
              alignSelf: "start",
            }}
          >
            <AdminDecisionPanel
              applicationId={application.id}
              statusCode={statusCode}
              onCompleted={() => {
                void mutate();
              }}
            />
          </Box>
        )}

        {/* SOL ALT */}

        {sections.summary && (
          <AuthorityInfoCard
            authority={application.authority}
          />
        )}

        {/* ORTA ALT */}

        {sections.documents && (
          <DocumentsCard
            documents={application.documents}
            isSuperAdmin={false}
          />
        )}
      </Box>

      {/* ALT KARTLAR */}

      {sections.summary && (
        <SystemChecksCard
          checks={application.systemChecks}
        />
      )}

      {sections.timeline && (
        <TimelineCard
          timeline={application.timeline}
        />
      )}
    </Stack>
  );
}