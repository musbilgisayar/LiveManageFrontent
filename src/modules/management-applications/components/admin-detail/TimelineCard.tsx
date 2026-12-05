"use client";

import React from "react";

import {
  alpha,
  Box,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

import type { Theme } from "@mui/material/styles";

import { IconClock } from "@tabler/icons-react";

import { useI18nNs } from "@/app/context/i18nContext";

import SectionCard from "./shared/SectionCard";

import type {
  ManagementApplicationTimelineDto,
} from "../../types/ManagementApplication.types";

type TimelineCardProps = {
  timeline: ManagementApplicationTimelineDto[];
};

export default function TimelineCard({
  timeline,
}: TimelineCardProps) {
  const { t } =
    useI18nNs(
      "management-applications"
    );

  return (
    <SectionCard
      title={t(
        "admin.detail.timeline.title"
      )}
      icon={
        <IconClock size={19} />
      }
    >
      <Stack spacing={1.2}>
        {timeline.length === 0 ? (
          <Typography
            variant="body2"
            color="text.secondary"
          >
            Henüz işlem geçmişi yok.
          </Typography>
        ) : (
          timeline.map(
            (
              item,
              index
            ) => (
              <TimelineRow
                key={`${item.eventType}-${index}`}
                item={item}
              />
            )
          )
        )}
      </Stack>
    </SectionCard>
  );
}

function TimelineRow({
  item,
}: {
  item: ManagementApplicationTimelineDto;
}) {
  const theme =
    useTheme<Theme>();

  return (
    <Stack
      direction="row"
      spacing={1.1}
    >
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius:
            "50%",
          bgcolor:
            "primary.main",
          mt: 0.8,
          flexShrink: 0,
        }}
      />

      <Box
        sx={{
          pb: 1,
          borderBottom: `1px solid ${alpha(
            theme.palette
              .text.primary,
            0.06
          )}`,
          flex: 1,
          minWidth: 0,
        }}
      >
        <Typography
          fontWeight={900}
          sx={{
            overflowWrap:
              "anywhere",
          }}
        >
          {item.title}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            overflowWrap:
              "anywhere",
          }}
        >
          {item.actorName ??
            "Sistem"}
          {" • "}
          {
            item.occurredAtUtc
          }
        </Typography>

        {item.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 0.35,
              overflowWrap:
                "anywhere",
            }}
          >
            {
              item.description
            }
          </Typography>
        )}
      </Box>
    </Stack>
  );
}