import { TextField } from "@mui/material";

type DateTaskProps = {
  label?: string;
  value?: string;
  readonly?: boolean;
  onChange?: (value: string) => void;
};

export default function DateTask({
  label = "Tarih",
  value = "",
  readonly = false,
  onChange,
}: DateTaskProps) {
  return (
    <TextField
      fullWidth
      size="small"
      type="date"
      label={label}
      value={value}
      disabled={readonly}
      InputLabelProps={{
        shrink: true,
      }}
      onChange={(event) => onChange?.(event.target.value)}
    />
  );
}