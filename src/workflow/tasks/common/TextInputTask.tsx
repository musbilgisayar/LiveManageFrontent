import { Stack, TextField, Typography } from "@mui/material";

type TextInputTaskProps = {
  title: string;
  description?: string;
  value?: string | number | null;
  readonly?: boolean;
  onChange?: (value: string) => void;
};

export default function TextInputTask({
  title,
  description,
  value,
  readonly = false,
  onChange,
}: TextInputTaskProps) {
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

      <TextField
        fullWidth
        size="small"
        value={value ?? ""}
        disabled={readonly}
        onChange={(event) => onChange?.(event.target.value)}
      />
    </Stack>
  );
}