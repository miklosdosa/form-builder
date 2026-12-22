import { useMemo } from "react";
import { FieldDefinitions } from "@repo/schemas-types";
import { useBoundStore } from "../../../store/formEditorStore";
import { getDefaultValues, getSchema } from "./helpers";

const NO_FIELDS: FieldDefinitions = [];

/** Fields of the given step, or of the step selected in the editor. */
const useStoreFields = (stepId?: string) => {
  const selectedStep = useBoundStore((state) => state.selectedStep);
  const step = stepId ?? selectedStep;
  const fields = useBoundStore((state) => state.definitions[step]) ?? NO_FIELDS;
  const validation = useBoundStore((state) => state.validation);
  const displayRules = useBoundStore((state) => state.display);
  const layoutDefinition = useBoundStore((state) => state.layouts[step]);

  const validationSchema = useMemo(
    () => getSchema(fields, validation, displayRules),
    [fields, validation, displayRules],
  );

  // Has to be stable: the form is reset whenever the default values change
  const defaultValues = useMemo(() => getDefaultValues(fields), [fields]);

  return {
    fields,
    validationSchema,
    defaultValues,
    displayRules,
    layoutDefinition,
  };
};

export { useStoreFields };
