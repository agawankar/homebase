import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  Divider,
  IconButton,
  InputAdornment,
  Link as MuiLink,
  TextField,
  Typography,
} from "@mui/material";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";

import { useAuth } from "../hooks/useAuth";
import AuthLayout from "../components/auth/AuthLayout";
import ResetPasswordDialog from "../components/auth/ResetPasswordDialog";

const Login = () => {
  const navigate = useNavigate();
  const { login, loginAsGuest } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = async () => {
    setError("");
    setGuestLoading(true);

    try {
      await loginAsGuest();
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to sign in as guest");
    } finally {
      setGuestLoading(false);
    }
  };

  const busy = loading || guestLoading;

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Log in"
      subtitle="Pick up right where you left off."
      footer={
        <Typography color="text.secondary">
          Don't have an account?{" "}
          <MuiLink component={RouterLink} to="/register" color="secondary" underline="hover" sx={{ fontWeight: 700 }}>
            Create one
          </MuiLink>
        </Typography>
      }
    >
      {error && (
        <Alert severity="error" sx={{ mb: 2.5 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          autoFocus
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          required
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          required
          sx={{ mb: 1 }}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => setShowPassword((current) => !current)}
                    edge="end"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <VisibilityOffRoundedIcon fontSize="small" /> : <VisibilityRoundedIcon fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Box sx={{ textAlign: "right", mb: 3 }}>
          <MuiLink
            component="button"
            type="button"
            variant="body2"
            onClick={() => setResetOpen(true)}
            underline="hover"
            color="text.secondary"
          >
            Forgot password?
          </MuiLink>
        </Box>

        <Button fullWidth type="submit" variant="contained" color="secondary" size="large" disabled={busy}>
          {loading ? "Logging in..." : "Log in"}
        </Button>
      </Box>

      <Divider sx={{ my: 3 }}>
        <Typography variant="caption" color="text.disabled">
          or
        </Typography>
      </Divider>

      <Button fullWidth variant="outlined" color="inherit" size="large" onClick={handleGuest} disabled={busy}>
        {guestLoading ? "Signing in..." : "Continue as guest"}
      </Button>

      <ResetPasswordDialog open={resetOpen} onClose={() => setResetOpen(false)} />
    </AuthLayout>
  );
};

export default Login;
