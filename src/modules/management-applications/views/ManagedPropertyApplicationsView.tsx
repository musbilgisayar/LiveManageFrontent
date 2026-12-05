"use client";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useRouter, useParams } from "next/navigation";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import PendingActionsOutlinedIcon from "@mui/icons-material/PendingActionsOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";

import { useApplications } from "../hooks/useApplications";
import { useI18n } from "@/app/context/i18nContext";

function getStatusColor(
  status: number
):
  | "default"
  | "warning"
  | "success"
  | "error"
  | "info" {
  switch (status) {
    case 0:
      return "warning";

    case 1:
      return "info";

    case 2:
      return "success";

    case 3:
      return "error";

    default:
      return "default";
  }
}

export default function ManagedPropertyApplicationsView() {
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;

  const {
    applications,
    isLoading,
    error,
  } = useApplications();


  const { t } = useI18n("management-applications");

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        py={8}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">
        {t("loadError")}
      </Alert>
    );
  }

  const pendingCount =
    applications.filter(
      (x) => x.status.value === 0
    ).length;

  const approvedCount =
    applications.filter(
      (x) => x.status.value === 2
    ).length;

  return (
    <Stack spacing={3}>

      {/* HERO */}

      <Paper
        sx={{
          p: 3,
          borderRadius: 3,
        }}
      >
        <Stack
          direction={{
            xs: "column",
            md: "row",
          }}
          justifyContent="space-between"
          alignItems={{
            xs: "flex-start",
            md: "center",
          }}
          spacing={2}
        >
          <Box>
            <Typography
              variant="h4"
              fontWeight={700}
            >
              {t("title")}
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              {t("description")}
            </Typography>
          </Box>

          <Button
            variant="contained"
            size="large"
            onClick={() =>
              router.push(
                `/${locale}/management-applications/create`
              )
            }
          >
            {t("create")}
          </Button>
        </Stack>
      </Paper>

      {/* SUMMARY */}

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 3 }}>
          <Card>
            <CardContent>
              <Stack spacing={1}>
                <AssignmentOutlinedIcon />

                <Typography variant="h5">
                  {applications.length}
                </Typography>

                <Typography color="text.secondary">
                  {t("summary.total")}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card>
            <CardContent>
              <Stack spacing={1}>
                <PendingActionsOutlinedIcon />

                <Typography variant="h5">
                  {pendingCount}
                </Typography>

                <Typography color="text.secondary">
                  {t("summary.pending")}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card>
            <CardContent>
              <Stack spacing={1}>
                <ApartmentOutlinedIcon />

                <Typography variant="h5">
                  {approvedCount}
                </Typography>

                <Typography color="text.secondary">
                  {t("summary.approved")}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <Card>
            <CardContent>
              <Stack spacing={1}>
                <VisibilityOutlinedIcon />

                <Typography variant="h5">
                  -
                </Typography>

                <Typography color="text.secondary">
                  {t("summary.review")}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* LIST */}

      {applications.length === 0 && (
        <Alert severity="info">
          {t("empty")}
        </Alert>
      )}

      {applications.map((item) => (
        <Paper
          key={item.id}
          variant="outlined"
          sx={{
            p: 3,
            borderRadius: 3,
          }}
        >
          <Stack spacing={2}>

            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography
                variant="h6"
                fontWeight={700}
              >
                {item.propertyName}
              </Typography>

              <Chip
                label={item.status.text}
                color={getStatusColor(item.status.value)}
              />
            </Stack>

            <Typography color="text.secondary">
              {item.applicationNumber}
            </Typography>

            {(item.applicantFullName || item.applicantEmail) && (
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 0.5, sm: 2.5 }}
                sx={{ color: "text.secondary" }}
              >
                {item.applicantFullName && (
                  <Stack direction="row" spacing={0.75} alignItems="center">
                    <PersonOutlineOutlinedIcon fontSize="small" />
                    <Typography variant="body2" fontWeight={600} color="text.primary">
                      {item.applicantFullName}
                    </Typography>
                  </Stack>
                )}

                {item.applicantEmail && (
                  <Stack direction="row" spacing={0.75} alignItems="center" sx={{ minWidth: 0 }}>
                    <MailOutlineOutlinedIcon fontSize="small" />
                    <Typography
                      variant="body2"
                      component="a"
                      href={`mailto:${item.applicantEmail}`}
                      sx={{ color: "inherit", textDecoration: "none", overflowWrap: "anywhere", "&:hover": { textDecoration: "underline" } }}
                    >
                      {item.applicantEmail}
                    </Typography>
                  </Stack>
                )}
              </Stack>
            )}

            <Typography>
              {item.description}
            </Typography>

            <Typography color="text.secondary">
              {t("totalUnitCount")}: {item.totalUnitCount}
            </Typography>

            <Stack
              direction="row"
              justifyContent="flex-end"
            >
              <Button
                variant="outlined"
                onClick={() =>
                  router.push(
                    `/${locale}/management-applications/${item.id}`
                  )
                }
              >
                {t("detail")}
              </Button>
            </Stack>

          </Stack>
        </Paper>
      ))}
    </Stack>
  );
}