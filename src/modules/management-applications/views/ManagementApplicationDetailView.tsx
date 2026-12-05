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
import MetaChip from "../components/admin-detail/shared/MetaChip";

import { useApplicationDetail } from "../hooks/useApplicationDetail";

type Props = {
  applicationId: string;
};

export default function ManagementApplicationDetailView({
  applicationId,
}: Props) {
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

  if (error || !application) {
    return (
      <Alert severity="error">
        Başvuru detayı yüklenemedi.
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

  return (
    <Stack spacing={2.5}>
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
          Başvuru detay bilgileri
        </Typography>
      </Stack>

      {/* META */}

      <Stack
        direction="row"
        spacing={1}
        flexWrap="wrap"
      >
        <MetaChip
          label={`Durum: ${application.status}`}
        />

        <MetaChip
          label={`Risk: ${application.riskLevel}`}
        />

        <MetaChip
          label={`Aktif: ${
            application.isActive
              ? "Evet"
              : "Hayır"
          }`}
        />
      </Stack>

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
              status={application.status as any}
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