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

export const categoricalPalette = (mode = "light") =>
  CATEGORICAL[mode] || CATEGORICAL.light;

// Deterministic, stable color per category id — used for chips/accents
// outside of ranked charts (which assign color by rank instead)
export const colorForCategory = (id, mode = "light") => {
  const palette = categoricalPalette(mode);
  return palette[Math.abs(Number(id)) % palette.length];
};

export const chartTokens = (mode = "light") =>
  CHART_TOKENS[mode] || CHART_TOKENS.light;

// Brand accent — a bright lime used sparingly for highlights, badges and
// CTAs on dark surfaces. Never used for chart/category data encoding.
export const accentColor = "#c6ff3d";

// Fixed status colors for the Todo app's kanban stages — same on both
// surfaces, never reused as series colors
export const stageColors = {
  TODO: "#2a78d6",
  IN_PROGRESS: "#eb6834",
  DONE: moneyColors.income,
};

export const stageLabels = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

// Priority severity colors, shared by chips and the priority chart
export const priorityColors = {
  LOW: moneyColors.income,
  MEDIUM: "#fab219",
  HIGH: moneyColors.expense,
};

const LIGHT_TOKENS = {
  background: { default: "#f7f7f5", paper: "#ffffff" },
  text: { primary: "#0b0b0b", secondary: "#52514e" },
  divider: "rgba(11,11,11,0.10)",
};

const DARK_TOKENS = {
  background: { default: "#0d0d0d", paper: "#1a1a19" },
  text: { primary: "#ffffff", secondary: "#c3c2b7" },
  divider: "rgba(255,255,255,0.10)",
};

export const getTheme = (mode = "light") => {
  const tokens = mode === "dark" ? DARK_TOKENS : LIGHT_TOKENS;

  return createTheme({
    palette: {
      mode,
      // Primary CTAs are near-black pills on light surfaces, near-white
      // pills on dark surfaces — matches the reference's alternating
      // black/white sections rather than a single fixed brand hue.
      primary:
        mode === "dark"
          ? {
              main: "#f2f2f0",
              light: "#ffffff",
              dark: "#c9c9c7",
              contrastText: "#101010",
            }
          : {
              main: "#15161a",
              light: "#3a3b40",
              dark: "#000000",
              contrastText: "#ffffff",
            },
      secondary: {
        main: accentColor,
        contrastText: "#101010",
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
            borderRadius: 999,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 600,
          },
        },
      },
    },
  });
};

export default getTheme;
