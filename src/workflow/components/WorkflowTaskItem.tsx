// src/workflow/components/WorkflowTaskItem.tsx

import {
  Box,
  Button,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

import { WorkflowTaskStatus, WorkflowTaskType } from "../types/enums";
import { WorkflowTaskItemProps } from "./WorkflowTaskItemProps";

function getTaskTypeLabel(taskType: WorkflowTaskType): string {
  switch (taskType) {
    case WorkflowTaskType.UploadDocument:
      return "Belge Yükleme";

    case WorkflowTaskType.UpdateField:
      return "Alan Güncelleme";

    case WorkflowTaskType.ProvideInformation:
      return "Bilgi Girme";

    case WorkflowTaskType.ConfirmInformation:
      return "Bilgi Onayı";

    case WorkflowTaskType.AcceptTerms:
      return "Şart Kabulü";

    default:
      return "Görev";
  }
}

function getTaskStatusLabel(status: WorkflowTaskStatus): string {
  switch (status) {
    case WorkflowTaskStatus.Pending:
      return "Bekliyor";

    case WorkflowTaskStatus.Completed:
      return "Tamamlandı";

    case WorkflowTaskStatus.Cancelled:
      return "İptal Edildi";

    default:
      return "Bilinmiyor";
  }
}

function getTaskStatusColor(
  status: WorkflowTaskStatus
): "default" | "success" | "warning" | "error" {
  switch (status) {
    case WorkflowTaskStatus.Pending:
      return "warning";

    case WorkflowTaskStatus.Completed:
      return "success";

    case WorkflowTaskStatus.Cancelled:
      return "error";

    default:
      return "default";
  }
}

function getStatusMark(status: WorkflowTaskStatus): string {
  switch (status) {
    case WorkflowTaskStatus.Completed:
      return "✓";

    case WorkflowTaskStatus.Cancelled:
      return "×";

    case WorkflowTaskStatus.Pending:
    default:
      return "○";
  }
}

export default function WorkflowTaskItem({
  title,
  description,
  taskType,
  status,
  isRequired = false,
  actionLabel,
  onAction,
}: WorkflowTaskItemProps) {
  const isCompleted = status === WorkflowTaskStatus.Completed;

  return (
    <Box
      sx={{
        p: 1.75,
        borderRadius: 2.5,
        border: "1px solid",
        borderColor: "divider",
        bgcolor: isCompleted ? "action.hover" : "background.paper",
      }}
    >
      <Stack
        direction={{
          xs: "column",
          sm: "row",
        }}
        spacing={1.5}
        alignItems={{
          xs: "flex-start",
          sm: "center",
        }}
        justifyContent="space-between"
      >
        <Stack
          direction="row"
          spacing={1.5}
          alignItems="flex-start"
        >
          <Box
            sx={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              border: "1px solid",
              borderColor: isCompleted ? "success.main" : "divider",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            {getStatusMark(status)}
          </Box>

          <Box>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              flexWrap="wrap"
              useFlexGap
            >
              <Typography
                variant="subtitle2"
                fontWeight={900}
              >
                {title}
              </Typography>

              {isRequired && (
                <Chip
                  size="small"
                  label="Zorunlu"
                  variant="outlined"
                />
              )}
            </Stack>

            {description && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.35 }}
              >
                {description}
              </Typography>
            )}

            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
              useFlexGap
              sx={{ mt: 1 }}
            >
              <Chip
                size="small"
                label={getTaskTypeLabel(taskType)}
                variant="outlined"
              />

              <Chip
                size="small"
                label={getTaskStatusLabel(status)}
                color={getTaskStatusColor(status)}
                variant="outlined"
              />
            </Stack>
          </Box>
        </Stack>

        {actionLabel && onAction && (
          <Button
            size="small"
            variant="contained"
            onClick={onAction}
            disabled={isCompleted}
          >
            {actionLabel}
          </Button>
        )}
      </Stack>
    </Box>
  );
}