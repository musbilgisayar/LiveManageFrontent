// src/workflow/hooks/useWorkflowTask.ts
"use client";

import { useCallback, useMemo, useState } from "react";

import { WorkflowTaskType } from "../types/enums";
import type { WorkflowTaskRendererValue } from "../renderer/WorkflowTaskRendererProps";
import type { SubmitWorkflowActionDto } from "../types/requests/SubmitWorkflowActionDto";

export type WorkflowTaskFormEntry = {
  value: WorkflowTaskRendererValue;
  note: string;
};

type FormTask = {
  id: string;
  taskType: WorkflowTaskType;
  isRequired: boolean;
};

/** Görevin kullanıcı tarafından yanıtlanmış sayılıp sayılmadığı. */
export function hasWorkflowTaskValue(
  taskType: WorkflowTaskType,
  value: WorkflowTaskRendererValue | undefined,
): boolean {
  switch (taskType) {
    case WorkflowTaskType.UploadDocument:
      return Array.isArray(value) && value.length > 0;

    case WorkflowTaskType.ConfirmInformation:
    case WorkflowTaskType.AcceptTerms:
      return value === true;

    default:
      return typeof value === "string"
        ? value.trim().length > 0
        : value !== null && value !== undefined;
  }
}

/**
 * Bekleyen görevler için kullanıcı girişlerini (değer + not) tutar.
 * Kaynaktan bağımsızdır: gönderim ve dosya yükleme kaynağın modülünde yapılır.
 */
export function useWorkflowTaskForm(tasks: FormTask[]) {
  const [entries, setEntries] = useState<Record<string, WorkflowTaskFormEntry>>({});

  const setValue = useCallback(
    (taskId: string | undefined, value: WorkflowTaskRendererValue) => {
      if (!taskId) return;

      setEntries((prev) => ({
        ...prev,
        [taskId]: { note: prev[taskId]?.note ?? "", value },
      }));
    },
    [],
  );

  const setNote = useCallback((taskId: string | undefined, note: string) => {
    if (!taskId) return;

    setEntries((prev) => ({
      ...prev,
      [taskId]: { value: prev[taskId]?.value ?? null, note },
    }));
  }, []);

  const reset = useCallback(() => setEntries({}), []);

  const isComplete = useMemo(
    () =>
      tasks.length > 0 &&
      tasks
        .filter((task) => task.isRequired)
        .every((task) =>
          hasWorkflowTaskValue(task.taskType, entries[task.id]?.value),
        ),
    [tasks, entries],
  );

  const getFiles = useCallback(
    (taskId: string): File[] => {
      const value = entries[taskId]?.value;
      return Array.isArray(value) ? value : [];
    },
    [entries],
  );

  /** Backend'e gidecek görev listesi (sadece bu formdaki görevler). */
  const toSubmitActions = useCallback(
    (): SubmitWorkflowActionDto[] =>
      tasks.map((task) => ({
        workflowActionId: task.id,
        responseNote: entries[task.id]?.note?.trim() || null,
      })),
    [tasks, entries],
  );

  return {
    entries,
    setValue,
    setNote,
    reset,
    isComplete,
    getFiles,
    toSubmitActions,
  };
}
