// src/workflow/index.ts
// Workflow katmanının dışa açık yüzü. Modüller workflow'u yalnızca buradan kullanır.

export * from "./types/enums";

export type { WorkflowEnumDisplayDto } from "./types/responses/WorkflowEnumDisplayDto";
export type { WorkflowActionDto } from "./types/responses/WorkflowActionDto";
export type { WorkflowActionRequestDto } from "./types/responses/WorkflowActionRequestDto";
export type { SubmitWorkflowActionDto } from "./types/requests/SubmitWorkflowActionDto";

export { default as WorkflowTaskRenderer } from "./renderer/WorkflowTaskRenderer";
export type {
  WorkflowTaskRendererProps,
  WorkflowTaskRendererTask,
  WorkflowTaskRendererValue,
} from "./renderer/WorkflowTaskRendererProps";

export {
  getWorkflowTaskTypeKey,
  isWorkflowTaskPending,
  mapWorkflowActionToRendererTask,
  sortWorkflowActions,
} from "./utils/workflow.mapper";

export {
  hasWorkflowTaskValue,
  useWorkflowTaskForm,
} from "./hooks/useWorkflowTask";
export type { WorkflowTaskFormEntry } from "./hooks/useWorkflowTask";
