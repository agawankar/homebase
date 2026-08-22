import { Box, Typography } from "@mui/material";

import { categoricalPalette, chartTokens } from "../../theme";
import { formatMoney } from "../../utils/money";

const MAX_SLOTS = 7;

const CategoryBreakdownChart = ({ expenses, categories }) => {
  const totalsById = expenses.reduce((acc, expense) => {
    acc[expense.categoryId] = (acc[expense.categoryId] || 0) + expense.amount;
    return acc;
  }, {});

  const categoryById = categories.reduce((acc, category) => {
    acc[category.id] = category.name;
    return acc;
  }, {});

  const ranked = Object.entries(totalsById)
    .map(([categoryId, total]) => ({
      id: categoryId,
      name: categoryById[categoryId] || "Unknown",
      total,
    }))
    .sort((a, b) => b.total - a.total);

  const visible = ranked.slice(0, MAX_SLOTS);
  const rest = ranked.slice(MAX_SLOTS);

  if (rest.length > 0) {
    visible.push({
      id: "other",
      name: "Other",
      total: rest.reduce((sum, item) => sum + item.total, 0),
    });
  }

  const max = Math.max(1, ...visible.map((item) => item.total));

  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
        Spending by category
      </Typography>

      {visible.length === 0 ? (
        <Typography variant="body2" color="text.disabled" sx={{ py: 2 }}>
          No expenses yet this month.
        </Typography>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
          {visible.map((item, index) => {
            const isOther = item.id === "other";
            const color = isOther ? chartTokens.muted : categoricalPalette[index];
            const widthPct = (item.total / max) * 100;

            return (
              <Box key={item.id} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ width: 96, flexShrink: 0 }}
                  noWrap
                  title={item.name}
                >
                  {item.name}
                </Typography>

                <Box
                  sx={{
                    flex: 1,
                    height: 12,
                    borderRadius: 999,
                    bgcolor: "action.hover",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: `${widthPct}%`,
                      minWidth: item.total > 0 ? 12 : 0,
                      height: "100%",
                      borderRadius: 999,
                      bgcolor: color,
                      transition: "width 0.4s ease",
                    }}
                  />
                </Box>

                <Typography
                  variant="body2"
                  sx={{ width: 88, textAlign: "right", fontWeight: 700 }}
                >
                  {formatMoney(item.total)}
                </Typography>
              </Box>
            );
          })}
        </Box>
      )}
    </Box>
  );
};

export default CategoryBreakdownChart;
