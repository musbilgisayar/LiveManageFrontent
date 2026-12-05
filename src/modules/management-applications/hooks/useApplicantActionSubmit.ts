// src/modules/management-applications/hooks/useApplicantActionSubmit.ts
"use client";

import { useCallback, useState } from "react";

import {
  WorkflowTaskType,
  type SubmitWorkflowActionDto,
  type WorkflowActionDto,
} from "@/workflow";

import {
  createApplicationDocument,
  getUploadedFileDocumentId,
  submitApplicantAction,
  uploadFileDocument,
} from "../services/managementApplication.service";

import { resolveDocumentTypeFromTargetField } from "../utils/applicantAction.mapper";

/** Workflow formundan bu hook'un ihtiyaç duyduğu kısım. */
type WorkflowFormAccess = {
  getFiles: (taskId: string) => File[];
  toSubmitActions: () => SubmitWorkflowActionDto[];
};

type SubmitResult =
  | { ok: true }
  | { ok: false; messageKey: string | null; userMessage: string | null };

// Yanıtla yüklenen belgeler, başvurunun ilk belgelerinden sonra sıralansın.
const RESPONSE_DOCUMENT_SORT_START = 100;

/**
 * Başvuranın açık talebe yanıtını gönderir:
 * 1) "Belge yükle" görevlerindeki dosyaları yükler ve başvuruya bağlar,
 * 2) görevleri backend'e tamamlandı olarak gönderir.
 */
export function useApplicantActionSubmit(applicationId: string) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const uploadTaskDocuments = useCallback(
    async (
      actions: WorkflowActionDto[],
      form: WorkflowFormAccess,
    ): Promise<SubmitResult> => {
      let sortOrder = RESPONSE_DOCUMENT_SORT_START;

      for (const action of actions) {
        if (action.taskType?.value !== WorkflowTaskType.UploadDocument) continue;

        const documentType = resolveDocumentTypeFromTargetField(action.targetField);

        for (const file of form.getFiles(action.id)) {
          sortOrder += 1;

          const uploadResponse = await uploadFileDocument({
            applicationId,
            documentType,
            file,
            isRequired: action.isRequired,
            isSensitive: false,
            sortOrder,
          });

          const fileDocumentId = getUploadedFileDocumentId(uploadResponse);

          if (!uploadResponse?.ok || !fileDocumentId) {
            return {
              ok: false,
              messageKey: "management-applications:applicant.tasks.uploadFailed",
              userMessage: uploadResponse?.userMessage ?? null,
            };
          }

          const relationResponse = await createApplicationDocument({
            applicationId,
            fileDocumentId,
            documentType,
            isRequired: action.isRequired,
            isSensitive: false,
            sortOrder,
          });

          // Uç nokta belgeyi zarfsız döner; HTTP hatasında fetcher zaten fırlatır.
          if (!relationResponse || relationResponse.ok === false) {
            return {
              ok: false,
              messageKey: "management-applications:applicant.tasks.uploadFailed",
              userMessage: relationResponse?.userMessage ?? null,
            };
          }
        }
      }

      return { ok: true };
    },
    [applicationId],
  );

  const submit = useCallback(
    async (
      actions: WorkflowActionDto[],
      form: WorkflowFormAccess,
    ): Promise<SubmitResult> => {
      if (isSubmitting) {
        return { ok: false, messageKey: null, userMessage: null };
      }

      setIsSubmitting(true);

      try {
        const uploadResult = await uploadTaskDocuments(actions, form);

        if (!uploadResult.ok) return uploadResult;

        const response = await submitApplicantAction(applicationId, {
          actions: form.toSubmitActions(),
        });

        if (!response?.ok) {
          return {
            ok: false,
            messageKey:
              response?.message ??
              "management-applications:applicant.tasks.submitFailed",
            userMessage: response?.userMessage ?? null,
          };
        }

        return { ok: true };
      } catch (error) {
        // fetcher HTTP hatalarında fırlatır; backend'in çevrilmiş mesajı error.message'dadır.
        const err = error as Error & { payload?: { message?: string } };

        return {
          ok: false,
          messageKey: err.payload?.message ?? null,
          userMessage: err.message || null,
        };
      } finally {
        setIsSubmitting(false);
      }
    },
    [applicationId, isSubmitting, uploadTaskDocuments],
  );

  return { submit, isSubmitting };
}
