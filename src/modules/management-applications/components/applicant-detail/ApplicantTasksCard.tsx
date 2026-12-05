// src/modules/management-applications/components/applicant-detail/ApplicantTasksCard.tsx
"use client";

import React, { useMemo, useState } from "react";

import {
  Alert,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { IconChecklist, IconSend } from "@tabler/icons-react";

import { useI18nNs } from "@/app/context/i18nContext";
import {
  WorkflowTaskRenderer,
  isWorkflowTaskPending,
  mapWorkflowActionToRendererTask,
  sortWorkflowActions,
  useWorkflowTaskForm,
  type WorkflowActionRequestDto,
} from "@/workflow";

import SectionCard from "../admin-detail/shared/SectionCard";
import { useApplicantActionSubmit } from "../../hooks/useApplicantActionSubmit";

type ApplicantTasksCardProps = {
  applicationId: string;
  workflow: WorkflowActionRequestDto;
  onCompleted?: () => void;
};

const k = (key: string) => `management-applications:applicant.tasks.${key}`;

/**
 * Başvurana, yöneticinin açtığı belge/düzeltme talebini gösterir ve yanıtlatır.
 * Görevlerin çizimi workflow katmanına (WorkflowTaskRenderer) aittir; bu kart
 * sadece başvuruya özgü gönderimi bağlar.
 */
export default function ApplicantTasksCard({
  applicationId,
  workflow,
  onCompleted,
}: ApplicantTasksCardProps) {
  const { t } = useI18nNs(["management-applications", "workflow"]);

  const pendingActions = useMemo(
    () => sortWorkflowActions(workflow.tasks ?? []).filter(isWorkflowTaskPending),
    [workflow.tasks],
  );

  const formTasks = useMemo(
    () =>
      pendingActions.map((action) => ({
        id: action.id,
        taskType: action.taskType.value,
        isRequired: action.isRequired,
      })),
    [pendingActions],
  );

  const form = useWorkflowTaskForm(formTasks);
  const { submit, isSubmitting } = useApplicantActionSubmit(applicationId);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async () => {
    setErrorMessage(null);

    const result = await submit(pendingActions, form);

    if (!result.ok) {
      setErrorMessage(
        result.userMessage ||
          (result.messageKey ? t(result.messageKey) : null) ||
          t(k("submitFailed")),
      );
      return;
    }

    setIsSubmitted(true);
    form.reset();
    onCompleted?.();
  };

  return (
    <SectionCard
      title={t(k("title"))}
      description={t(k("description"))}
      icon={<IconChecklist size={19} />}
    >
      <Stack spacing={2}>
        {isSubmitted && (
          <Alert severity="success" sx={{ borderRadius: 3 }}>
            {t(k("submitted"))}
          </Alert>
        )}

        {errorMessage && (
          <Alert severity="error" sx={{ borderRadius: 3 }}>
            {errorMessage}
          </Alert>
        )}

        {workflow.description && (
          <Alert severity="warning" sx={{ borderRadius: 3 }}>
            <Typography variant="body2" fontWeight={700}>
              {t(k("adminNote"))}
            </Typography>
            <Typography variant="body2" sx={{ overflowWrap: "anywhere" }}>
              {workflow.description}
            </Typography>
          </Alert>
        )}

        {pendingActions.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            {t(k("empty"))}
          </Typography>
        ) : (
          <>
            {pendingActions.map((action) => {
              const task = mapWorkflowActionToRendererTask(action, t);
              const entry = form.entries[action.id];

              return (
                <WorkflowTaskRenderer
                  key={action.id}
                  task={{ ...task, value: entry?.value ?? null, note: entry?.note }}
                  readonly={isSubmitting}
                  showNote
                  onChange={form.setValue}
                  onNoteChange={form.setNote}
                />
              );
            })}

            <Button
              variant="contained"
              color="primary"
              disabled={!form.isComplete || isSubmitting}
              onClick={handleSubmit}
              startIcon={
                isSubmitting ? (
                  <CircularProgress size={18} color="inherit" />
                ) : (
                  <IconSend size={18} />
                )
              }
              sx={{
                alignSelf: "flex-end",
                height: 44,
                px: 3,
                borderRadius: 999,
                fontWeight: 900,
                textTransform: "none",
              }}
            >
              {isSubmitting ? t(k("submitting")) : t(k("submit"))}
            </Button>

            {!form.isComplete && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ alignSelf: "flex-end" }}
              >
                {t(k("completeRequired"))}
              </Typography>
            )}
          </>
        )}
      </Stack>
    </SectionCard>
  );
}
