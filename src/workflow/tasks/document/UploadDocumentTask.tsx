//src/workflow/tasks/document/UploadDocumentTask.tsx
import { Alert, Button, Stack, Typography } from "@mui/material";

type UploadDocumentTaskProps = {
  title: string;
  description?: string;
  readonly?: boolean;
};

export default function UploadDocumentTask({
  title,
  description,
  readonly = false,
}: UploadDocumentTaskProps) {
  return (
    <Stack spacing={1.5}>
      <Typography variant="subtitle2" fontWeight={900}>
        {title}
      </Typography>

      {description && (
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      )}

      {readonly ? (
        <Alert severity="info">Bu görev sadece görüntülenebilir.</Alert>
      ) : (
        <Button variant="contained" component="label">
          Belge Seç
          <input hidden type="file" />
        </Button>
      )}
    </Stack>
  );
}