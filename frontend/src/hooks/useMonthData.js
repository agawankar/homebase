import { useEffect, useMemo, useState } from "react";

import api from "../services/api";
import { currentMonth, daysInMonth, shiftMonth } from "../utils/money";

const sumAmounts = (items) => items.reduce((sum, item) => sum + item.amount, 0);

// Shared by every dashboard page (Home/Insights/Calendar) via the
// DashboardLayout route's <Outlet context={...} /> so they don't each
// re-fetch categories/expenses/incomes for the selected month.
export const useMonthData = () => {
  const [month, setMonth] = useState(currentMonth());

  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [prevTotals, setPrevTotals] = useState({ income: null, expense: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    } catch (err) {
      console.error("Failed to load month data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadMonthData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month]);

  const handleAddCategory = async (name) => {
    try {
      const response = await api.post("/categories", { name });
      setCategories((current) => [...current, response.data.data]);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add category");
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      await api.delete(`/categories/${id}`);
      setCategories((current) => current.filter((category) => category.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete category");
    }
  };

  const handleExpenseSubmit = async (data, editingExpense) => {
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
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete expense");
    }
  };

  const handleIncomeSubmit = async (data, editingIncome) => {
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
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete income");
    }
  };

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

  return {
    month,
    setMonth,
    categories,
    expenses,
    incomes,
    prevTotals,
    loading,
    error,
    clearError: () => setError(null),
    totalIncome,
    totalExpense,
    avgDaily,
    categoryTotals,
    handleAddCategory,
    handleDeleteCategory,
    handleExpenseSubmit,
    handleDeleteExpense,
    handleIncomeSubmit,
    handleDeleteIncome,
  };
};
