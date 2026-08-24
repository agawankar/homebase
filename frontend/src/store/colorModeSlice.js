import { createSlice } from "@reduxjs/toolkit";

const getInitialMode = () => {
  const stored = localStorage.getItem("colorMode");
  if (stored === "light" || stored === "dark") {
    return stored;
  }
  // Reference design is dark-only — only opt into light when the system
  // explicitly prefers it, default to dark otherwise.
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
};

const colorModeSlice = createSlice({
  name: "colorMode",
  initialState: { mode: getInitialMode() },
  reducers: {
    toggleMode(state) {
      const next = state.mode === "light" ? "dark" : "light";
      localStorage.setItem("colorMode", next);

      state.mode = next;
    },
  },
});

export const { toggleMode } = colorModeSlice.actions;
export default colorModeSlice.reducer;
