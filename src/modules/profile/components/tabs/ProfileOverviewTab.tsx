// src/modules/profile/components/tabs/ProfileOverviewTab.tsx

"use client";

import {
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import type { ProfileMeDto } from "../../types/ProfileMeDto";

type Props = {
  profile: ProfileMeDto;
};

function Field({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) {
  return (
    <Stack spacing={0.5}>
      <Typography
        variant="caption"
        color="text.secondary"
      >
        {label}
      </Typography>

      <Typography variant="body2">
        {value || "—"}
      </Typography>
    </Stack>
  );
}

export default function ProfileOverviewTab({
  profile,
}: Props) {
  const user = profile.user;
  const detail = profile.profile;

  return (
    <Grid container spacing={3}>
      
      {/* Kişisel Bilgiler */}

      <Grid size={{ xs: 12, md: 6 }}>
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Typography
                variant="h6"
                fontWeight={700}
              >
                Kişisel Bilgiler
              </Typography>

              <Field
                label="Ad Soyad"
                value={
                  detail?.fullName ??
                  user?.fullName
                }
              />

              <Field
                label="Doğum Tarihi"
                value={
                  detail?.dateOfBirth
                }
              />

              <Field
                label="Cinsiyet"
                value={
                  detail?.gender?.toString()
                }
              />
            </Stack>
          </CardContent>
        </Card>
      </Grid>

      {/* Mesleki Bilgiler */}

      <Grid size={{ xs: 12, md: 6 }}>
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Typography
                variant="h6"
                fontWeight={700}
              >
                Mesleki Bilgiler
              </Typography>

              <Field
                label="Meslek"
                value={
                  detail?.jobTitle
                }
              />

              <Field
                label="Şirket"
                value={
                  detail?.companyName
                }
              />

              <Field
                label="Departman"
                value={
                  detail?.department
                }
              />
            </Stack>
          </CardContent>
        </Card>
      </Grid>

      {/* Hesap Bilgileri */}

      <Grid size={{ xs: 12 }}>
        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Typography
                variant="h6"
                fontWeight={700}
              >
                Hesap Bilgileri
              </Typography>

              <Field
                label="Kullanıcı Adı"
                value={
                  user?.userName
                }
              />

              <Field
                label="E-Posta"
                value={
                  user?.email
                }
              />

              <Field
                label="Telefon"
                value={
                  user?.phoneNumber
                }
              />
            </Stack>
          </CardContent>
        </Card>
      </Grid>

    </Grid>
  );
}