// src/workflow/renderer/WorkflowTaskRenderer.tsx
"use client";

import { Alert, Box, Stack, TextField } from "@mui/material";

import { useI18nNs } from "@/app/context/i18nContext";

import { WorkflowTaskType } from "../types/enums";
// Barrel (../tasks) yerine doğrudan dosyalar: iskeletteki henüz boş görev dosyaları içeri alınmasın.
import CheckboxTask from "../tasks/common/CheckboxTask";
import TextInputTask from "../tasks/common/TextInputTask";
import UploadDocumentTask from "../tasks/document/UploadDocumentTask";

import {
  WorkflowTaskRendererProps,
  WorkflowTaskRendererValue,
} from "./WorkflowTaskRendererProps";

export default function WorkflowTaskRenderer({
  task,
  readonly = false,
  showNote = false,
  onChange,
  onNoteChange,
}: WorkflowTaskRendererProps) {
  const { t } = useI18nNs("workflow");

  const handleChange = (value: WorkflowTaskRendererValue) => {
    onChange?.(task.id, value);
  };

  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2.5,
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Stack spacing={1.5}>
        {renderTask()}

        {showNote && !readonly && (
          <TextField
            size="small"
            fullWidth
            multiline
            minRows={2}
            label={t("workflow:task.note.label")}
            placeholder={t("workflow:task.note.placeholder")}
            value={task.note ?? ""}
            onChange={(event) => onNoteChange?.(task.id, event.target.value)}
            inputProps={{ maxLength: 2000 }}
          />
        )}
      </Stack>
    </Box>
  );

  function renderTask() {
    switch (task.taskType) {
      case WorkflowTaskType.UploadDocument:
        return (
          <UploadDocumentTask
            title={task.title}
            description={task.description}
            readonly={readonly}
            files={Array.isArray(task.value) ? task.value : []}
            onFilesChange={handleChange}
          />
        );

      case WorkflowTaskType.UpdateField:
      case WorkflowTaskType.ProvideInformation:
        return (
          <TextInputTask
            title={task.title}
            description={task.description}
            value={
              typeof task.value === "string" ||
              typeof task.value === "number"
                ? task.value
                : ""
            }
            readonly={readonly}
            onChange={handleChange}
          />
        );

      case WorkflowTaskType.ConfirmInformation:
      case WorkflowTaskType.AcceptTerms:
        return (
          <CheckboxTask
            title={task.title}
            description={task.description}
            checked={Boolean(task.value)}
            readonly={readonly}
            onChange={handleChange}
          />
        );

      default:
        return (
          <Alert severity="warning">
            {t("workflow:task.unsupported")}
          </Alert>
        );
    }
  }
}
