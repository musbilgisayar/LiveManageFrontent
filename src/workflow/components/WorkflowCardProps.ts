// src/workflow/components/WorkflowCardProps.ts

import type { ReactNode } from "react";
import type { SxProps, Theme } from "@mui/material/styles";

export interface WorkflowCardProps {
  children: ReactNode;
  sx?: SxProps<Theme>;
}