import { FieldErrors, FieldValues, useFormContext } from "react-hook-form";
import { Stack } from "@mui/material";
import { publish } from "../../events";
import { Button } from "@repo/ui";
import { PreviewFormContent } from "./PreviewFormContent";

const PreviewForm = () => {
  const methods = useFormContext();
  const { handleSubmit } = methods;

  const handleValid = (data: unknown) => {
    publish("onStepSubmit", { proceed: () => alert(JSON.stringify(data)) });
  };

  const handleInvalid = (data: FieldErrors<FieldValues>) => {
    const errors = Object.keys(data).map((key) => ({
      field: key,
      type: data[key]?.type,
    }));
    console.log(JSON.stringify(errors));
  };

  return (
    <form onSubmit={handleSubmit(handleValid, handleInvalid)}>
      <Stack direction="column" spacing={2}>
        <PreviewFormContent />
        <div>
          <Button label="Submit" type="submit" />
        </div>
      </Stack>
    </form>
  );
};

export { PreviewForm };
