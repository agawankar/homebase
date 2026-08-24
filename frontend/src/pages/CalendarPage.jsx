import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Box, IconButton, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import CalendarGrid from "../components/dashboard/CalendarGrid";
import TransactionList from "../components/dashboard/TransactionList";
import { monthLabel, shiftMonth } from "../utils/money";
import { todayISODate, formatDayHeading } from "../utils/dateRanges";

const CalendarPage = () => {
  const { month, setMonth, expenses, incomes, loading } = useOutletContext();
  const [selected, setSelected] = useState(todayISODate());

  const markers = useMemo(() => {
    const map = {};

    expenses.forEach((expense) => {
      const key = expense.date.slice(0, 10);
      map[key] = { ...map[key], hasExpense: true };
    });

    incomes.forEach((income) => {
      const key = income.date.slice(0, 10);
      map[key] = { ...map[key], hasIncome: true };
    });

    return map;
  }, [expenses, incomes]);

  const dayItems = useMemo(() => {
    const items = [
      ...expenses.filter((expense) => expense.date.slice(0, 10) === selected).map((expense) => ({ ...expense, kind: "expense" })),
      ...incomes.filter((income) => income.date.slice(0, 10) === selected).map((income) => ({ ...income, kind: "income" })),
    ];

    return items.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [expenses, incomes, selected]);

  const changeMonth = (delta) => {
    const next = shiftMonth(month, delta);
    setMonth(next);
    setSelected(`${next}-01`);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, pb: { xs: 12, md: 4 } }}>
      <Typography variant="h5" sx={{ fontWeight: 800, textAlign: { xs: "center", md: "left" }, mb: 2 }}>
        Calendar
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, mb: 2 }}>
        <IconButton onClick={() => changeMonth(-1)} aria-label="Previous month">
          <ChevronLeftIcon />
        </IconButton>

        <Typography variant="subtitle1" sx={{ fontWeight: 700, minWidth: 160, textAlign: "center" }}>
          {monthLabel(month)}
        </Typography>

        <IconButton onClick={() => changeMonth(1)} aria-label="Next month">
          <ChevronRightIcon />
        </IconButton>
      </Box>

      <CalendarGrid month={month} selected={selected} markers={markers} onSelect={setSelected} />

      <Box sx={{ mt: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          {formatDayHeading(selected, { long: true })}
        </Typography>

        {loading ? (
          <Typography color="text.secondary">Loading...</Typography>
        ) : (
          <TransactionList items={dayItems} emptyLabel="Nothing recorded this day." />
        )}
      </Box>
    </Box>
  );
};

export default CalendarPage;
