import { useCallback, useMemo } from "react";
import { useBoundStore } from "../../../store/formEditorStore";
import {
  DisplayConfigFormValues,
  FieldDefinition,
  FormDisplayRules,
} from "@repo/schemas-types";
import { EditFieldDefinitionData } from "./EditFieldDefinitionData";
import { formDisplayRulesFormDefinitions } from "../FieldDefinitionEditorForm.config";

type EditDisplayRulesDataProps = {
  definition: FieldDefinition;
};

const EditDisplayRulesData = ({ definition }: EditDisplayRulesDataProps) => {
  const { definitionType, name } = definition;
  const display = useBoundStore((state) => state.display);
  const updateDisplay = useBoundStore((state) => state.updateDisplay);

  const initialValues = useMemo(() => {
    const rules = display[name];
    let values = {};
    rules?.forEach((rule) => {
      if (rule.type === "disabled") {
        values = {
          ...values,
          isDisabled: true,
        };
      }
      if (rule.type === "readOnly") {
        values = {
          ...values,
          isReadOnly: true,
        };
      }
    });
    return values;
  }, [name, display]);

  const handleSaveData = useCallback(
    (data: DisplayConfigFormValues) => {
      let rule: FormDisplayRules = {
        [definition.name]: [],
      };
      if (data.isDisabled) {
        rule = {
          [definition.name]: [
            ...rule[definition.name],
            {
              type: "disabled",
              conditions: true,
              value: true,
            },
          ],
        };
      }
      if (data.isReadOnly) {
        rule = {
          [definition.name]: [
            ...rule[definition.name],
            {
              type: "readOnly",
              conditions: true,
              value: true,
            },
          ],
        };
      }
      updateDisplay(rule);

      return {
        errors: [],
      };
    },
    [definition.name, updateDisplay],
  );

  return (
    <EditFieldDefinitionData
      definitions={formDisplayRulesFormDefinitions[definitionType]}
      initialValues={initialValues}
      onSaveData={handleSaveData}
    />
  );
};

export { EditDisplayRulesData };
