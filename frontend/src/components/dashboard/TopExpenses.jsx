import { Box, Typography, useTheme } from "@mui/material";

import { colorForCategory } from "../../theme";
import { iconForCategory } from "../../utils/categoryIcons";
import { formatMoney } from "../../utils/money";

const TopExpenses = ({ expenses }) => {
  const mode = useTheme().palette.mode;
  const top = [...expenses].sort((a, b) => b.amount - a.amount).slice(0, 5);

  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
        Biggest expenses
      </Typography>

      {top.length === 0 ? (
        <Typography variant="body2" color="text.disabled" sx={{ py: 2 }}>
          Nothing recorded yet.
        </Typography>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {top.map((expense) => {
            const Icon = iconForCategory(expense.category?.name);
            const color = colorForCategory(expense.categoryId, mode);

            return (
              <Box key={expense.id} sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: `${color}1f`,
                    color,
                    flexShrink: 0,
                  }}
                >
                  <Icon sx={{ fontSize: 15 }} />
                </Box>

                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" noWrap>
                    {expense.note || expense.category?.name || "Expense"}
                  </Typography>

                  <Typography variant="caption" color="text.disabled">
                    {new Date(expense.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      timeZone: "UTC",
                    })}{" "}
                    · {expense.category?.name}
                  </Typography>
                </Box>

                <Typography variant="body2" sx={{ fontWeight: 700, flexShrink: 0 }}>
                  {formatMoney(expense.amount)}
                </Typography>
              </Box>
            );
          })}
        </Box>
      )}
    </Box>
  );
};

export default TopExpenses;
