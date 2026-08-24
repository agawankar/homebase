import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";

import { Alert, Box, Button, Link as MuiLink, TextField, Typography } from "@mui/material";

import { useAuth } from "../hooks/useAuth";
import AuthLayout from "../components/auth/AuthLayout";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await register(form.name, form.email, form.password);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Get started"
      title="Create your account"
      subtitle="Free, no subscription — track spending in minutes."
      footer={
        <Typography color="text.secondary">
          Already have an account?{" "}
          <MuiLink component={RouterLink} to="/login" color="secondary" underline="hover" sx={{ fontWeight: 700 }}>
            Log in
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
          label="Name"
          name="name"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          required
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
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
          type="password"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          required
          helperText="At least 6 characters"
          sx={{ mb: 3 }}
        />

        <Button fullWidth type="submit" variant="contained" color="secondary" size="large" disabled={loading}>
          {loading ? "Creating account..." : "Create account"}
        </Button>
      </Box>
    </AuthLayout>
  );
};

export default Register;
