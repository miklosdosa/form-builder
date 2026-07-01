import { SignOutItem } from "./SignOutItem";

interface MenuItemsProps {
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

const MenuItems = ({ onClick }: MenuItemsProps) => {
  return (
    <>
      <SignOutItem onClick={onClick} />
    </>
  );
};

export { MenuItems };
