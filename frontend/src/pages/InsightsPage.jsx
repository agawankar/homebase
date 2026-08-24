import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Box, Chip, Paper, Typography } from "@mui/material";

import SegmentedTabs from "../components/dashboard/SegmentedTabs";
import IncomeVsExpenseBar from "../components/dashboard/IncomeVsExpenseBar";
import CategoryBreakdownChart from "../components/dashboard/CategoryBreakdownChart";
import TopCategoriesList from "../components/dashboard/TopCategoriesList";

import api from "../services/api";
import { formatMoney, monthLabel } from "../utils/money";
import { startOfWeek, endOfWeek, toISODate, yearRange } from "../utils/dateRanges";

const PERIOD_OPTIONS = [
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "year", label: "This Year" },
];

const sumAmounts = (items) => items.reduce((sum, item) => sum + item.amount, 0);

const Card = ({ children, sx }) => (
  <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3, border: 1, borderColor: "divider", ...sx }}>
    {children}
  </Paper>
);

const InsightsPage = () => {
  const {
    month,
    categories,
    expenses: monthExpenses,
    incomes: monthIncomes,
    loading: monthLoading,
  } = useOutletContext();

  const [period, setPeriod] = useState("month");
  const [rangeData, setRangeData] = useState(null);
  const [rangeLoading, setRangeLoading] = useState(false);

  useEffect(() => {
    if (period === "month") {
      setRangeData(null);
      return undefined;
    }

    let cancelled = false;

    const load = async () => {
      try {
        setRangeLoading(true);

        const params =
          period === "week"
            ? { from: toISODate(startOfWeek()), to: toISODate(endOfWeek()) }
            : yearRange(Number(month.slice(0, 4)));

        const [expenseRes, incomeRes] = await Promise.all([
          api.get("/expenses", { params }),
          api.get("/incomes", { params }),
        ]);

        if (!cancelled) {
          setRangeData({ expenses: expenseRes.data.data, incomes: incomeRes.data.data });
        }
      } finally {
        if (!cancelled) {
          setRangeLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [period, month]);

  const expenses = useMemo(
    () => (period === "month" ? monthExpenses : rangeData?.expenses || []),
    [period, monthExpenses, rangeData],
  );
  const incomes = useMemo(
    () => (period === "month" ? monthIncomes : rangeData?.incomes || []),
    [period, monthIncomes, rangeData],
  );
  const isLoading = period === "month" ? monthLoading : rangeLoading;

  const totalIncome = useMemo(() => sumAmounts(incomes), [incomes]);
  const totalExpense = useMemo(() => sumAmounts(expenses), [expenses]);

  const topCategories = useMemo(() => {
    const byId = expenses.reduce((acc, expense) => {
      acc[expense.categoryId] = (acc[expense.categoryId] || 0) + expense.amount;
      return acc;
    }, {});

    return categories
      .map((category) => ({ id: category.id, name: category.name, total: byId[category.id] || 0 }))
      .filter((item) => item.total > 0)
      .sort((a, b) => b.total - a.total)
      .slice(0, 6);
  }, [expenses, categories]);

  const periodLabel =
    period === "month" ? monthLabel(month) : period === "week" ? "This week" : month.slice(0, 4);

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, pb: { xs: 12, md: 4 } }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2, gap: 1 }}>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          Insights
        </Typography>

        <Chip label={periodLabel} sx={{ fontWeight: 700, bgcolor: "action.hover" }} />
      </Box>

      <Box sx={{ mb: 2.5 }}>
        <SegmentedTabs options={PERIOD_OPTIONS} value={period} onChange={setPeriod} />
      </Box>

      {isLoading ? (
        <Typography color="text.secondary">Loading...</Typography>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1.5 }}>
            <Card sx={{ p: 2 }}>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", fontWeight: 700 }}>
                Spent
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "error.main" }}>
                {formatMoney(totalExpense)}
              </Typography>
            </Card>

            <Card sx={{ p: 2 }}>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", fontWeight: 700 }}>
                Income
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "success.main" }}>
                {formatMoney(totalIncome)}
              </Typography>
            </Card>

            <Card sx={{ p: 2 }}>
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", fontWeight: 700 }}>
                Saved
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                {formatMoney(totalIncome - totalExpense)}
              </Typography>
            </Card>
          </Box>

          <Card>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              Income vs Expenses
            </Typography>
            <IncomeVsExpenseBar income={totalIncome} expense={totalExpense} />
          </Card>

          <Card>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              Spending by Category
            </Typography>
            <CategoryBreakdownChart expenses={expenses} categories={categories} />
          </Card>

          <Card>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              Top Categories
            </Typography>
            <TopCategoriesList items={topCategories} />
          </Card>
        </Box>
      )}
    </Box>
  );
};

export default InsightsPage;
