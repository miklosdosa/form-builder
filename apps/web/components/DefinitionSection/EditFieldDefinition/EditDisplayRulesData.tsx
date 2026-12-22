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
  const { definitionType, id } = definition;
  const display = useBoundStore((state) => state.display);
  const updateDisplay = useBoundStore((state) => state.updateDisplay);

  const initialValues = useMemo(() => {
    const rules = display[id];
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
  }, [id, display]);

  const handleSaveData = useCallback(
    (data: DisplayConfigFormValues) => {
      let rule: FormDisplayRules = {
        [id]: [],
      };
      if (data.isDisabled) {
        rule = {
          [id]: [
            ...rule[id],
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
          [id]: [
            ...rule[id],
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
    [id, updateDisplay],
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
