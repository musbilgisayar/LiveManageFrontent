// src/workflow/types/responses/WorkflowEnumDisplayDto.ts

/**
 * Backend EnumDisplayDto karşılığı (value + code + text).
 * Workflow katmanı başka modüllerin tiplerine bağımlı olmasın diye burada tanımlıdır.
 */
export interface WorkflowEnumDisplayDto<TValue extends number = number> {
  value: TValue;
  code: string;
  text: string;
  localizationKey?: string | null;
  color?: string | null;
  icon?: string | null;
}
