import { render } from "@testing-library/react";
import { CheckboxGroupBlock } from "./CheckboxGroupBlock";
import { FieldBlockFormProvider } from "../FieldBlockFormProvider";
import { FieldDefinition } from "@repo/schemas-types";

describe("CheckboxGroupBlock", () => {
  it("should render properly", () => {
    const definition: FieldDefinition = {
      definitionType: "SelectField",
      multiple: true,
      id: "checkboxgroup",
      name: "checkboxgroup",
      type: "checkbox",
      label: "label",
      options: [
        {
          name: "set 1",
          values: [
            {
              id: "1",
              label: "1",
              value: "1",
            },
            {
              id: "2",
              label: "2",
              value: "2",
            },
          ],
        },
      ],
    };
    const options = [
      {
        id: "1",
        label: "1",
        value: "1",
      },
      {
        id: "2",
        label: "2",
        value: "2",
      },
    ];
    render(
      <FieldBlockFormProvider>
        <CheckboxGroupBlock definition={definition} options={options} />
      </FieldBlockFormProvider>,
    );
  });
});
