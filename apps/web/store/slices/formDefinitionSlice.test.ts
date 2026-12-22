import { useBoundStore } from "../formEditorStore";

const store = () => useBoundStore.getState();
const stepFields = () => store().definitions[store().selectedStep];

const addTextField = (id: string) =>
  store().addField({ definitionType: "TextField", type: "text", id, name: id });

describe("formDefinitionSlice", () => {
  beforeEach(() => {
    useBoundStore.setState(useBoundStore.getInitialState(), true);
  });

  it("should add field with a layout item", () => {
    addTextField("a");

    expect(stepFields()).toStrictEqual([
      { definitionType: "TextField", type: "text", id: "a", name: "a" },
    ]);
    expect(store().layouts.initial_step.map((item) => item.i)).toEqual(["a"]);
  });

  it("should delete the field with its layout and rules", () => {
    addTextField("a");
    addTextField("b");
    store().updateValidation({ a: [{ type: "required" }] });
    store().updateDisplay({
      a: [{ type: "disabled", conditions: true, value: true }],
    });

    store().deleteField({ id: "a" });

    expect(stepFields().map((field) => field.id)).toEqual(["b"]);
    expect(store().layouts.initial_step.map((item) => item.i)).toEqual(["b"]);
    expect(store().validation).toEqual({});
    expect(store().display).toEqual({});
  });

  it("should update the field but keep its id", () => {
    addTextField("a");

    store().updateField({ currentId: "a", id: "other", name: "updated" });

    expect(stepFields()).toStrictEqual([
      { definitionType: "TextField", type: "text", id: "a", name: "updated" },
    ]);
  });

  it("should reject a name used by another field of the step", () => {
    addTextField("a");
    addTextField("b");

    const { errors } = store().updateField({ currentId: "a", name: "b" });

    expect(errors.map((error) => error.code)).toEqual(["NAME_NOT_UNIQUE"]);
    expect(stepFields()[0].name).toBe("a");
  });

  it("should close the editor when the step changes", () => {
    addTextField("a");
    store().setFieldUnderEdit("a");
    store().addStep({ name: "second" });

    store().setSelectedStep(store().steps[1].id);

    expect(store().fieldUnderEdit).toBeNull();
  });
});
