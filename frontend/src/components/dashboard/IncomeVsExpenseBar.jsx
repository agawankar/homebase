import { Box, Chip, Typography } from "@mui/material";

import { moneyColors } from "../../theme";
import { formatMoney } from "../../utils/money";

const IncomeVsExpenseBar = ({ income, expense }) => {
  const total = income + expense;
  const incomePct = total > 0 ? (income / total) * 100 : 50;
  const retained = income > 0 ? ((income - expense) / income) * 100 : 0;

  return (
    <Box>
      <Box sx={{ display: "flex", height: 10, borderRadius: 999, overflow: "hidden", bgcolor: "action.hover" }}>
        <Box sx={{ width: `${incomePct}%`, bgcolor: moneyColors.income }} />
        <Box sx={{ width: `${100 - incomePct}%`, bgcolor: moneyColors.expense }} />
      </Box>

      <Box sx={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 1, mt: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
          <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: moneyColors.income, flexShrink: 0 }} />
          <Typography variant="body2" color="text.secondary">
            Income
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 700, color: moneyColors.income }}>
            {formatMoney(income)}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
          <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: moneyColors.expense, flexShrink: 0 }} />
          <Typography variant="body2" color="text.secondary">
            Expense
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 700, color: moneyColors.expense }}>
            {formatMoney(expense)}
          </Typography>
        </Box>
      </Box>

      <Chip label={`${retained.toFixed(1)}% retained`} size="small" sx={{ mt: 1.5, bgcolor: "action.hover", fontWeight: 700 }} />
    </Box>
  );
};

export default IncomeVsExpenseBar;
