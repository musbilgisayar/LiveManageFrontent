
// src/workflow/components/WorkflowHeader.tsx

import { Box, Stack, Typography } from "@mui/material";
import WorkflowStatusChip from "./WorkflowStatusChip";
import { WorkflowHeaderProps } from "./WorkflowHeaderProps";

function StatBox({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <Box
      sx={{
        px: 1.5,
        py: 1.25,
        borderRadius: 2,
        border: "1px solid",
        borderColor: "divider",
        minWidth: 92,
      }}
    >
      <Typography
        variant="caption"
        color="text.secondary"
        fontWeight={700}
      >
        {label}
      </Typography>

      <Typography
        variant="h6"
        fontWeight={900}
        lineHeight={1.2}
      >
        {value}
      </Typography>
    </Box>
  );
}

export default function WorkflowHeader({
  title = "Workflow",
  subtitle,
  status,
  statusLabel,
  totalTaskCount,
  completedTaskCount,
  pendingTaskCount,
}: WorkflowHeaderProps) {
  return (
    <Stack spacing={2}>
      <Stack
        direction="row"
        alignItems="flex-start"
        justifyContent="space-between"
        spacing={2}
      >
        <Box>
          <Typography variant="h6" fontWeight={900}>
            {title}
          </Typography>

          {subtitle && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.25 }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>

        <WorkflowStatusChip
          status={status}
          label={statusLabel}
        />
      </Stack>

      <Stack
        direction="row"
        spacing={1.25}
        flexWrap="wrap"
        useFlexGap
      >
        <StatBox
          label="Toplam"
          value={totalTaskCount}
        />

        <StatBox
          label="Tamamlanan"
          value={completedTaskCount}
        />

        <StatBox
          label="Bekleyen"
          value={pendingTaskCount}
        />
      </Stack>
    </Stack>
  );
}