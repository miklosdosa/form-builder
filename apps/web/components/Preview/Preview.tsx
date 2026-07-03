"use client";
import { PreviewForm } from "./PreviewForm";
import { FieldBlockFormProvider } from "../../shared/components";
import { useStoreFields } from "../../shared/hooks";
import { PreviewFormSteps } from "./PreviewFormSteps";
import { Stack } from "@mui/material";

const Preview = () => {
  const { defaultValues, validationSchema } = useStoreFields();

  return (
    <Stack spacing={4}>
      <PreviewFormSteps />
      <FieldBlockFormProvider
        defaultValues={defaultValues}
        validationSchema={validationSchema}
      >
        <PreviewForm />
      </FieldBlockFormProvider>
    </Stack>
  );
};

export { Preview };
