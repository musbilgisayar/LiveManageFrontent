// src/workflow/components/WorkflowTaskList.tsx

import {
  Alert,
  Stack,
  Typography,
} from "@mui/material";

import WorkflowTaskItem from "./WorkflowTaskItem";
import { WorkflowTaskListProps } from "./WorkflowTaskListProps";

export default function WorkflowTaskList({
  title = "Görevler",
  emptyText = "Görev bulunmuyor.",
  tasks,
  onTaskAction,
}: WorkflowTaskListProps) {
  if (!tasks.length) {
    return (
      <Alert severity="info">
        {emptyText}
      </Alert>
    );
  }

  return (
    <Stack spacing={1.5}>
      <Typography
        variant="subtitle1"
        fontWeight={900}
      >
        {title}
      </Typography>

      <Stack spacing={1.25}>
        {tasks.map((task, index) => (
          <WorkflowTaskItem
            key={task.id ?? `${task.taskType}-${index}`}
            {...task}
            onAction={
              task.onAction ??
              (onTaskAction
                ? () => onTaskAction(task)
                : undefined)
            }
          />
        ))}
      </Stack>
    </Stack>
  );
}