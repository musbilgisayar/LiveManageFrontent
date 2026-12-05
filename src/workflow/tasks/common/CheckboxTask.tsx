import {
  Checkbox,
  FormControlLabel,
  Stack,
  Typography,
} from "@mui/material";

type CheckboxTaskProps = {
  title: string;
  description?: string;
  checked?: boolean;
  readonly?: boolean;
  onChange?: (value: boolean) => void;
};

export default function CheckboxTask({
  title,
  description,
  checked = false,
  readonly = false,
  onChange,
}: CheckboxTaskProps) {
  return (
    <Stack spacing={1}>
      <FormControlLabel
        control={
          <Checkbox
            checked={checked}
            disabled={readonly}
            onChange={(event) => onChange?.(event.target.checked)}
          />
        }
        label={
          <Typography variant="subtitle2" fontWeight={900}>
            {title}
          </Typography>
        }
      />

      {description && (
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      )}
    </Stack>
  );
}