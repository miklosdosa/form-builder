"use client";
import { LayoutForm } from "./LayoutForm";
import { FieldBlockFormProvider } from "../../shared/components";
import { useStoreFields } from "../../shared/hooks";

const LayoutFormWrapper = () => {
  const { defaultValues, validationSchema } = useStoreFields();
  return (
    <FieldBlockFormProvider
      defaultValues={defaultValues}
      validationSchema={validationSchema}
    >
      <LayoutForm />
    </FieldBlockFormProvider>
  );
};

export { LayoutFormWrapper };
