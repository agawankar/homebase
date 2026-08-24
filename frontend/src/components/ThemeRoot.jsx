import { useMemo } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";

import { useColorMode } from "../hooks/useColorMode";
import { getTheme } from "../theme";

const ThemeRoot = ({ children }) => {
  const { mode } = useColorMode();
  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default ThemeRoot;
