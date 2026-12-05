import { WorkflowTaskStatus, WorkflowTaskType } from "../types/enums";

export type WorkflowTaskRendererValue = string | number | boolean | null;

export interface WorkflowTaskRendererTask {
  id?: string;
  title: string;
  description?: string;
  taskType: WorkflowTaskType;
  status: WorkflowTaskStatus;
  isRequired?: boolean;
  value?: WorkflowTaskRendererValue;
}

export interface WorkflowTaskRendererProps {
  task: WorkflowTaskRendererTask;
  readonly?: boolean;
  onChange?: (
    taskId: string | undefined,
    value: WorkflowTaskRendererValue
  ) => void;
}