import { FieldDefinitions } from "@repo/schemas-types";
import { getDefaultValues, getSchema } from "./helpers";

const fields: FieldDefinitions = [
  { id: "1", name: "a", definitionType: "TextField", type: "text" },
  { id: "2", name: "b", definitionType: "TextField", type: "text" },
];

const errorPaths = (
  schema: ReturnType<typeof getSchema>,
  data: Record<string, unknown>,
) => schema.safeParse(data).error?.issues.map((issue) => issue.path.join("."));

describe("getSchema", () => {
  it("should keep the values of fields without rules", () => {
    const data = { a: "A", b: "B" };

    expect(getSchema(fields).parse(data)).toEqual(data);
    expect(
      getSchema(fields, { 1: [{ type: "required" }] }).parse(data),
    ).toEqual(data);
  });

  it("should ignore rules of fields that are not in the step", () => {
    const schema = getSchema(fields, { deleted: [{ type: "required" }] });

    expect(errorPaths(schema, { a: "", b: "" })).toBeUndefined();
  });

  it("should not apply the rules of a field to the next one", () => {
    const schema = getSchema(fields, { 1: [{ type: "required" }], 2: [] });

    expect(errorPaths(schema, { a: "A", b: "" })).toBeUndefined();
    expect(errorPaths(schema, { a: "", b: "" })).toEqual(["a"]);
  });

  it("should validate required array values", () => {
    const schema = getSchema(fields, { 1: [{ type: "required" }] });

    expect(errorPaths(schema, { a: ["x"] })).toBeUndefined();
    expect(errorPaths(schema, { a: [] })).toEqual(["a"]);
  });

  it("should not require disabled fields", () => {
    const schema = getSchema(
      fields,
      { 1: [{ type: "required" }] },
      { 1: [{ type: "disabled", conditions: true, value: true }] },
    );

    expect(errorPaths(schema, { b: "" })).toBeUndefined();
  });
});

describe("getDefaultValues", () => {
  it("should keep the initial value of field arrays", () => {
    const definition: FieldDefinitions = [
      {
        id: "options",
        name: "options",
        definitionType: "FieldArray",
        type: "array",
        fields: [],
      },
    ];
    const options = [{ name: "set", values: [] }];

    expect(getDefaultValues(definition, { options })).toEqual({ options });
    expect(getDefaultValues(definition)).toEqual({ options: [] });
  });
});
