// src/workflow/components/WorkflowTaskListProps.ts

import { WorkflowTaskItemProps } from "./WorkflowTaskItemProps";

export interface WorkflowTaskListProps {
  title?: string;

  emptyText?: string;

  tasks: WorkflowTaskItemProps[];

  onTaskAction?: (task: WorkflowTaskItemProps) => void;
}