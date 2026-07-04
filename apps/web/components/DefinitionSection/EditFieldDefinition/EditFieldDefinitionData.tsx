import { enqueueSnackbar } from "notistack";
import { FieldDefinitions, GridLayout } from "@repo/schemas-types";
import { FieldBlockFormProvider } from "../../../shared/components";
import { FieldDefinitionEditorForm } from "../FieldDefinitionEditorForm";
import { useFields } from "../../../shared/hooks";
import { FieldValues } from "react-hook-form";
import { DefinitionError } from "../../../store/formEditorStore.types";

type EditFieldDefinitionDataProps<T> = {
  definitions: FieldDefinitions;
  onSaveData: (data: T) => { errors: DefinitionError[] };
  initialValues?: object;
  rules?: any;
  initialDisplayRules?: any;
  layoutDefinition?: GridLayout;
  successMessage?: string;
};

const EditFieldDefinitionData = <T extends FieldValues>({
  definitions,
  initialValues,
  onSaveData,
  rules,
  initialDisplayRules,
  layoutDefinition,
  successMessage,
}: EditFieldDefinitionDataProps<T>) => {
  const { formDefinition, defaultValues, validationSchema, displayRules } =
    useFields({
      definition: definitions,
      initialValues,
      rules,
      displayRules: initialDisplayRules,
    });

  console.log(JSON.stringify(formDefinition));

  const handleSaveData = (data: T) => {
    const result = onSaveData(data);
    if (result.errors.length === 0) {
      enqueueSnackbar(successMessage || "Saved", { variant: "success" });
    }
    return { errors: result.errors };
  };

  return (
    <FieldBlockFormProvider
      defaultValues={defaultValues}
      validationSchema={validationSchema}
    >
      <FieldDefinitionEditorForm
        formDefinition={formDefinition}
        layoutDefinition={layoutDefinition}
        displayRules={displayRules}
        onSaveData={handleSaveData}
      />
    </FieldBlockFormProvider>
  );
};

export { EditFieldDefinitionData };
