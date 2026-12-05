"use client";

import React, { useEffect, useState } from "react";

import {
  Alert,
  alpha,
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import type { Theme } from "@mui/material/styles";
import { IconCheck, IconMessage2, IconX } from "@tabler/icons-react";

import { useI18nNs } from "@/app/context/i18nContext";

import {
  approveApplication,
  rejectApplication,
  requestDocumentRevision,
} from "../../services/managementApplication.service";

import type {
  AdminApplicationDecision,
} from "../../types/adminManagementApplication.types";

type AdminDecisionPanelProps = {
  applicationId: string;
  /**
   * Backend ManagedPropertyApplicationStatus adı
   * (Pending, UnderReview, WaitingForApplicant, Approved, Rejected, Cancelled).
   */
  statusCode: string | null;
  onCompleted?: () => void;
};

const NS = "management-applications:";

const k = (key: string) => `${NS}${key}`;

export default function AdminDecisionPanel({
  applicationId,
  statusCode,
  onCompleted,
}: AdminDecisionPanelProps) {
  const theme = useTheme<Theme>();
  const { t } = useI18nNs("management-applications");

  const [decision, setDecision] =
    useState<AdminApplicationDecision>("approve");

  const [adminNote, setAdminNote] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resultMessageKey, setResultMessageKey] = useState<string | null>(null);
  const [errorMessageKey, setErrorMessageKey] = useState<string | null>(null);
  // Backend'in zaten çevirdiği mesaj (userMessage); t() ile tekrar çevrilmez.
  const [errorText, setErrorText] = useState<string | null>(null);

  // Başvurana açık bir belge/düzeltme talebi varken yenisi açılamaz (backend 409 döner).
  const isWaitingForApplicant = statusCode === "WaitingForApplicant";

  // Talep gönderildikten sonra durum "WaitingForApplicant" olur; seçimi onaya çek.
  useEffect(() => {
    if (isWaitingForApplicant && decision === "revision") {
      setDecision("approve");
    }
  }, [isWaitingForApplicant, decision]);

  if (
    statusCode === "Approved" ||
    statusCode === "Rejected" ||
    statusCode === "Cancelled"
  ) {
    return (
      <Alert severity="info" sx={{ borderRadius: 3 }}>
        {t(
          k(
            `admin.detail.decision.final.${
              statusCode === "Approved"
                ? "approved"
                : statusCode === "Rejected"
                  ? "rejected"
                  : "cancelled"
            }`,
          ),
        )}
      </Alert>
    );
  }

const handleSubmit = async () => {
  if (isSubmitting) return;

  if (
    (decision === "revision" || decision === "reject") &&
    !adminNote.trim()
  ) {
    setErrorText(null);
    setErrorMessageKey(
      decision === "revision"
        ? k("admin.detail.decision.validation.revisionNoteRequired")
        : k("admin.detail.decision.validation.rejectReasonRequired"),
    );

    return;
  }

  setIsSubmitting(true);
  setResultMessageKey(null);
  setErrorMessageKey(null);
  setErrorText(null);

  const note = adminNote.trim() || null;

  try {
  const response =
    decision === "approve"
      ? await approveApplication(
          applicationId,
          {
            reviewNote: note,
            autoCreateUnitsAfterApproval: false,
            notifyApplicant: true,
          },
        )
      : decision === "revision"
        ? await requestDocumentRevision(
            applicationId,
            {
              reviewNote: note,
              notifyApplicant: true,
              actions: [
                {
                  taskType: 1,
                  targetField: "identityDocument",
                  adminNote: note,
                  isRequired: true,
                  sortOrder: 1,
                },
              ],
            },
          )
        : await rejectApplication(
            applicationId,
            {
              reviewNote: note,
              rejectReason: note,
              autoCreateUnitsAfterApproval: false,
              notifyApplicant: true,
            },
          );

  if (!response?.ok) {
    if (response?.userMessage) {
      setErrorText(response.userMessage);
    } else {
      setErrorMessageKey(
        response?.message || k("admin.detail.decision.result.failed"),
      );
    }

    return;
  }

  setResultMessageKey(
    decision === "approve"
      ? k("admin.detail.decision.result.approved")
      : decision === "revision"
        ? k("admin.detail.decision.result.revisionRequested")
        : k("admin.detail.decision.result.rejected"),
  );

  onCompleted?.();
} catch (error) {
  // fetcher HTTP hatalarında (400/409/500) fırlatır: error.message backend'in
  // çevrilmiş userMessage'ıdır, error.payload.message ise çeviri anahtarıdır.
  const err = error as Error & { payload?: { message?: string } };

  if (err.message) {
    setErrorText(err.message);
  } else {
    setErrorMessageKey(
      err.payload?.message || k("admin.detail.decision.result.failed"),
    );
  }
} finally {
  setIsSubmitting(false);
}
};

  return (
    <Stack spacing={2}>
      {resultMessageKey && (
        <Alert severity="success" sx={{ borderRadius: 3 }}>
          {t(resultMessageKey)}
        </Alert>
      )}

      {(errorText || errorMessageKey) && (
        <Alert severity="error" sx={{ borderRadius: 3 }}>
          {errorText ?? t(errorMessageKey as string)}
        </Alert>
      )}

      {isWaitingForApplicant && (
        <Alert severity="warning" sx={{ borderRadius: 3 }}>
          {t(k("admin.detail.decision.waitingForApplicant"))}
        </Alert>
      )}

      <TextField
        select
        label={t(k("admin.detail.decision.field.decision"))}
        value={decision}
        onChange={(event) =>
          setDecision(event.target.value as AdminApplicationDecision)
        }
        fullWidth
      >
        <MenuItem value="approve">
          {t(k("admin.detail.decision.option.approve"))}
        </MenuItem>

        <MenuItem value="revision" disabled={isWaitingForApplicant}>
          {t(k("admin.detail.decision.option.revision"))}
        </MenuItem>

        <MenuItem value="reject">
          {t(k("admin.detail.decision.option.reject"))}
        </MenuItem>
      </TextField>

      {decision === "approve" && (
        <DecisionInfoBox
          color={theme.palette.success.main}
          title={t(k("admin.detail.decision.approve.title"))}
          description={t(k("admin.detail.decision.approve.description"))}
          footer={t(k("admin.detail.decision.approve.footer"))}
        />
      )}

      {decision === "revision" && (
        <DecisionInfoBox
          color={theme.palette.warning.main}
          title={t(k("admin.detail.decision.revision.title"))}
          description={t(k("admin.detail.decision.revision.description"))}
        />
      )}

      {decision === "reject" && (
        <DecisionInfoBox
          color={theme.palette.error.main}
          title={t(k("admin.detail.decision.reject.title"))}
          description={t(k("admin.detail.decision.reject.description"))}
        />
      )}

      <TextField
        label={t(k(`admin.detail.decision.note.label.${decision}`))}
        value={adminNote}
        onChange={(event) => setAdminNote(event.target.value)}
        placeholder={t(k(`admin.detail.decision.note.placeholder.${decision}`))}
        multiline
        minRows={4}
        fullWidth
      />

      <Stack spacing={1}>
        <Button
          variant="contained"
          disabled={isSubmitting}
          onClick={handleSubmit}
          color={
            decision === "reject"
              ? "error"
              : decision === "revision"
                ? "warning"
                : "success"
          }
          startIcon={
            isSubmitting ? (
              <CircularProgress size={18} color="inherit" />
            ) : decision === "reject" ? (
              <IconX size={18} />
            ) : decision === "revision" ? (
              <IconMessage2 size={18} />
            ) : (
              <IconCheck size={18} />
            )
          }
          sx={{
            height: 46,
            borderRadius: 999,
            fontWeight: 900,
            textTransform: "none",
          }}
        >
          {isSubmitting
            ? t(k("admin.detail.decision.submitting"))
            : t(k(`admin.detail.decision.button.${decision}`))}
        </Button>

        <Typography variant="caption" color="text.secondary">
          {t(k("admin.detail.decision.auditHint"))}
        </Typography>
      </Stack>
    </Stack>
  );
}

function DecisionInfoBox({
  color,
  title,
  description,
  footer,
}: {
  color: string;
  title: string;
  description: string;
  footer?: string;
}) {
  const theme = useTheme<Theme>();

  return (
    <Box
      sx={{
        p: 1.6,
        borderRadius: 3.5,
        border: `1px solid ${alpha(color, 0.18)}`,
        bgcolor: alpha(color, 0.045),
      }}
    >
      <Stack spacing={1}>
        <Typography fontWeight={950}>{title}</Typography>

        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>

        {footer && (
          <Box
            sx={{
              mt: 1,
              p: 1.25,
              borderRadius: 3,
              bgcolor: alpha(theme.palette.background.paper, 0.7),
              border: `1px solid ${alpha(color, 0.14)}`,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {footer}
            </Typography>
          </Box>
        )}
      </Stack>
    </Box>
  );
}
