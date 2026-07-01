import { MenuItem } from "@mui/material";
import { SignOut } from "../../SignOut";

interface MenuItemProps {
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

const SignOutItem = ({ onClick }: MenuItemProps) => {
  return (
    <SignOut Component={MenuItem} onClick={onClick}>
      Logout
    </SignOut>
  );
};

export { SignOutItem };
