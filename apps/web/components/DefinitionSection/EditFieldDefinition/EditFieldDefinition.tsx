import { EditBasicData } from "./EditBasicData";
import { EditDisplayRulesData } from "./EditDisplayRulesData";
import { publish } from "../../../events";
import { TabDisplay } from "@repo/ui";
import { FieldDefinition } from "@repo/schemas-types";
import { EditValidationData } from "./EditValidationData";

type EditFieldDefinitionProps = { definition: FieldDefinition };

const EditFieldDefinition = ({ definition }: EditFieldDefinitionProps) => {
  const shouldTabChange = (): Promise<boolean> =>
    new Promise((resolve, reject) => {
      publish("onLeaveForm", {
        proceed: () => resolve(true),
        cancel: () => reject(false),
      });
    });
  return (
    <TabDisplay
      tabs={[
        {
          id: "basic",
          label: "Basic",
          panel: <EditBasicData definition={definition} />,
        },
        {
          id: "validation",
          label: "Validation rules",
          panel: <EditValidationData definition={definition} />,
        },
        {
          id: "display",
          label: "Display rules",
          panel: <EditDisplayRulesData definition={definition} />,
        },
      ]}
      shouldTabChange={shouldTabChange}
    />
  );
};

export { EditFieldDefinition };
