import { Avatar } from "@mui/material";
import { IconButton } from "@repo/ui/src/components";
import { config } from "../../../shared/constants";

const avatarConfig = config.ui.avatar.default;

interface MenuTriggerProps {
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

const MenuTrigger = ({ onClick }: MenuTriggerProps) => {
  return (
    <IconButton tooltipTitle="Account" onClick={onClick}>
      <Avatar
        sx={{
          width: avatarConfig.width,
          height: avatarConfig.height,
        }}
      >
        M
      </Avatar>
    </IconButton>
  );
};

export { MenuTrigger };
