import { Menu, Stack } from "@mui/material";
import { AddDefinitionItem } from "./AddDefinitionItem";
import { addConfig } from "./config";
import { IconButton, useMenu } from "@repo/ui";

const AddDefinition = () => {
  const { open, anchorEl, handleClick, handleClose } = useMenu();

  return (
    <Stack direction="row" spacing={1}>
      <Menu open={open} onClose={handleClose} anchorEl={anchorEl}>
        {addConfig.map((config) => (
          <AddDefinitionItem
            key={config.id}
            label={config.label}
            payload={config.payload}
            onClick={handleClose}
          />
        ))}
      </Menu>
      <IconButton onClick={handleClick} iconName="DashboardCustomize" />
    </Stack>
  );
};

export { AddDefinition };
