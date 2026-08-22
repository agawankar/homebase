import { createTheme } from "@mui/material/styles";

// Fixed status colors (validated for CVD/contrast, same on both surfaces) —
// never reused as series colors
export const moneyColors = {
  income: "#0ca30c",
  expense: "#d03b3b",
};

// 8-hue categorical order (validated adjacency), stepped separately for the
// light and dark chart surface
const CATEGORICAL = {
  light: [
    "#2a78d6", // blue
    "#eb6834", // orange
    "#1baf7a", // aqua
    "#eda100", // yellow
    "#e87ba4", // magenta
    "#008300", // green
    "#4a3aa7", // violet
    "#e34948", // red
  ],
  dark: [
    "#3987e5",
    "#d95926",
    "#199e70",
    "#c98500",
    "#d55181",
    "#008300",
    "#9085e9",
    "#e66767",
  ],
};

const CHART_TOKENS = {
  light: { track: "#e1e0d9", muted: "#898781" },
  dark: { track: "#2c2c2a", muted: "#898781" },
};

export const categoricalPalette = (mode = "light") => CATEGORICAL[mode] || CATEGORICAL.light;

// Deterministic, stable color per category id — used for chips/accents
// outside of ranked charts (which assign color by rank instead)
export const colorForCategory = (id, mode = "light") => {
  const palette = categoricalPalette(mode);
  return palette[Math.abs(Number(id)) % palette.length];
};

export const chartTokens = (mode = "light") => CHART_TOKENS[mode] || CHART_TOKENS.light;

const LIGHT_TOKENS = {
  background: { default: "#f4f2fb", paper: "#fcfcfb" },
  text: { primary: "#0b0b0b", secondary: "#52514e" },
  divider: "rgba(11,11,11,0.10)",
};

const DARK_TOKENS = {
  background: { default: "#121115", paper: "#1a1a19" },
  text: { primary: "#ffffff", secondary: "#c3c2b7" },
  divider: "rgba(255,255,255,0.10)",
};

export const getTheme = (mode = "light") => {
  const tokens = mode === "dark" ? DARK_TOKENS : LIGHT_TOKENS;

  return createTheme({
    palette: {
      mode,
      primary: {
        main: mode === "dark" ? "#8a7bd1" : "#4a3aa7",
        light: "#6f5cc9",
        dark: "#362b7a",
        contrastText: "#ffffff",
      },
      secondary: {
        main: "#1baf7a",
      },
      success: {
        main: moneyColors.income,
        light: "#3fbb3f",
        dark: "#087a08",
      },
      warning: {
        main: "#fab219",
        light: "#fcc35a",
        dark: "#c98500",
      },
      error: {
        main: moneyColors.expense,
        light: "#dd6a6a",
        dark: "#a82424",
      },
      background: tokens.background,
      text: tokens.text,
      divider: tokens.divider,
    },
    shape: {
      borderRadius: 14,
    },
    typography: {
      fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
      h4: { fontWeight: 700 },
      h6: { fontWeight: 700 },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 600,
          },
        },
      },
    },
  });
};

export default getTheme;
