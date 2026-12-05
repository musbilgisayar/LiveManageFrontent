//src/workflow/tasks/document/UploadDocumentTask.tsx
"use client";

import {
  Alert,
  Button,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { IconFile, IconPaperclip, IconX } from "@tabler/icons-react";

import { useI18nNs } from "@/app/context/i18nContext";

type UploadDocumentTaskProps = {
  title: string;
  description?: string;
  readonly?: boolean;
  files?: File[];
  accept?: string;
  multiple?: boolean;
  onFilesChange?: (files: File[]) => void;
};

/**
 * Genel "belge yükle" görevi: sadece dosya seçimini yönetir.
 * Dosyanın nereye yükleneceğine görevi kullanan modül karar verir.
 */
export default function UploadDocumentTask({
  title,
  description,
  readonly = false,
  files = [],
  accept = ".pdf,.jpg,.jpeg,.png",
  multiple = true,
  onFilesChange,
}: UploadDocumentTaskProps) {
  const { t } = useI18nNs("workflow");

  const handleSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";

    if (!selected.length) return;

    onFilesChange?.(multiple ? [...files, ...selected] : selected.slice(0, 1));
  };

  const handleRemove = (index: number) => {
    onFilesChange?.(files.filter((_, i) => i !== index));
  };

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
        <Alert severity="info">{t("workflow:task.readonly")}</Alert>
      ) : (
        <>
          {files.length > 0 && (
            <Stack spacing={0.75}>
              {files.map((file, index) => (
                <Stack
                  key={`${file.name}-${index}`}
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{
                    px: 1.25,
                    py: 0.75,
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <IconFile size={18} />
                  <Typography
                    variant="body2"
                    sx={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}
                  >
                    {file.name}
                  </Typography>
                  <IconButton
                    size="small"
                    aria-label={t("workflow:task.upload.remove")}
                    onClick={() => handleRemove(index)}
                  >
                    <IconX size={16} />
                  </IconButton>
                </Stack>
              ))}
            </Stack>
          )}

          <Button
            variant="outlined"
            component="label"
            startIcon={<IconPaperclip size={18} />}
            sx={{ alignSelf: "flex-start", textTransform: "none", fontWeight: 700 }}
          >
            {t("workflow:task.upload.select")}
            <input
              hidden
              type="file"
              accept={accept}
              multiple={multiple}
              onChange={handleSelect}
            />
          </Button>
        </>
      )}
    </Stack>
  );
}
