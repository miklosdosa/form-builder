import { Theme } from "@mui/material";

const paperSx = (selected: boolean) => (theme: Theme) => ({
  p: 1,
  alignContent: "center",
  "&:hover": {
    cursor: "pointer",
    backgroundColor: selected ? undefined : "Highlight",
  },
  color: selected ? theme.palette.secondary.contrastText : undefined,
  backgroundColor: selected ? theme.palette.primary.main : undefined,
});

export { paperSx };
