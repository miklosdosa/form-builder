import { Controller, useFormContext } from "react-hook-form";
import { FieldGroup } from "../FieldGroup";
import { Checkbox } from "@repo/ui";
import { useError } from "./hooks";

const CheckboxGroupBlock = ({ definition, options, name, disabled }: any) => {
  const { control } = useFormContext();
  const fieldName = name ?? definition.name;
  const { message } = useError(fieldName);
  return (
    <FieldGroup label={definition.label} errorMessage={message}>
      <Controller
        name={fieldName}
        control={control}
        disabled={disabled}
        render={({ field }) => {
          const { onChange } = field;
          const value: string[] = Array.isArray(field.value)
            ? field.value
            : [];
          const handleCheckboxChange = (checkboxValue: string) => {
            if (value.includes(checkboxValue)) {
              onChange(value.filter((v) => v !== checkboxValue));
            } else {
              onChange([...value, checkboxValue]);
            }
          };

          return (
            <>
              {options.map((option: any, index: number) => (
                <Checkbox
                  key={`${option.id}-${index}`}
                  label={option.label}
                  {...field}
                  checked={value.includes(option.value)}
                  onChange={() => handleCheckboxChange(option.value)}
                />
              ))}
            </>
          );
        }}
      />
    </FieldGroup>
  );
};

export { CheckboxGroupBlock };
