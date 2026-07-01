import { SxProps } from "@mui/material";
import { config } from "../../shared/constants";

const avatarConfig = config.ui.avatar.default;

const menuPaperSx: SxProps = {
  overflow: "visible",
  filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
  mt: 1.5,
  "& .MuiAvatar-root": {
    width: avatarConfig.width,
    height: avatarConfig.height,
    ml: -0.5,
    mr: 1,
  },
  "&::before": {
    content: '""',
    display: "block",
    position: "absolute",
    top: 0,
    right: 14,
    width: 10,
    height: 10,
    bgcolor: "background.paper",
    transform: "translateY(-50%) rotate(45deg)",
    zIndex: 0,
  },
};

export { menuPaperSx };
