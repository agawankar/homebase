import { Box, Typography } from "@mui/material";

import { moneyColors } from "../../theme";
import { daysInMonth as daysInMonthUtil } from "../../utils/money";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const buildCells = (month) => {
  const [year, monthNum] = month.split("-").map(Number);
  const firstDay = new Date(Date.UTC(year, monthNum - 1, 1));
  const startOffset = (firstDay.getUTCDay() + 6) % 7; // Monday = 0
  const totalDays = daysInMonthUtil(month);
  const prevMonthDays = new Date(Date.UTC(year, monthNum - 1, 0)).getUTCDate();

  const cells = [];

  for (let i = startOffset - 1; i >= 0; i -= 1) {
    cells.push({ day: prevMonthDays - i, inMonth: false });
  }

  for (let d = 1; d <= totalDays; d += 1) {
    cells.push({ day: d, inMonth: true, iso: `${month}-${String(d).padStart(2, "0")}` });
  }

  const trailing = (7 - (cells.length % 7)) % 7;
  for (let d = 1; d <= trailing; d += 1) {
    cells.push({ day: d, inMonth: false });
  }

  return cells;
};

const CalendarGrid = ({ month, selected, markers, onSelect }) => {
  const cells = buildCells(month);

  return (
    <Box>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", mb: 1 }}>
        {WEEKDAYS.map((day) => (
          <Typography key={day} variant="caption" color="text.disabled" sx={{ textAlign: "center", fontWeight: 700 }}>
            {day}
          </Typography>
        ))}
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", rowGap: 1 }}>
        {cells.map((cell, index) => {
          const isSelected = cell.inMonth && cell.iso === selected;
          const marker = cell.inMonth ? markers[cell.iso] : null;

          return (
            <Box key={`${cell.inMonth ? cell.iso : `x${index}`}`} sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.4 }}>
              <Box
                component={cell.inMonth ? "button" : "div"}
                type={cell.inMonth ? "button" : undefined}
                onClick={cell.inMonth ? () => onSelect(cell.iso) : undefined}
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: 0,
                  p: 0,
                  cursor: cell.inMonth ? "pointer" : "default",
                  bgcolor: isSelected ? "secondary.main" : "transparent",
                  color: !cell.inMonth ? "text.disabled" : isSelected ? "secondary.contrastText" : "text.primary",
                  fontWeight: isSelected ? 800 : 500,
                  fontSize: 14,
                  fontFamily: "inherit",
                }}
              >
                {cell.day}
              </Box>

              <Box sx={{ display: "flex", gap: 0.4, height: 5 }}>
                {marker?.hasIncome && <Box sx={{ width: 4, height: 4, borderRadius: "50%", bgcolor: moneyColors.income }} />}
                {marker?.hasExpense && <Box sx={{ width: 4, height: 4, borderRadius: "50%", bgcolor: moneyColors.expense }} />}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default CalendarGrid;
