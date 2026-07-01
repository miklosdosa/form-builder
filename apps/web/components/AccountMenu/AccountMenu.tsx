import { Menu } from "@mui/material";
import { menuPaperSx } from "./constants";
import { MenuItems, MenuTrigger } from "./components";
import { useMenu } from "@repo/ui";

const AccountMenu = () => {
  const { open, anchorEl, handleClick, handleClose } = useMenu();

  return (
    <>
      <MenuTrigger onClick={handleClick} />
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        slotProps={{
          paper: {
            elevation: 0,
            sx: menuPaperSx,
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <MenuItems onClick={handleClick} />
      </Menu>
    </>
  );
};

export { AccountMenu };
