import { FieldBlock } from "../../shared/components/FieldBlock";
import { Stack } from "@mui/material";
// import hash from "object-hash";

import {
  FieldBlockItem,
  OrderableGridRenderer,
} from "../../shared/components/GridRenderer";
import { useBoundStore } from "../../store/formEditorStore";
import { useStoreFields } from "../../shared/hooks";

const LayoutForm = () => {
  const updateLayout = useBoundStore((state) => state.updateLayout);
  const { fields, displayRules, layoutDefinition } = useStoreFields();

  return (
    <Stack direction="column" spacing={2}>
      {layoutDefinition !== undefined ? (
        <OrderableGridRenderer
          layoutDefinition={layoutDefinition}
          items={fields}
          ItemComponent={FieldBlockItem}
          onLayoutUpdate={(layout) => updateLayout(layout)}
        />
      ) : (
        fields.map((definition) => (
          <FieldBlock
            key={definition.id}
            definition={definition}
            displayRules={displayRules?.[definition.name]}
          />
        ))
      )}
    </Stack>
  );
};

export { LayoutForm };
