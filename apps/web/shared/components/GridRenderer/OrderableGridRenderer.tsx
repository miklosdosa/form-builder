import GridLayout, { WidthProvider } from "react-grid-layout/legacy";
import { GridRendererProps } from "./GridRenderer.types";
import "react-grid-layout/css/styles.css";
import { OrderableGridItem } from "./OrderableGridItem";
import { Box } from "@mui/material";

const ReactGridLayout = WidthProvider(GridLayout);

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
        const gridLayout = [...layout];
        onLayoutUpdate?.(gridLayout);
      }}
    >
      {items.map((item) => (
        <Box
          key={item.id}
          data-grid={layoutDefinition.find((el) => el.i === item.id)}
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
