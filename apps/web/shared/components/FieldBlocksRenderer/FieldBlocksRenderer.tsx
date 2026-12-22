import {
  FieldDefinition,
  FormDisplayRules,
  GridLayout,
} from "@repo/schemas-types";
import { FieldBlock } from "../FieldBlock";
import {
  FieldBlockItem,
  GridRenderer,
  OrderableGridRenderer,
} from "../GridRenderer";

type FieldBlockRendererProps = {
  fields: FieldDefinition[];
  displayRules?: FormDisplayRules;
  layoutDefinition?: GridLayout;
  onLayoutUpdate?: ((layout: GridLayout) => void) | undefined;
  orderable?: boolean;
};

const FieldBlocksRenderer = ({
  fields,
  displayRules,
  layoutDefinition,
  onLayoutUpdate,
  orderable,
}: FieldBlockRendererProps) => {
  if (layoutDefinition !== undefined && layoutDefinition.length > 0) {
    if (orderable) {
      return (
        <OrderableGridRenderer
          layoutDefinition={layoutDefinition}
          items={fields}
          ItemComponent={FieldBlockItem}
          itemComponentProps={{ displayRules }}
          onLayoutUpdate={onLayoutUpdate}
        />
      );
    }
    return (
      <GridRenderer
        layoutDefinition={layoutDefinition}
        items={fields}
        ItemComponent={FieldBlockItem}
        itemComponentProps={{ displayRules }}
        onLayoutUpdate={onLayoutUpdate}
      />
    );
  }

  return (
    <>
      {fields.map((definition) => (
        <FieldBlock
          key={definition.id}
          definition={definition}
          displayRules={displayRules?.[definition.id]}
        />
      ))}
    </>
  );
};

export { FieldBlocksRenderer };
