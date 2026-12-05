// src/workflow/utils/workflow.mapper.ts

import { WorkflowTaskStatus, WorkflowTaskType } from "../types/enums";
import type { WorkflowActionDto } from "../types/responses/WorkflowActionDto";
import type { WorkflowTaskRendererTask } from "../renderer/WorkflowTaskRendererProps";

const TASK_TYPE_KEYS: Record<WorkflowTaskType, string> = {
  [WorkflowTaskType.UploadDocument]: "uploadDocument",
  [WorkflowTaskType.UpdateField]: "updateField",
  [WorkflowTaskType.ProvideInformation]: "provideInformation",
  [WorkflowTaskType.ConfirmInformation]: "confirmInformation",
  [WorkflowTaskType.AcceptTerms]: "acceptTerms",
};

/** Görev türünün çeviri anahtarı: workflow:task.type.{uploadDocument|...} */
export function getWorkflowTaskTypeKey(taskType: WorkflowTaskType): string {
  return `workflow:task.type.${TASK_TYPE_KEYS[taskType] ?? "unknown"}`;
}

export function isWorkflowTaskPending(action: WorkflowActionDto): boolean {
  return action.status?.value === WorkflowTaskStatus.Pending;
}

/**
 * Backend görevini renderer'ın beklediği şekle çevirir.
 * Başlık görev türünden, açıklama yöneticinin notundan gelir.
 */
export function mapWorkflowActionToRendererTask(
  action: WorkflowActionDto,
  translate: (key: string) => string,
): WorkflowTaskRendererTask {
  const taskType = action.taskType?.value as WorkflowTaskType;

  return {
    id: action.id,
    title: translate(getWorkflowTaskTypeKey(taskType)),
    description: action.adminNote ?? undefined,
    taskType,
    status: action.status?.value as WorkflowTaskStatus,
    isRequired: action.isRequired,
  };
}

/** Sıralı görev listesi (SortOrder'a göre). */
export function sortWorkflowActions(actions: WorkflowActionDto[]): WorkflowActionDto[] {
  return [...actions].sort((a, b) => a.sortOrder - b.sortOrder);
}
