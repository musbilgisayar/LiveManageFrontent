// src/workflow/types/requests/SubmitWorkflowActionDto.ts

/**
 * Kullanıcının tamamladığı tek görev (backend: SubmitWorkflowActionDto).
 * Hangi uç noktaya gönderileceğine kaynağın modülü karar verir.
 */
export interface SubmitWorkflowActionDto {
  workflowActionId: string;
  responseNote?: string | null;
}
