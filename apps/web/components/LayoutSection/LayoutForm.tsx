import { Stack } from "@mui/material";
import { useBoundStore } from "../../store/formEditorStore";
import {
  FieldDefinitions,
  FormDisplayRules,
  GridLayout,
} from "@repo/schemas-types";
import { FieldBlocksRenderer } from "../../shared/components/FieldBlocksRenderer";

type LayoutFormProps = {
  fields: FieldDefinitions;
  layoutDefinition?: GridLayout;
  displayRules?: FormDisplayRules;
};

const LayoutForm = ({
  fields = [],
  displayRules,
  layoutDefinition,
}: LayoutFormProps) => {
  const updateLayout = useBoundStore((state) => state.updateLayout);
  return (
    <Stack direction="column" spacing={2}>
      <FieldBlocksRenderer
        fields={fields}
        displayRules={displayRules}
        layoutDefinition={layoutDefinition}
        onLayoutUpdate={updateLayout}
        orderable
      />
    </Stack>
  );
};

export { LayoutForm };
