import { useState } from "react";

import { Box, Typography, useTheme } from "@mui/material";

import { categoricalPalette, chartTokens } from "../../theme";
import { daysInMonth, formatMoney, monthLabel } from "../../utils/money";

const CHART_HEIGHT = 160;

const DailySpendChart = ({ expenses, month }) => {
  const mode = useTheme().palette.mode;
  const [hoverDay, setHoverDay] = useState(null);

  const total = daysInMonth(month);

  const totalsByDay = expenses.reduce((acc, expense) => {
    const day = new Date(expense.date).getUTCDate();
    acc[day] = (acc[day] || 0) + expense.amount;
    return acc;
  }, {});

  const values = Object.values(totalsByDay);
  const max = Math.max(1, ...values);
  const avg = values.length > 0 ? expenses.reduce((sum, e) => sum + e.amount, 0) / total : 0;
  const avgPct = Math.min(100, (avg / max) * 100);

  const barColor = categoricalPalette(mode)[0];
  const track = chartTokens(mode).track;
  const hoverAmount = hoverDay ? totalsByDay[hoverDay] || 0 : null;
  const tooltipLeftPct = hoverDay ? ((hoverDay - 0.5) / total) * 100 : 0;

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", mb: 1.5 }}>
        <Typography variant="body2" color="text.secondary">
          Daily spend — {monthLabel(month)}
        </Typography>

        <Typography variant="caption" color="text.disabled">
          Avg {formatMoney(avg)}/day
        </Typography>
      </Box>

      <Box sx={{ position: "relative", pt: 4 }}>
        {hoverDay && (
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: `${tooltipLeftPct}%`,
              transform: "translateX(-50%)",
              bgcolor: "text.primary",
              color: "background.paper",
              px: 1,
              py: 0.5,
              borderRadius: 1.5,
              whiteSpace: "nowrap",
              pointerEvents: "none",
              zIndex: 1,
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              {monthLabel(month).split(" ")[0]} {hoverDay} · {formatMoney(hoverAmount)}
            </Typography>
          </Box>
        )}

        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "flex-end",
            gap: "2px",
            height: CHART_HEIGHT,
          }}
          onMouseLeave={() => setHoverDay(null)}
        >
          <Box
            sx={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: `${avgPct}%`,
              borderTop: "1px dashed",
              borderColor: "text.disabled",
              opacity: 0.5,
            }}
          />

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
                  bgcolor: hoverDay === day ? barColor : amount > 0 ? barColor : track,
                  opacity: hoverDay === day ? 1 : amount > 0 ? 0.85 : 1,
                  borderRadius: "3px 3px 0 0",
                  cursor: "default",
                  transition: "opacity 0.1s, height 0.35s ease",
                }}
              />
            );
          })}
        </Box>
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
