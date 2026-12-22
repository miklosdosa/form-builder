import { StateCreator } from "zustand";
import {
  DefinitionError,
  FormDefinitionSlice,
  PayloadUpdate,
  SliceIntersection,
} from "../formEditorStore.types";
import { FormStepDefinitions } from "@repo/schemas-types";

const initialDefinitions: FormStepDefinitions = {
  initial_step: [],
};

const calculateUpdateResult = (
  state: SliceIntersection,
  { currentId, ...changes }: PayloadUpdate,
) => {
  const errors: DefinitionError[] = [];
  const fields = [...state.definitions[state.selectedStep]];
  const position = fields.findIndex((field) => field.id === currentId);

  if (position === -1) {
    throw Error("Block not found");
  }

  const isNameTaken = fields.some(
    (field) => field.id !== currentId && field.name === changes.name,
  );

  if (isNameTaken) {
    errors.push({
      fieldId: currentId,
      propertyName: "name",
      code: "NAME_NOT_UNIQUE",
    });
  } else {
    // The id never changes: layouts, validation and display rules refer to it
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updated: any = { ...fields[position], ...changes, id: currentId };

    fields.splice(position, 1, updated);
  }

  return {
    fields,
    errors,
  };
};

const omitKey = <T>(record: Record<string, T>, key: string) =>
  Object.fromEntries(
    Object.entries(record).filter(([recordKey]) => recordKey !== key),
  );

const formDefinitionSlice: StateCreator<
  SliceIntersection,
  [],
  [],
  FormDefinitionSlice
> = (set, get) => ({
  definitions: initialDefinitions,
  errors: [],
  fieldUnderEdit: null,
  setFieldUnderEdit: (id) =>
    set(() => ({
      fieldUnderEdit: id,
      errors: [],
    })),
  addField: (payload) =>
    set((state) => {
      // Determine appropriate default type based on definitionType
      const getDefaultType = (definitionType?: string) => {
        switch (definitionType) {
          case "SelectField":
            return "select";
          case "FieldArray":
            return "array";
          case "BooleanField":
            return "boolean";
          case "DateField":
            return "date";
          default:
            return "text";
        }
      };

      const newField = {
        id: payload.id,
        name: payload.name,
        type: payload.type ?? getDefaultType(payload.definitionType),
        definitionType: payload.definitionType ?? "TextField",
      };

      return {
        definitions: {
          ...state.definitions,
          [state.selectedStep]: [
            ...state.definitions[state.selectedStep],
            newField as any, // Type assertion needed due to union type complexity
          ],
        },
        layouts: {
          ...state.layouts,
          [state.selectedStep]: [
            ...state.layouts[state.selectedStep],
            {
              i: payload.id,
              x: 0,
              y: state.layouts[state.selectedStep].length,
              w: 12,
              h: 1,
            },
          ],
        },
      };
    }),
  updateField: (payload) => {
    const result = calculateUpdateResult(get(), payload);
    set((state) => ({
      definitions: {
        ...state.definitions,
        [state.selectedStep]: result.fields,
      },
      errors: result.errors,
    }));
    return result;
  },
  deleteField: (payload) =>
    set((state) => {
      const oldPosition = state.definitions[state.selectedStep].findIndex(
        (field) => field.id === payload.id
      );

      if (oldPosition === -1) {
        throw Error("Block not found");
      }

      const fields = [...state.definitions[state.selectedStep]];

      fields.splice(oldPosition, 1);

      return {
        definitions: {
          ...state.definitions,
          [state.selectedStep]: fields,
        },
        layouts: {
          ...state.layouts,
          [state.selectedStep]: state.layouts[state.selectedStep].filter(
            (item) => item.i !== payload.id,
          ),
        },
        validation: omitKey(state.validation, payload.id),
        display: omitKey(state.display, payload.id),
        fieldUnderEdit:
          state.fieldUnderEdit === payload.id ? null : state.fieldUnderEdit,
      };
    }),
});

export { formDefinitionSlice };
