import { PropsWithChildren } from "react";
import { FormHelperText, Stack } from "@mui/material";
import { InputLabel } from "@repo/ui";

type FieldGroupProps = { label?: string; errorMessage?: string };

const FieldGroup = ({
  label,
  errorMessage,
  children,
}: PropsWithChildren<FieldGroupProps>) => {
  return (
    <Stack sx={{ flexDirection: "column" }}>
      {label && <InputLabel label={label} />}
      <Stack direction="column">{children}</Stack>
      {errorMessage && <FormHelperText error>{errorMessage}</FormHelperText>}
    </Stack>
  );
};

export { FieldGroup };
