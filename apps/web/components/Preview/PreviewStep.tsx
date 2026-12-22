import { FieldValues } from "react-hook-form";
import { FieldBlockFormProvider } from "../../shared/components";
import { useStoreFields } from "../../shared/hooks";
import { PreviewForm } from "./PreviewForm";

type PreviewStepProps = {
  stepId: string;
  onSubmit: (data: FieldValues) => void;
};

const PreviewStep = ({ stepId, onSubmit }: PreviewStepProps) => {
  const { defaultValues, validationSchema } = useStoreFields(stepId);

  return (
    <FieldBlockFormProvider
      defaultValues={defaultValues}
      validationSchema={validationSchema}
    >
      <PreviewForm stepId={stepId} onSubmit={onSubmit} />
    </FieldBlockFormProvider>
  );
};

export { PreviewStep };
