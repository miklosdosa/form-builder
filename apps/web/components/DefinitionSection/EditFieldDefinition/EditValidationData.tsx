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
  const { name, definitionType } = definition;
  const validation = useBoundStore((state) => state.validation);
  const updateValidation = useBoundStore((state) => state.updateValidation);

  const initialValues = validation[name];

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
        [name]: [],
      };
      if (data.isRequired) {
        rule = {
          [name]: [
            ...rule[name],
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
    [name],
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
