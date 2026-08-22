import { useEffect, useState } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  useMediaQuery,
} from "@mui/material";

const today = () => new Date().toISOString().slice(0, 10);

const emptyForm = () => ({ source: "", amount: "", date: today() });

const IncomeDialog = ({ open, income, onClose, onSubmit }) => {
  const fullScreen = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const [form, setForm] = useState(emptyForm());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(
        income
          ? { source: income.source, amount: income.amount, date: income.date.substring(0, 10) }
          : emptyForm(),
      );
    }
  }, [open, income]);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.source.trim() || !form.amount || !form.date) {
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        source: form.source.trim(),
        amount: Number(form.amount),
        date: form.date,
      });

      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      fullScreen={fullScreen}
    >
      <DialogTitle>{income ? "Edit income" : "Add income"}</DialogTitle>

      <DialogContent>
        <TextField
          fullWidth
          label="Source"
          name="source"
          placeholder="e.g. Salary, Freelance, Bonus"
          value={form.source}
          onChange={handleChange}
          margin="normal"
          required
        />

        <TextField
          fullWidth
          label="Amount"
          name="amount"
          type="number"
          value={form.amount}
          onChange={handleChange}
          margin="normal"
          required
          slotProps={{ htmlInput: { min: 0.01, step: 0.01 } }}
        />

        <TextField
          fullWidth
          label="Date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          margin="normal"
          required
          slotProps={{ inputLabel: { shrink: true } }}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>

        <Button onClick={handleSubmit} variant="contained" disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default IncomeDialog;
