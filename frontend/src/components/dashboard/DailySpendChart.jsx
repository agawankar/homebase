import { useState } from "react";

import { Box, Typography } from "@mui/material";

import { categoricalPalette, chartTokens } from "../../theme";
import { daysInMonth, formatMoney, monthLabel } from "../../utils/money";

const DailySpendChart = ({ expenses, month }) => {
  const [hoverDay, setHoverDay] = useState(null);

  const total = daysInMonth(month);

  const totalsByDay = expenses.reduce((acc, expense) => {
    const day = new Date(expense.date).getUTCDate();
    acc[day] = (acc[day] || 0) + expense.amount;
    return acc;
  }, {});

  const max = Math.max(1, ...Object.values(totalsByDay));
  const barColor = categoricalPalette[0];

  const activeDay = hoverDay ?? null;
  const activeAmount = activeDay ? totalsByDay[activeDay] || 0 : null;

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", mb: 1.5 }}>
        <Typography variant="body2" color="text.secondary">
          Daily spend — {monthLabel(month)}
        </Typography>

        <Typography variant="body2" sx={{ fontWeight: 700, minHeight: 20 }}>
          {activeDay ? `Day ${activeDay} · ${formatMoney(activeAmount)}` : ""}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "flex-end",
          gap: "2px",
          height: 120,
        }}
        onMouseLeave={() => setHoverDay(null)}
      >
        {Array.from({ length: total }, (_, index) => index + 1).map((day) => {
          const amount = totalsByDay[day] || 0;
          const heightPct = Math.max(2, (amount / max) * 100);

          return (
            <Box
              key={day}
              onMouseEnter={() => setHoverDay(day)}
              sx={{
                flex: 1,
                height: `${heightPct}%`,
                bgcolor: hoverDay === day ? barColor : amount > 0 ? barColor : chartTokens.track,
                opacity: hoverDay === day ? 1 : amount > 0 ? 0.85 : 1,
                borderRadius: "3px 3px 0 0",
                cursor: "default",
                transition: "opacity 0.1s",
              }}
            />
          );
        })}
      </Box>

      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.5 }}>
        {[1, 5, 10, 15, 20, 25, total].map((day) => (
          <Typography key={day} variant="caption" color="text.disabled">
            {day}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};

export default DailySpendChart;
