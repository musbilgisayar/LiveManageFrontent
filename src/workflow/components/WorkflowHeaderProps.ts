// src/workflow/components/WorkflowHeaderProps.ts

import { WorkflowRequestStatus } from "../types/enums";

export interface WorkflowHeaderProps {
  title?: string;
  subtitle?: string;

  status: WorkflowRequestStatus;
  statusLabel?: string;

  totalTaskCount: number;
  completedTaskCount: number;
  pendingTaskCount: number;
}
