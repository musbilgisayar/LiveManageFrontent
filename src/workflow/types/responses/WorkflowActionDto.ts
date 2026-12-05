// src/workflow/types/responses/WorkflowActionDto.ts

import type { WorkflowTaskStatus, WorkflowTaskType } from "../enums";
import type { WorkflowEnumDisplayDto } from "./WorkflowEnumDisplayDto";

/**
 * Kullanıcıdan istenen tek bir görev (backend: WorkflowAction).
 */
export interface WorkflowActionDto {
  id: string;
  taskType: WorkflowEnumDisplayDto<WorkflowTaskType>;
  status: WorkflowEnumDisplayDto<WorkflowTaskStatus>;
  /** Görevin hedeflediği alan (örn. identityDocument). Anlamını kaynağın modülü bilir. */
  targetField: string | null;
  adminNote: string | null;
  isRequired: boolean;
  sortOrder: number;
  completedAtUtc: string | null;
}
