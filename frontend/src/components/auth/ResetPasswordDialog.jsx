import { useState } from "react";

import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";

import { useAuth } from "../../context/AuthContext";

const emptyForm = { email: "", newPassword: "", confirmPassword: "" };

const ResetPasswordDialog = ({ open, onClose }) => {
  const { resetPassword } = useAuth();

  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleClose = () => {
    setForm(emptyForm);
    setError("");
    setSuccess(false);
    onClose();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.newPassword !== form.confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    try {
      setLoading(true);
      await resetPassword(form.email, form.newPassword);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={loading ? undefined : handleClose} fullWidth maxWidth="xs">
      <DialogTitle>Reset password</DialogTitle>

      <DialogContent>
        {success ? (
          <Alert severity="success" sx={{ mt: 1 }}>
            Password reset. You can now log in with your new password.
          </Alert>
        ) : (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              This app doesn't send reset emails — enter your account email and a new password
              directly.
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              margin="dense"
              required
            />

            <TextField
              fullWidth
              label="New password"
              name="newPassword"
              type="password"
              value={form.newPassword}
              onChange={handleChange}
              margin="dense"
              required
              helperText="At least 6 characters"
            />

            <TextField
              fullWidth
              label="Confirm new password"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              margin="dense"
              required
            />
          </>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>
          {success ? "Close" : "Cancel"}
        </Button>

        {!success && (
          <Button onClick={handleSubmit} variant="contained" disabled={loading}>
            {loading ? "Resetting..." : "Reset password"}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ResetPasswordDialog;
