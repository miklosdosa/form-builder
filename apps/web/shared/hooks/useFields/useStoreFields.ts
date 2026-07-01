import { useMemo } from "react";
import { useBoundStore } from "../../../store/formEditorStore";
import { getDefaultValues, getSchema } from "./helpers";

const useStoreFields = () => {
  const selectedStep = useBoundStore((state) => state.selectedStep);
  const fields = useBoundStore((state) => state.definitions);
  const validation = useBoundStore((state) => state.validation);
  const displayRules = useBoundStore((state) => state.display);
  const layouts = useBoundStore((state) => state.layouts);

  const validationSchema = useMemo(() => getSchema(validation), [validation]);

  const stepFields = fields[selectedStep] ?? [];

  return {
    fields: stepFields,
    validationSchema,
    defaultValues: getDefaultValues(stepFields),
    displayRules,
    layoutDefinition: layouts[selectedStep],
  };
};

export { useStoreFields };
