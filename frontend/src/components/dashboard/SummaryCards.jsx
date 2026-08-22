import { Avatar, Box, Paper, Typography } from "@mui/material";

import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

import { formatMoney } from "../../utils/money";

const Card = ({ icon, label, value, tone }) => (
  <Paper
    elevation={0}
    sx={{
      flex: 1,
      p: 3,
      borderRadius: 3,
      border: 1,
      borderColor: "divider",
      display: "flex",
      alignItems: "center",
      gap: 2,
    }}
  >
    <Avatar sx={{ bgcolor: `${tone}.main`, width: 48, height: 48 }}>{icon}</Avatar>

    <Box>
      <Typography color="text.secondary" variant="body2">
        {label}
      </Typography>

      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        {formatMoney(value)}
      </Typography>
    </Box>
  </Paper>
);

const SummaryCards = ({ totalIncome, totalExpense }) => {
  const balance = totalIncome - totalExpense;

  return (
    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
      <Card icon={<TrendingUpIcon />} label="Income" value={totalIncome} tone="success" />

      <Card icon={<TrendingDownIcon />} label="Expenses" value={totalExpense} tone="error" />

      <Card
        icon={<AccountBalanceWalletIcon />}
        label="Balance"
        value={balance}
        tone={balance >= 0 ? "success" : "error"}
      />
    </Box>
  );
};

export default SummaryCards;
