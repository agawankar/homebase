import { useEffect, useMemo, useState } from "react";

import { Alert, Box, Button, Snackbar, Tab, Tabs, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { currentMonth, daysInMonth, shiftMonth } from "../utils/money";

import AppShell from "../components/dashboard/AppShell";
import MonthNav from "../components/dashboard/MonthNav";
import InsightBanner from "../components/dashboard/InsightBanner";
import SafeToSpendGauge from "../components/dashboard/SafeToSpendGauge";
import SummaryCards from "../components/dashboard/SummaryCards";
import CategoryBreakdownChart from "../components/dashboard/CategoryBreakdownChart";
import DailySpendChart from "../components/dashboard/DailySpendChart";
import TopExpenses from "../components/dashboard/TopExpenses";

import ExpenseTable from "../components/expenses/ExpenseTable";
import ExpenseDialog from "../components/expenses/ExpenseDialog";

import IncomeTable from "../components/income/IncomeTable";
import IncomeDialog from "../components/income/IncomeDialog";

const sumAmounts = (items) => items.reduce((sum, item) => sum + item.amount, 0);

const Dashboard = () => {
  const { user, logout } = useAuth();

  const [month, setMonth] = useState(currentMonth());
  const [tab, setTab] = useState("expenses");

  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [prevTotals, setPrevTotals] = useState({ income: null, expense: null });
  const [loading, setLoading] = useState(true);

  const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const [incomeDialogOpen, setIncomeDialogOpen] = useState(false);
  const [editingIncome, setEditingIncome] = useState(null);

  const [toast, setToast] = useState(null);

  // --------------------------------------------------
  // Load data
  // --------------------------------------------------

  const loadCategories = async () => {
    const response = await api.get("/categories");
    setCategories(response.data.data);
  };

  const loadMonthData = async () => {
    try {
      setLoading(true);

      const prevMonth = shiftMonth(month, -1);

      const [expenseRes, incomeRes, prevExpenseRes, prevIncomeRes] = await Promise.all([
        api.get("/expenses", { params: { month } }),
        api.get("/incomes", { params: { month } }),
        api.get("/expenses", { params: { month: prevMonth } }),
        api.get("/incomes", { params: { month: prevMonth } }),
      ]);

      setExpenses(expenseRes.data.data);
      setIncomes(incomeRes.data.data);
      setPrevTotals({
        income: sumAmounts(prevIncomeRes.data.data),
        expense: sumAmounts(prevExpenseRes.data.data),
      });
    } catch (error) {
      console.error("Failed to load month data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadMonthData();
  }, [month]);

  // --------------------------------------------------
  // Categories
  // --------------------------------------------------

  const handleAddCategory = async (name) => {
    try {
      const response = await api.post("/categories", { name });
      setCategories((current) => [...current, response.data.data]);
    } catch (error) {
      setToast(error.response?.data?.message || "Failed to add category");
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      await api.delete(`/categories/${id}`);
      setCategories((current) => current.filter((category) => category.id !== id));
    } catch (error) {
      setToast(error.response?.data?.message || "Failed to delete category");
    }
  };

  // --------------------------------------------------
  // Expenses
  // --------------------------------------------------

  const handleExpenseSubmit = async (data) => {
    if (editingExpense) {
      const response = await api.put(`/expenses/${editingExpense.id}`, data);
      setExpenses((current) =>
        current.map((expense) => (expense.id === editingExpense.id ? response.data.data : expense)),
      );
    } else {
      const response = await api.post("/expenses", data);
      if (response.data.data.date.slice(0, 7) === month) {
        setExpenses((current) => [response.data.data, ...current]);
      }
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      await api.delete(`/expenses/${id}`);
      setExpenses((current) => current.filter((expense) => expense.id !== id));
    } catch (error) {
      setToast(error.response?.data?.message || "Failed to delete expense");
    }
  };

  // --------------------------------------------------
  // Income
  // --------------------------------------------------

  const handleIncomeSubmit = async (data) => {
    if (editingIncome) {
      const response = await api.put(`/incomes/${editingIncome.id}`, data);
      setIncomes((current) =>
        current.map((income) => (income.id === editingIncome.id ? response.data.data : income)),
      );
    } else {
      const response = await api.post("/incomes", data);
      if (response.data.data.date.slice(0, 7) === month) {
        setIncomes((current) => [response.data.data, ...current]);
      }
    }
  };

  const handleDeleteIncome = async (id) => {
    try {
      await api.delete(`/incomes/${id}`);
      setIncomes((current) => current.filter((income) => income.id !== id));
    } catch (error) {
      setToast(error.response?.data?.message || "Failed to delete income");
    }
  };

  // --------------------------------------------------
  // Derived data
  // --------------------------------------------------

  const totalIncome = useMemo(() => sumAmounts(incomes), [incomes]);
  const totalExpense = useMemo(() => sumAmounts(expenses), [expenses]);
  const avgDaily = useMemo(() => totalExpense / daysInMonth(month), [totalExpense, month]);

  const categoryTotals = useMemo(
    () =>
      expenses.reduce((acc, expense) => {
        acc[expense.categoryId] = (acc[expense.categoryId] || 0) + expense.amount;
        return acc;
      }, {}),
    [expenses],
  );

  return (
    <AppShell
      sidebarProps={{
        user,
        categories,
        categoryTotals,
        onAddCategory: handleAddCategory,
        onDeleteCategory: handleDeleteCategory,
        onLogout: logout,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <MonthNav month={month} onChange={setMonth} />

        <Box sx={{ display: "flex", gap: 1.5 }}>
          <Button
            variant="outlined"
            color="success"
            startIcon={<AddIcon />}
            onClick={() => {
              setEditingIncome(null);
              setIncomeDialogOpen(true);
            }}
            sx={{ borderRadius: 2 }}
          >
            Income
          </Button>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => {
              setEditingExpense(null);
              setExpenseDialogOpen(true);
            }}
            sx={{ borderRadius: 2 }}
          >
            Expense
          </Button>
        </Box>
      </Box>

      <Box
        key={month}
        sx={{
          animation: "dashFadeIn 0.35s ease",
          "@keyframes dashFadeIn": {
            from: { opacity: 0, transform: "translateY(6px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        <InsightBanner totalIncome={totalIncome} totalExpense={totalExpense} />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "auto 1fr" },
            gap: 2,
            mb: 2,
            alignItems: "stretch",
          }}
        >
          <SafeToSpendGauge totalIncome={totalIncome} totalExpense={totalExpense} month={month} />

          <SummaryCards
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            prevIncome={prevTotals.income}
            prevExpense={prevTotals.expense}
            avgDaily={avgDaily}
          />
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" },
            gap: 2,
            mb: 2,
            alignItems: "stretch",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Box
              sx={{
                p: 2.5,
                borderRadius: 3,
                border: 1,
                borderColor: "divider",
                bgcolor: "background.paper",
                transition: "box-shadow 0.2s",
                "&:hover": { boxShadow: 3 },
              }}
            >
              <CategoryBreakdownChart expenses={expenses} categories={categories} />
            </Box>

            <Box
              sx={{
                p: 2.5,
                borderRadius: 3,
                border: 1,
                borderColor: "divider",
                bgcolor: "background.paper",
                flex: 1,
                transition: "box-shadow 0.2s",
                "&:hover": { boxShadow: 3 },
              }}
            >
              <TopExpenses expenses={expenses} />
            </Box>
          </Box>

          <Box
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
              transition: "box-shadow 0.2s",
              "&:hover": { boxShadow: 3 },
            }}
          >
            <DailySpendChart expenses={expenses} month={month} />
          </Box>
        </Box>

        <Tabs value={tab} onChange={(event, value) => setTab(value)} sx={{ mb: 1.5, minHeight: 36 }}>
          <Tab value="expenses" label="Expenses" sx={{ minHeight: 36 }} />
          <Tab value="income" label="Income" sx={{ minHeight: 36 }} />
        </Tabs>

        {loading ? (
          <Typography color="text.secondary">Loading...</Typography>
        ) : tab === "expenses" ? (
          <ExpenseTable
            expenses={expenses}
            categories={categories}
            onEdit={(expense) => {
              setEditingExpense(expense);
              setExpenseDialogOpen(true);
            }}
            onDelete={handleDeleteExpense}
          />
        ) : (
          <IncomeTable
            incomes={incomes}
            onEdit={(income) => {
              setEditingIncome(income);
              setIncomeDialogOpen(true);
            }}
            onDelete={handleDeleteIncome}
          />
        )}
      </Box>

      <ExpenseDialog
        open={expenseDialogOpen}
        expense={editingExpense}
        categories={categories}
        onClose={() => {
          setExpenseDialogOpen(false);
          setEditingExpense(null);
        }}
        onSubmit={handleExpenseSubmit}
      />

      <IncomeDialog
        open={incomeDialogOpen}
        income={editingIncome}
        onClose={() => {
          setIncomeDialogOpen(false);
          setEditingIncome(null);
        }}
        onSubmit={handleIncomeSubmit}
      />

      <Snackbar open={Boolean(toast)} autoHideDuration={4000} onClose={() => setToast(null)}>
        <Alert severity="error" onClose={() => setToast(null)} sx={{ width: "100%" }}>
          {toast}
        </Alert>
      </Snackbar>
    </AppShell>
  );
};

export default Dashboard;
