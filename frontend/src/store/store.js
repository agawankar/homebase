import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import colorModeReducer from "./colorModeSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    colorMode: colorModeReducer,
  },
});
