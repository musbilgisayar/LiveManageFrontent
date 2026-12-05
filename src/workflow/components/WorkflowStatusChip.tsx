// src/workflow/components/WorkflowStatusChip.tsx

import { Chip } from "@mui/material";
import { WorkflowRequestStatus } from "../types/enums";

type WorkflowStatusChipProps = {
  status: WorkflowRequestStatus;
  label?: string;
  size?: "small" | "medium";
};

function getStatusLabel(status: WorkflowRequestStatus): string {
  switch (status) {
    case WorkflowRequestStatus.Pending:
      return "Bekliyor";

    case WorkflowRequestStatus.InProgress:
      return "Devam Ediyor";

    case WorkflowRequestStatus.Completed:
      return "Tamamlandı";

    case WorkflowRequestStatus.Cancelled:
      return "İptal Edildi";

    default:
      return "Bilinmiyor";
  }
}

function getStatusColor(
  status: WorkflowRequestStatus
): "default" | "primary" | "success" | "warning" | "error" {
  switch (status) {
    case WorkflowRequestStatus.Pending:
      return "warning";

    case WorkflowRequestStatus.InProgress:
      return "primary";

    case WorkflowRequestStatus.Completed:
      return "success";

    case WorkflowRequestStatus.Cancelled:
      return "error";

    default:
      return "default";
  }
}

export default function WorkflowStatusChip({
  status,
  label,
  size = "small",
}: WorkflowStatusChipProps) {
  return (
    <Chip
      size={size}
      label={label ?? getStatusLabel(status)}
      color={getStatusColor(status)}
      variant="outlined"
      sx={{
        fontWeight: 700,
      }}
    />
  );
}