import { useDispatch, useSelector } from "react-redux";

import {
  changePassword as changePasswordThunk,
  login as loginThunk,
  loginAsGuest as loginAsGuestThunk,
  logout as logoutAction,
  register as registerThunk,
  resetPassword as resetPasswordThunk,
} from "../store/authSlice";

export const useAuth = () => {
  const user = useSelector((state) => state.auth.user);
  const loading = useSelector((state) => state.auth.loading);
  const dispatch = useDispatch();

  const login = (email, password) => dispatch(loginThunk({ email, password })).unwrap();

  const register = (name, email, password) =>
    dispatch(registerThunk({ name, email, password })).unwrap();

  const loginAsGuest = () => dispatch(loginAsGuestThunk()).unwrap();

  const resetPassword = (email, newPassword) =>
    dispatch(resetPasswordThunk({ email, newPassword })).unwrap();

  const changePassword = (currentPassword, newPassword) =>
    dispatch(changePasswordThunk({ currentPassword, newPassword })).unwrap();

  const logout = () => dispatch(logoutAction());

  return { user, loading, login, register, loginAsGuest, resetPassword, changePassword, logout };
};
