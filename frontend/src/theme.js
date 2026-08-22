import { createTheme } from "@mui/material/styles";

// Workflow-stage identity colors (kanban columns)
export const stageColors = {
  TODO: "#2a78d6",
  IN_PROGRESS: "#eb6834",
  DONE: "#0ca30c",
};

export const stageLabels = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

// Priority severity colors, shared by chips and the priority chart
export const priorityColors = {
  LOW: "#0ca30c",
  MEDIUM: "#fab219",
  HIGH: "#d03b3b",
};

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
      main: priorityColors.LOW,
      light: "#3fbb3f",
      dark: "#087a08",
    },
    warning: {
      main: priorityColors.MEDIUM,
      light: "#fcc35a",
      dark: "#c98500",
    },
    error: {
      main: priorityColors.HIGH,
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
