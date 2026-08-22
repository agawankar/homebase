import { createTheme } from "@mui/material/styles";

// Fixed status colors (validated for CVD/contrast) — never reused as series colors
export const moneyColors = {
  income: "#0ca30c",
  expense: "#d03b3b",
};

// 8-hue categorical order (validated adjacency in both light/dark) used for
// per-category chart series and chip accents
export const categoricalPalette = [
  "#2a78d6", // blue
  "#eb6834", // orange
  "#1baf7a", // aqua
  "#eda100", // yellow
  "#e87ba4", // magenta
  "#008300", // green
  "#4a3aa7", // violet
  "#e34948", // red
];

// Deterministic, stable color per category id — used for chips/accents
// outside of ranked charts (which assign color by rank instead)
export const colorForCategory = (id) =>
  categoricalPalette[Math.abs(Number(id)) % categoricalPalette.length];

export const chartTokens = {
  track: "#e1e0d9",
  muted: "#898781",
};

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#4a3aa7",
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
    background: {
      default: "#f4f2fb",
      paper: "#fcfcfb",
    },
    text: {
      primary: "#0b0b0b",
      secondary: "#52514e",
    },
    divider: "rgba(11,11,11,0.10)",
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily:
      '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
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

export default theme;
