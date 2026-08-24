import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";

import api from "../services/api";
import { useAuth } from "../hooks/useAuth";
import { formatMoney } from "../utils/money";

const emptyExpenseForm = () => ({
  description: "",
  amount: "",
  date: new Date().toISOString().slice(0, 10),
});

const FamilyPage = () => {
  const { user } = useAuth();

  const [family, setFamily] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [busy, setBusy] = useState(false);

  const [createName, setCreateName] = useState("");
  const [joinCode, setJoinCode] = useState("");

  const [addOpen, setAddOpen] = useState(false);
  const [addForm, setAddForm] = useState(emptyExpenseForm());

  const load = async () => {
    try {
      setLoading(true);
      const response = await api.get("/family");
      setFamily(response.data.data.family);
      setRole(response.data.data.role || null);
    } catch (error) {
      setToast(error.response?.data?.message || "Failed to load family");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (event) => {
    event.preventDefault();

    if (!createName.trim()) {
      return;
    }

    try {
      setBusy(true);
      const response = await api.post("/family", { name: createName.trim() });
      setFamily(response.data.data.family);
      setRole(response.data.data.role);
      setCreateName("");
    } catch (error) {
      setToast(error.response?.data?.message || "Failed to create family");
    } finally {
      setBusy(false);
    }
  };

  const handleJoin = async (event) => {
    event.preventDefault();

    if (!joinCode.trim()) {
      return;
    }

    try {
      setBusy(true);
      const response = await api.post("/family/join", { inviteCode: joinCode.trim() });
      setFamily(response.data.data.family);
      setRole(response.data.data.role);
      setJoinCode("");
    } catch (error) {
      setToast(error.response?.data?.message || "Failed to join family");
    } finally {
      setBusy(false);
    }
  };

  const handleLeave = async () => {
    try {
      setBusy(true);
      await api.post("/family/leave");
      setFamily(null);
      setRole(null);
    } catch (error) {
      setToast(error.response?.data?.message || "Failed to leave family");
    } finally {
      setBusy(false);
    }
  };

  const handleCopyCode = async () => {
    if (!family) {
      return;
    }

    try {
      await navigator.clipboard.writeText(family.inviteCode);
      setToast("Invite code copied");
    } catch {
      setToast("Could not copy code");
    }
  };

  const handleAddExpense = async (event) => {
    event.preventDefault();

    if (!addForm.description.trim() || !addForm.amount) {
      return;
    }

    try {
      setBusy(true);
      const response = await api.post("/family/shared-expenses", {
        description: addForm.description.trim(),
        amount: Number(addForm.amount),
        date: addForm.date,
      });
      setFamily((current) => ({ ...current, sharedExpenses: [response.data.data, ...current.sharedExpenses] }));
      setAddOpen(false);
      setAddForm(emptyExpenseForm());
    } catch (error) {
      setToast(error.response?.data?.message || "Failed to add shared expense");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      await api.delete(`/family/shared-expenses/${id}`);
      setFamily((current) => ({
        ...current,
        sharedExpenses: current.sharedExpenses.filter((expense) => expense.id !== id),
      }));
    } catch (error) {
      setToast(error.response?.data?.message || "Failed to delete shared expense");
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: { xs: 2, md: 4 } }}>
        <Typography color="text.secondary">Loading...</Typography>
      </Box>
    );
  }

  if (!family) {
    return (
      <Box sx={{ p: { xs: 2, md: 4 }, pb: { xs: 12, md: 4 }, maxWidth: 480 }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
          Family
        </Typography>

        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: 1, borderColor: "divider", mb: 2.5 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
            Create a family
          </Typography>

          <Box component="form" onSubmit={handleCreate} sx={{ display: "flex", gap: 1 }}>
            <TextField
              size="small"
              fullWidth
              placeholder="Family name"
              value={createName}
              onChange={(event) => setCreateName(event.target.value)}
              disabled={busy}
            />

            <Button type="submit" variant="contained" color="secondary" disabled={busy}>
              Create
            </Button>
          </Box>
        </Paper>

        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: 1, borderColor: "divider" }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
            Join with an invite code
          </Typography>

          <Box component="form" onSubmit={handleJoin} sx={{ display: "flex", gap: 1 }}>
            <TextField
              size="small"
              fullWidth
              placeholder="e.g. KQR6F4"
              value={joinCode}
              onChange={(event) => setJoinCode(event.target.value.toUpperCase())}
              disabled={busy}
              slotProps={{ htmlInput: { style: { textTransform: "uppercase" } } }}
            />

            <Button type="submit" variant="outlined" disabled={busy}>
              Join
            </Button>
          </Box>
        </Paper>

        <Snackbar open={Boolean(toast)} autoHideDuration={4000} onClose={() => setToast(null)}>
          <Alert severity="info" onClose={() => setToast(null)} sx={{ width: "100%" }}>
            {toast}
          </Alert>
        </Snackbar>
      </Box>
    );
  }

  const now = new Date();
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const monthTotal = family.sharedExpenses
    .filter((expense) => expense.date.slice(0, 7) === monthKey)
    .reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, pb: { xs: 12, md: 4 }, maxWidth: 640 }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          Family
        </Typography>

        <IconButton onClick={handleLeave} disabled={busy} aria-label="Leave family" sx={{ border: 1, borderColor: "divider" }}>
          <LogoutRoundedIcon fontSize="small" />
        </IconButton>
      </Box>

      <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: 1, borderColor: "divider", mb: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 3,
              bgcolor: "secondary.main",
              color: "secondary.contrastText",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <GroupsRoundedIcon />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }} noWrap>
              {family.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Members · {family.members.length}
            </Typography>
          </Box>

          <Chip
            icon={<StarRoundedIcon sx={{ fontSize: 16 }} />}
            label={role === "OWNER" ? "Owner" : "Member"}
            size="small"
            variant="outlined"
            color="secondary"
            sx={{ fontWeight: 700 }}
          />
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Typography variant="caption" color="text.secondary">
            This Month
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 700 }}>
            {formatMoney(monthTotal)}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            bgcolor: "action.hover",
            borderRadius: 2.5,
            p: 1.5,
            gap: 1,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
              Invite Code
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 800, letterSpacing: 2, color: "secondary.main", fontFamily: "monospace" }}
            >
              {family.inviteCode}
            </Typography>
          </Box>

          <Button
            size="small"
            variant="contained"
            color="secondary"
            startIcon={<ContentCopyRoundedIcon sx={{ fontSize: 16 }} />}
            onClick={handleCopyCode}
            sx={{ flexShrink: 0 }}
          >
            Copy
          </Button>
        </Box>
      </Paper>

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5, gap: 1 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Shared Expenses
        </Typography>

        <Button size="small" variant="contained" color="secondary" startIcon={<AddIcon />} onClick={() => setAddOpen(true)}>
          Add Shared Expense
        </Button>
      </Box>

      {family.sharedExpenses.length === 0 ? (
        <Typography variant="body2" color="text.disabled" sx={{ py: 3, textAlign: "center" }}>
          No shared expenses yet.
        </Typography>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {family.sharedExpenses.map((expense) => (
            <Paper
              key={expense.id}
              elevation={0}
              sx={{ p: 2, borderRadius: 3, border: 1, borderColor: "divider", display: "flex", alignItems: "center", gap: 1.5 }}
            >
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: 700 }} noWrap>
                  {expense.description}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  by {expense.createdByName} ·{" "}
                  {new Date(expense.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", timeZone: "UTC" })}
                </Typography>
              </Box>

              <Typography variant="body2" sx={{ fontWeight: 800, flexShrink: 0 }}>
                {formatMoney(expense.amount)}
              </Typography>

              {(expense.createdById === user?.id || role === "OWNER") && (
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => handleDeleteExpense(expense.id)}
                  aria-label="Delete shared expense"
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              )}
            </Paper>
          ))}
        </Box>
      )}

      <Dialog open={addOpen} onClose={() => setAddOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add shared expense</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            label="Description"
            margin="normal"
            value={addForm.description}
            onChange={(event) => setAddForm((form) => ({ ...form, description: event.target.value }))}
            required
          />

          <TextField
            fullWidth
            type="number"
            label="Amount"
            margin="normal"
            value={addForm.amount}
            onChange={(event) => setAddForm((form) => ({ ...form, amount: event.target.value }))}
            required
            slotProps={{ htmlInput: { min: 0.01, step: 0.01 } }}
          />

          <TextField
            fullWidth
            type="date"
            label="Date"
            margin="normal"
            value={addForm.date}
            onChange={(event) => setAddForm((form) => ({ ...form, date: event.target.value }))}
            required
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setAddOpen(false)} disabled={busy}>
            Cancel
          </Button>
          <Button onClick={handleAddExpense} variant="contained" color="secondary" disabled={busy}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={Boolean(toast)} autoHideDuration={4000} onClose={() => setToast(null)}>
        <Alert severity="info" onClose={() => setToast(null)} sx={{ width: "100%" }}>
          {toast}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default FamilyPage;
