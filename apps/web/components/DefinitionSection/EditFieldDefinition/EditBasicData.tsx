import { useCallback } from "react";
import { useBoundStore } from "../../../store/formEditorStore";
import { FieldConfigFormValues, FieldDefinition } from "@repo/schemas-types";
import { EditFieldDefinitionData } from "./EditFieldDefinitionData";
import {
  fieldEditorFormsByKind,
  formDefinitionLayout,
  formDefinitionValidationRules,
} from "../FieldDefinitionEditorForm.config";

type EditBasicDataProps = {
  definition: FieldDefinition;
};

const EditBasicData = ({ definition }: EditBasicDataProps) => {
  const { id: definitionId, definitionType } = definition;
  const updateField = useBoundStore((state) => state.updateField);

  const handleSaveData = useCallback(
    (data: FieldConfigFormValues) => {
      console.log(data);
      const result = updateField({ ...data, currentId: definitionId });
      return { errors: result.errors };
    },
    [definitionId, updateField],
  );

  return (
    <EditFieldDefinitionData
      definitions={fieldEditorFormsByKind[definitionType]}
      initialValues={definition}
      onSaveData={handleSaveData}
      rules={formDefinitionValidationRules[definitionType]}
      layoutDefinition={formDefinitionLayout[definitionType]}
    />
  );
};

export { EditBasicData };
