import { FieldBlock } from "..";
import { FieldDefinitions } from "@repo/schemas-types";
import { memo, useCallback } from "react";
import { Stack } from "@mui/material";
import { IconButton } from "@repo/ui";

type RowProps = {
  index: number;
  name: string;
  removeLabel?: string;
  onRemove: (index: number) => void;
  definition: FieldDefinitions;
  arrayDirection?: string;
};

const Row = memo(
  ({
    index,
    name,
    removeLabel = "Remove",
    definition,
    onRemove,
    arrayDirection,
  }: RowProps) => {
    const handleRemoveClick = useCallback(() => {
      onRemove(index);
    }, [index, onRemove]);

    return (
      <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
        <Stack
          spacing={2}
          direction={arrayDirection as any}
          sx={{ flexGrow: 1 }}
        >
          {definition.map((definition) => (
            <FieldBlock
              key={definition.id}
              name={`${name}.${index}.${definition.name}`}
              definition={definition}
            />
          ))}
        </Stack>
        <IconButton
          iconName="DeleteForever"
          onClick={handleRemoveClick}
          tooltipTitle={removeLabel}
        />
      </Stack>
    );
  },
);

export { Row };
