import { FieldValues, useFormContext } from "react-hook-form";
import { Stack } from "@mui/material";
import { Button } from "@repo/ui";
import { PreviewFormContent } from "./PreviewFormContent";

type PreviewFormProps = {
  stepId: string;
  onSubmit: (data: FieldValues) => void;
};

const PreviewForm = ({ stepId, onSubmit }: PreviewFormProps) => {
  const { handleSubmit } = useFormContext();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack direction="column" spacing={2}>
        <PreviewFormContent stepId={stepId} />
        <div>
          <Button label="Submit" type="submit" />
        </div>
      </Stack>
    </form>
  );
};

export { PreviewForm };
