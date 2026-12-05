// src/workflow/components/WorkflowCard.tsx

import { Card, CardContent } from "@mui/material";
import { WorkflowCardProps } from "./WorkflowCardProps";

export default function WorkflowCard({ children, sx }: WorkflowCardProps) {
  return (
    <Card
      elevation={0}
      sx={[
        {
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          overflow: "hidden",
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <CardContent
        sx={{
          p: 2.5,
          "&:last-child": {
            pb: 2.5,
          },
        }}
      >
        {children}
      </CardContent>
    </Card>
  );
}