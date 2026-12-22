import { Controller, useFormContext } from "react-hook-form";
import { SelectBlockProps } from "./FieldBlock.types";
import { FieldGroup } from "../FieldGroup";
import { CheckboxGroupBlock } from "./CheckboxGroupBlock";
import { Radio, Select } from "@repo/ui";
import { useDisplayRulesEvaluate, useError, useOptions } from "./hooks";

const SelectBlock = ({ definition, displayRules, name }: SelectBlockProps) => {
  const { control } = useFormContext();
  const fieldName = name ?? definition.name;
  const options = useOptions(definition.options, displayRules);
  const { isDisabled } = useDisplayRulesEvaluate(displayRules);
  const { hasError, message } = useError(fieldName);

  switch (definition.type) {
    case "radio":
      return (
        <FieldGroup label={definition.label} errorMessage={message}>
          <Controller
            name={fieldName}
            control={control}
            disabled={isDisabled}
            render={({ field }) => (
              <>
                {options.map((option, index) => (
                  <Radio
                    key={`${option.id}-${index}`}
                    label={option.label}
                    {...field}
                    value={option.value}
                    checked={field.value === option.value}
                  />
                ))}
              </>
            )}
          />
        </FieldGroup>
      );
    case "checkbox":
      return (
        <CheckboxGroupBlock
          definition={definition}
          options={options}
          name={fieldName}
          disabled={isDisabled}
        />
      );
    case "select":
    case "multi-select": {
      const multiple = definition.type === "multi-select";
      // The stored value can be outdated after the type or the options change
      const getValue = (value: unknown) => {
        const isOption = (v: unknown) => options.some((o) => o.value === v);
        if (multiple) {
          return Array.isArray(value) ? value.filter(isOption) : [];
        }
        return isOption(value) ? value : "";
      };
      return (
        <Controller
          name={fieldName}
          control={control}
          disabled={isDisabled}
          render={({ field }) => (
            <Select
              label={definition.label}
              options={options}
              multiple={multiple}
              error={hasError}
              helperText={message}
              {...field}
              value={getValue(field.value)}
            />
          )}
        />
      );
    }
    default:
      return <div />;
  }
};

export { SelectBlock };
