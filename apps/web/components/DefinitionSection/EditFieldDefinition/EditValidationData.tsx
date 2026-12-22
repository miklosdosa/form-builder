import { useCallback, useMemo } from "react";
import {
  FieldDefinition,
  ValidationConfigFormValues,
  ValidationRule,
} from "@repo/schemas-types";
import { EditFieldDefinitionData } from "./EditFieldDefinitionData";
import { useBoundStore } from "../../../store/formEditorStore";
import { formValidationFormDefinitions } from "../FieldDefinitionEditorForm.config";

type EditValidationDataProps = {
  definition: FieldDefinition;
};

const EditValidationData = ({ definition }: EditValidationDataProps) => {
  const { id, definitionType } = definition;
  const validation = useBoundStore((state) => state.validation);
  const updateValidation = useBoundStore((state) => state.updateValidation);

  const initialValues = validation[id];

  const transformedInitialValues = useMemo(() => {
    const rules = initialValues;
    let values = {};
    rules?.forEach((rule) => {
      if (rule.type === "required") {
        values = {
          ...values,
          isRequired: true,
          requiredErrorMessage: rule.errorMessage,
        };
      }
    });
    return values;
  }, [initialValues]);

  const handleSaveData = useCallback(
    (data: ValidationConfigFormValues) => {
      let rule: { [x: string]: ValidationRule[] } = {
        [id]: [],
      };
      if (data.isRequired) {
        rule = {
          [id]: [
            ...rule[id],
            {
              type: "required",
              errorMessage: data.requiredErrorMessage,
            },
          ],
        };
      }

      updateValidation(rule);

      return {
        errors: [],
      };
    },
    [id, updateValidation],
  );

  return (
    <EditFieldDefinitionData
      definitions={formValidationFormDefinitions[definitionType]}
      initialValues={transformedInitialValues}
      onSaveData={handleSaveData}
    />
  );
};

export { EditValidationData };
