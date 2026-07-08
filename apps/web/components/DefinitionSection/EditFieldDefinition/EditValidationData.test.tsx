import { render } from "@testing-library/react";
import { EditValidationData } from "./EditValidationData";

describe("EditValidationData", () => {
  it("should render properly", () => {
    render(
      <EditValidationData
        definition={{
          definitionType: "TextField",
          id: "id",
          name: "name",
          type: "text",
        }}
      />,
    );
  });
});
