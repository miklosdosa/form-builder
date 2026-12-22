import { useMemo } from "react";

import { FieldDefinitions, FormDisplayRules } from "@repo/schemas-types";
import { getDefaultValues, getSchema } from "./helpers";

type useFieldsProps = {
  definition: FieldDefinitions;
  initialValues?: object;
  rules?: any;
  displayRules?: FormDisplayRules;
};

const useFields = ({
  definition,
  initialValues,
  rules,
  displayRules,
}: useFieldsProps) => {
  const defaultValuesMem = useMemo(
    () => getDefaultValues(definition, initialValues),
    [definition, initialValues],
  );

  const validationSchema = useMemo(
    () => getSchema(definition, rules, displayRules),
    [definition, rules, displayRules],
  );

  const displayRulesMem = useMemo(() => displayRules, [displayRules]);

  return {
    formDefinition: definition,
    defaultValues: defaultValuesMem,
    validationSchema,
    displayRules: displayRulesMem,
  };
};

export { useFields };
