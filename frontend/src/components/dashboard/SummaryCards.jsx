import { Avatar, Box, Paper, Typography } from "@mui/material";

import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import CalendarViewDayIcon from "@mui/icons-material/CalendarViewDay";

import TrendChip from "./TrendChip";
import { formatMoney } from "../../utils/money";
import { useCountUp } from "../../utils/useCountUp";

const Card = ({ icon, label, value, tone, trend }) => {
  const animated = useCountUp(value);

  return (
    <Paper
      elevation={0}
      sx={{
        flex: 1,
        p: 2.5,
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        display: "flex",
        alignItems: "flex-start",
        gap: 1.5,
        transition: "box-shadow 0.2s, transform 0.2s",
        "&:hover": { boxShadow: 3, transform: "translateY(-1px)" },
      }}
    >
      <Avatar sx={{ bgcolor: `${tone}.main`, width: 40, height: 40 }}>{icon}</Avatar>

      <Box sx={{ minWidth: 0 }}>
        <Typography color="text.secondary" variant="body2">
          {label}
        </Typography>

        <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.3 }}>
          {formatMoney(animated)}
        </Typography>

        <Box sx={{ mt: 0.25, minHeight: 18 }}>{trend}</Box>
      </Box>
    </Paper>
  );
};

const SummaryCards = ({ totalIncome, totalExpense, prevIncome, prevExpense, avgDaily }) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, height: "100%" }}>
      <Card
        icon={<TrendingUpIcon />}
        label="Income"
        value={totalIncome}
        tone="success"
        trend={<TrendChip current={totalIncome} previous={prevIncome} goodDirection="up" />}
      />

      <Card
        icon={<TrendingDownIcon />}
        label="Expenses"
        value={totalExpense}
        tone="error"
        trend={<TrendChip current={totalExpense} previous={prevExpense} goodDirection="down" />}
      />

      <Card
        icon={<CalendarViewDayIcon />}
        label="Avg per day"
        value={avgDaily}
        tone="secondary"
      />
    </Box>
  );
};

export default SummaryCards;
