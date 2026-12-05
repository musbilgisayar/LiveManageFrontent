// src/workflow/types/responses/WorkflowActionRequestDto.ts

import type { WorkflowRequestStatus } from "../enums";
import type { WorkflowActionDto } from "./WorkflowActionDto";
import type { WorkflowEnumDisplayDto } from "./WorkflowEnumDisplayDto";

/**
 * Bir kaynak için açılmış workflow talebi (backend: WorkflowActionRequest).
 */
export interface WorkflowActionRequestDto {
  id: string;
  title: string | null;
  description: string | null;
  status: WorkflowEnumDisplayDto<WorkflowRequestStatus>;
  tasks: WorkflowActionDto[];
}
