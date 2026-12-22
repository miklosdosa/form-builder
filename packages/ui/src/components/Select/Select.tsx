import { forwardRef } from "react";

import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select as MuiSelect,
  SelectProps as MuiSelectProps,
} from "@mui/material";

type SelectProps = {
  label?: string;
  helperText?: string;
  options: { id: string; value: string; label: string }[];
};

const Select = forwardRef<HTMLSelectElement, MuiSelectProps & SelectProps>(
  ({ label = "", options = [], value = "", helperText, ...rest }, ref) => {
    return (
      <FormControl fullWidth error={rest.error} disabled={rest.disabled}>
        <InputLabel id={`${rest.name}-label`}>{label}</InputLabel>
        <MuiSelect
          labelId={`${rest.name}-label`}
          label={label}
          multiple={rest.multiple}
          size="small"
          value={value}
          {...rest}
        >
          {options.map((option, index) => (
            <MenuItem key={`${option.id}-${index}`} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </MuiSelect>
        {helperText && <FormHelperText>{helperText}</FormHelperText>}
      </FormControl>
    );
  }
);

export { Select };
