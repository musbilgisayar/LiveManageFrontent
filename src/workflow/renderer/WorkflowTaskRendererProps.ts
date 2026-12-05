import { WorkflowTaskStatus, WorkflowTaskType } from "../types/enums";

/**
 * Görevin kullanıcıdan topladığı değer.
 * UploadDocument → seçilen dosyalar; metin görevleri → string; onay görevleri → boolean.
 */
export type WorkflowTaskRendererValue = string | number | boolean | File[] | null;

export interface WorkflowTaskRendererTask {
  id?: string;
  title: string;
  description?: string;
  taskType: WorkflowTaskType;
  status: WorkflowTaskStatus;
  isRequired?: boolean;
  value?: WorkflowTaskRendererValue;
  /** Kullanıcının göreve eklediği yanıt notu. */
  note?: string;
}

export interface WorkflowTaskRendererProps {
  task: WorkflowTaskRendererTask;
  readonly?: boolean;
  /** Verilirse görevin altında yanıt notu alanı gösterilir. */
  showNote?: boolean;
  onChange?: (
    taskId: string | undefined,
    value: WorkflowTaskRendererValue
  ) => void;
  onNoteChange?: (taskId: string | undefined, note: string) => void;
}
