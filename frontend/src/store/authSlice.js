import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import api from "../services/api";

const storedUser = localStorage.getItem("user");

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  loading: false,
};

export const login = createAsyncThunk("auth/login", async ({ email, password }) => {
  const response = await api.post("/auth/login", { email, password });
  const { token, user } = response.data.data;

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  return user;
});

export const loginAsGuest = createAsyncThunk("auth/loginAsGuest", async () => {
  const response = await api.post("/auth/guest");
  const { token, user } = response.data.data;

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  return user;
});

export const register = createAsyncThunk("auth/register", async ({ name, email, password }) => {
  const response = await api.post("/auth/register", { name, email, password });

  return response.data;
});

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ email, newPassword }) => {
    const response = await api.post("/auth/reset-password", { email, newPassword });

    return response.data;
  },
);

export const changePassword = createAsyncThunk(
  "auth/changePassword",
  async ({ currentPassword, newPassword }) => {
    const response = await api.post("/auth/change-password", {
      currentPassword,
      newPassword,
    });

    return response.data;
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(loginAsGuest.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
