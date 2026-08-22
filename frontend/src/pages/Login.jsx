import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  Box,
  Button,
  Container,
  Divider,
  Link as MuiLink,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import { useAuth } from "../context/AuthContext";
import ResetPasswordDialog from "../components/auth/ResetPasswordDialog";

const Login = () => {
  const navigate = useNavigate();
  const { login, loginAsGuest } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(form.email, form.password);

      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = async () => {
    setError("");
    setGuestLoading(true);

    try {
      await loginAsGuest();

      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to sign in as guest");
    } finally {
      setGuestLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          px: { xs: 1, sm: 0 },
        }}
      >
        <Paper
          elevation={3}
          sx={{
            width: "100%",
            p: { xs: 3, sm: 4 },
            borderRadius: 4,
          }}
        >
          <Typography variant="h4" sx={{ mb: 3, fontWeight: 800 }}>
            Login
          </Typography>

          {error && (
            <Typography color="error" sx={{ mb: 2 }}>
              {error}
            </Typography>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              sx={{ mb: 1 }}
            />

            <Box sx={{ textAlign: "right", mb: 2 }}>
              <MuiLink
                component="button"
                type="button"
                variant="body2"
                onClick={() => setResetOpen(true)}
                underline="hover"
              >
                Forgot password?
              </MuiLink>
            </Box>

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={loading || guestLoading}
              size="large"
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </Box>

          <Divider sx={{ my: 3 }}>
            <Typography variant="caption" color="text.disabled">
              or
            </Typography>
          </Divider>

          <Button
            fullWidth
            variant="outlined"
            color="inherit"
            size="large"
            onClick={handleGuest}
            disabled={loading || guestLoading}
          >
            {guestLoading ? "Signing in..." : "Continue as guest"}
          </Button>

          <Typography sx={{ mt: 3, textAlign: "center" }}>
            Don't have an account? <Link to="/register">Register</Link>
          </Typography>
        </Paper>
      </Box>

      <ResetPasswordDialog open={resetOpen} onClose={() => setResetOpen(false)} />
    </Container>
  );
};

export default Login;
