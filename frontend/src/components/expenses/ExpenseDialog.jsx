import { useEffect, useState } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
  useMediaQuery,
} from "@mui/material";

const today = () => new Date().toISOString().slice(0, 10);

const emptyForm = (categories) => ({
  amount: "",
  date: today(),
  categoryId: categories[0]?.id || "",
  note: "",
});

const ExpenseDialog = ({ open, expense, categories, onClose, onSubmit }) => {
  const fullScreen = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  const [form, setForm] = useState(emptyForm(categories));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(
        expense
          ? {
              amount: expense.amount,
              date: expense.date.substring(0, 10),
              categoryId: expense.categoryId,
              note: expense.note || "",
            }
          : emptyForm(categories),
      );
    }
  }, [open, expense, categories]);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.amount || !form.date || !form.categoryId) {
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        amount: Number(form.amount),
        date: form.date,
        categoryId: Number(form.categoryId),
        note: form.note || null,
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
      <DialogTitle>{expense ? "Edit expense" : "Add expense"}</DialogTitle>

      <DialogContent>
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
          select
          label="Category"
          name="categoryId"
          value={form.categoryId}
          onChange={handleChange}
          margin="normal"
          required
        >
          {categories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {category.name}
            </MenuItem>
          ))}
        </TextField>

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

        <TextField
          fullWidth
          label="Note (optional)"
          name="note"
          value={form.note}
          onChange={handleChange}
          margin="normal"
          multiline
          rows={2}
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

export default ExpenseDialog;
