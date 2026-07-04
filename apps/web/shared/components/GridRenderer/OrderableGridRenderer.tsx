import RGL, { WidthProvider } from "react-grid-layout";
import { GridRendererProps } from "./GridRenderer.types";
import "react-grid-layout/css/styles.css";
import { OrderableGridItem } from "./OrderableGridItem";
import { Box } from "@mui/material";

const ReactGridLayout = WidthProvider(RGL);

const GRID_COLS = 12;
const GRID_ROW_HEIGHT = 40;

const OrderableGridRenderer = <T extends { id: string }, P = object>({
  layoutDefinition,
  items,
  ItemComponent,
  itemComponentProps,
  onLayoutUpdate,
}: GridRendererProps<T, P>) => {
  return (
    <ReactGridLayout
      className="layout"
      cols={GRID_COLS}
      rowHeight={GRID_ROW_HEIGHT}
      draggableHandle=".drag-handle"
      onLayoutChange={(layout) => {
        onLayoutUpdate?.(layout);
      }}
    >
      {items.map((item, i) => (
        <Box
          key={item.id}
          data-grid={layoutDefinition[i]}
          sx={{ "&:hover .drag-handle": { opacity: 1 } }}
        >
          <OrderableGridItem
            key={item.id}
            ItemComponent={ItemComponent}
            itemComponentProps={itemComponentProps}
            item={item}
          />
        </Box>
      ))}
    </ReactGridLayout>
  );
};

export { OrderableGridRenderer };
