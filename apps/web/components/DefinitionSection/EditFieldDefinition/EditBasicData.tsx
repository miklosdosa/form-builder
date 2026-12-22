import { useCallback } from "react";
import { useBoundStore } from "../../../store/formEditorStore";
import { FieldConfigFormValues, FieldDefinition } from "@repo/schemas-types";
import { EditFieldDefinitionData } from "./EditFieldDefinitionData";
import {
  fieldEditorFormsByKind,
  formDefinitionDisplayRules,
  formDefinitionLayout,
  formDefinitionValidationRules,
} from "../FieldDefinitionEditorForm.config";

const MULTIPLE_TYPES = ["checkbox", "multi-select"];
const SINGLE_TYPES = ["radio", "select"];

/** Keeps the select's render type in line with its "multiple" flag. */
const normalizeSelectType = (
  data: FieldConfigFormValues,
): FieldConfigFormValues => {
  if (!("multiple" in data)) {
    return data;
  }
  const allowedTypes = data.multiple ? MULTIPLE_TYPES : SINGLE_TYPES;
  if (allowedTypes.includes(data.type)) {
    return data;
  }
  return { ...data, type: data.multiple ? "multi-select" : "select" };
};

type EditBasicDataProps = {
  definition: FieldDefinition;
};

const EditBasicData = ({ definition }: EditBasicDataProps) => {
  const { id: definitionId, definitionType } = definition;
  const updateField = useBoundStore((state) => state.updateField);

  const handleSaveData = useCallback(
    (data: FieldConfigFormValues) => {
      const result = updateField({
        ...normalizeSelectType(data),
        currentId: definitionId,
      });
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
      initialDisplayRules={formDefinitionDisplayRules[definitionType]}
      layoutDefinition={formDefinitionLayout[definitionType]}
    />
  );
};

export { EditBasicData };
