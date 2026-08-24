import { Box, Typography, useTheme } from "@mui/material";

import { colorForCategory, moneyColors } from "../../theme";
import { iconForTransaction } from "../../utils/categoryIcons";
import { formatMoney } from "../../utils/money";

// Renders one row for either an expense or income item — the caller tags
// each item with `kind: "expense" | "income"` (Home passes single-kind
// lists, Calendar's day-detail passes a mixed list, same as the reference).
const TransactionRow = ({ item }) => {
  const mode = useTheme().palette.mode;
  const isExpense = item.kind === "expense";

  const Icon = iconForTransaction(item);
  const color = isExpense ? colorForCategory(item.categoryId, mode) : moneyColors.income;

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 1 }}>
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: `${color}1f`,
          color,
          flexShrink: 0,
        }}
      >
        <Icon sx={{ fontSize: 20 }} />
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="body2" sx={{ fontWeight: 700 }} noWrap>
          {isExpense ? item.note || item.category?.name || "Expense" : item.source}
        </Typography>

        <Typography variant="caption" color="text.secondary" noWrap>
          {isExpense ? item.category?.name || "Uncategorized" : "Income"}
        </Typography>
      </Box>

      <Typography
        variant="body2"
        sx={{ fontWeight: 800, color: isExpense ? moneyColors.expense : moneyColors.income, flexShrink: 0 }}
      >
        {isExpense ? "-" : "+"}
        {formatMoney(item.amount)}
      </Typography>
    </Box>
  );
};

export default TransactionRow;
