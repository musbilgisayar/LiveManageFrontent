// src/workflow/components/WorkflowTaskItemProps.ts

import { WorkflowTaskStatus, WorkflowTaskType } from "../types/enums";

export interface WorkflowTaskItemProps {
  id?: string;

  title: string;

  description?: string;

  taskType: WorkflowTaskType;

  status: WorkflowTaskStatus;

  isRequired?: boolean;

  actionLabel?: string;

  onAction?: () => void;
}