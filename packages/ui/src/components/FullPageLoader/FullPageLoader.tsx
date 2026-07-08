import { Box, CircularProgress } from "@mui/material";

const FullPageLoader = () => (
  <Box
    sx={{
      position: "absolute",
      display: "flex",
      width: "100%",
      height: "100%",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <CircularProgress />
  </Box>
);

export { FullPageLoader };
