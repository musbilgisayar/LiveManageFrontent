// src/workflow/renderer/WorkflowTaskRenderer.tsx

import { Alert, Box } from "@mui/material";

import { WorkflowTaskType } from "../types/enums";
import {
  CheckboxTask,
  TextInputTask,
  UploadDocumentTask,
} from "../tasks";

import { WorkflowTaskRendererProps } from "./WorkflowTaskRendererProps";

export default function WorkflowTaskRenderer({
  task,
  readonly = false,
  onChange,
}: WorkflowTaskRendererProps) {
  const handleChange = (value: string | number | boolean | null) => {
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
      {renderTask()}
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
            Desteklenmeyen workflow görev tipi.
          </Alert>
        );
    }
  }
}