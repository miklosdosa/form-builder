import { z } from "zod";

import {
  SelectFieldTypes,
  FieldDefinitions,
  FieldKind,
  FieldDefinition,
  TextFieldDefinition,
  SelectFieldDefinition,
  DateFieldDefinition,
  FormDisplayRules,
} from "@repo/schemas-types";
import { booleanEvaluate } from "../../components/FieldBlock/helpers";
import { getObjectValue } from "../../../utils";

type SchemaRules = Record<
  string,
  {
    type: string;
    errorMessage?: string;
    value?: any;
  }[]
>;

const isEmptyValue = (value: unknown) =>
  value === undefined ||
  value === null ||
  value === "" ||
  value === false ||
  (Array.isArray(value) && value.length === 0);

/**
 * Builds the schema from the given fields only, so rules of other steps or
 * deleted fields never block the submit. Rules are keyed by field id. Unknown
 * keys are kept, otherwise values of fields without rules would be dropped.
 */
const getSchema = (
  fields: FieldDefinitions,
  rules?: SchemaRules,
  displayRules?: FormDisplayRules,
) =>
  z.looseObject({}).superRefine((data, ctx) => {
    const getValue = (fieldName: string) => getObjectValue(data, fieldName);

    fields.forEach((field) => {
      // Disabled fields can't be filled in and have no submitted value
      if (booleanEvaluate("disabled", getValue, displayRules?.[field.id])) {
        return;
      }

      const value: unknown = getValue(field.name);
      const addIssue = (message: string) =>
        ctx.addIssue({
          code: "custom",
          path: field.name.split("."),
          message,
        });

      for (const rule of rules?.[field.id] ?? []) {
        if (rule.type === "required" && isEmptyValue(value)) {
          addIssue(rule.errorMessage || "This field is required");
          return;
        }
        if (
          rule.type === "max" &&
          typeof value === "string" &&
          value.length > rule.value
        ) {
          addIssue(rule.errorMessage || `Maximum length is ${rule.value}`);
          return;
        }
      }
    });
  });

const getSelectDefaultValue = (type: SelectFieldTypes, initialValue?: any) => {
  switch (type) {
    case "checkbox":
    case "multi-select":
      return initialValue ?? [];
    case "radio":
    case "select":
      return initialValue ?? "";
    default:
      return undefined;
  }
};

const getDefaultValueByFieldType = (
  type: FieldKind,
  field: FieldDefinition,
  initialValue?: any,
) => {
  switch (type) {
    case "TextField":
      return initialValue ?? (field as TextFieldDefinition).defaultValue ?? "";
    case "SelectField":
      return getSelectDefaultValue(
        (field as SelectFieldDefinition).type,
        initialValue,
      );
    case "BooleanField":
      return initialValue ?? false;
    case "FieldArray":
      return initialValue ?? [];
    case "DateField":
      return initialValue ?? (field as DateFieldDefinition).defaultValue;
    default:
      return undefined;
  }
};

const getDefaultValues = (
  fields: FieldDefinitions,
  initialValues?: Record<string, any>,
) => {
  const defaultValues: Record<string, any> = {};

  fields.forEach((field) => {
    const name = field.name;
    const initialValue = initialValues?.[name];

    const value = getDefaultValueByFieldType(
      field.definitionType,
      field,
      initialValue,
    );

    defaultValues[name] = value;
  });

  return defaultValues;
};

export { getDefaultValues, getSchema };
