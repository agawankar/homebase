import { useMemo, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

import {
  Avatar,
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Fab,
  IconButton,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import CloseIcon from "@mui/icons-material/Close";

import HeroSpendCard from "../components/dashboard/HeroSpendCard";
import SegmentedTabs from "../components/dashboard/SegmentedTabs";
import TransactionList from "../components/dashboard/TransactionList";
import CategoriesDialog from "../components/dashboard/CategoriesDialog";

import ExpenseDialog from "../components/expenses/ExpenseDialog";
import ExpenseTable from "../components/expenses/ExpenseTable";
import IncomeDialog from "../components/income/IncomeDialog";
import IncomeTable from "../components/income/IncomeTable";

import { useAuth } from "../hooks/useAuth";
import { getGreeting } from "../utils/greeting";
import { filterByRange } from "../utils/dateRanges";
import { monthLabel } from "../utils/money";

const RANGE_OPTIONS = [
  { value: "today", label: "Today" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
];

const TYPE_OPTIONS = [
  { value: "expenses", label: "Expenses" },
  { value: "income", label: "Income" },
];

const HomePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const {
    month,
    categories,
    expenses,
    incomes,
    loading,
    totalIncome,
    totalExpense,
    categoryTotals,
    handleExpenseSubmit,
    handleDeleteExpense,
    handleIncomeSubmit,
    handleDeleteIncome,
    handleAddCategory,
    handleDeleteCategory,
  } = useOutletContext();

  const [range, setRange] = useState("month");
  const [txnType, setTxnType] = useState("expenses");

  const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [incomeDialogOpen, setIncomeDialogOpen] = useState(false);
  const [editingIncome, setEditingIncome] = useState(null);
  const [seeAllOpen, setSeeAllOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const saved = totalIncome - totalExpense;
  const txnCount = expenses.length + incomes.length;

  const visibleExpenses = useMemo(() => filterByRange(expenses, range), [expenses, range]);
  const visibleIncomes = useMemo(() => filterByRange(incomes, range), [incomes, range]);

  const listItems = useMemo(() => {
    const source = txnType === "expenses" ? visibleExpenses : visibleIncomes;

    return [...source]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .map((item) => ({ ...item, kind: txnType === "expenses" ? "expense" : "income" }));
  }, [txnType, visibleExpenses, visibleIncomes]);

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, pb: { xs: 12, md: 4 }, maxWidth: 640 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
        <Avatar sx={{ bgcolor: "secondary.main", color: "secondary.contrastText", fontWeight: 800 }}>
          {user?.name?.[0]?.toUpperCase() || "U"}
        </Avatar>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1, display: "block", lineHeight: 1.2 }}>
            {getGreeting()}
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 800 }} noWrap>
            {user?.name || "there"}
          </Typography>
        </Box>

        <IconButton
          onClick={() => setCategoriesOpen(true)}
          sx={{ border: 1, borderColor: "divider", borderRadius: 2.5 }}
          aria-label="Manage categories"
        >
          <SettingsRoundedIcon fontSize="small" />
        </IconButton>

        <IconButton
          onClick={() => navigate("/dashboard/calendar")}
          sx={{ border: 1, borderColor: "divider", borderRadius: 2.5 }}
          aria-label="Open calendar"
        >
          <CalendarMonthRoundedIcon fontSize="small" />
        </IconButton>
      </Box>

      <HeroSpendCard
        totalSpent={totalExpense}
        income={totalIncome}
        saved={saved}
        txnCount={txnCount}
        periodLabel={monthLabel(month)}
      />

      <Box sx={{ display: "flex", justifyContent: "center", my: 2.5 }}>
        <SegmentedTabs options={RANGE_OPTIONS} value={range} onChange={setRange} />
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, mb: 1.5 }}>
        <SegmentedTabs options={TYPE_OPTIONS} value={txnType} onChange={setTxnType} />

        <Typography
          variant="body2"
          sx={{ fontWeight: 700, cursor: "pointer", color: "text.secondary", flexShrink: 0, "&:hover": { color: "text.primary" } }}
          onClick={() => setSeeAllOpen(true)}
        >
          See All →
        </Typography>
      </Box>

      {loading ? (
        <Typography color="text.secondary">Loading...</Typography>
      ) : (
        <TransactionList items={listItems} emptyLabel={`No ${txnType} in this period.`} />
      )}

      <Fab
        color="secondary"
        onClick={() => (txnType === "expenses" ? setExpenseDialogOpen(true) : setIncomeDialogOpen(true))}
        sx={{ position: "fixed", right: { xs: 20, md: 32 }, bottom: { xs: 88, md: 32 } }}
        aria-label="Add transaction"
      >
        <AddIcon />
      </Fab>

      <ExpenseDialog
        open={expenseDialogOpen}
        expense={editingExpense}
        categories={categories}
        onClose={() => {
          setExpenseDialogOpen(false);
          setEditingExpense(null);
        }}
        onSubmit={(data) => handleExpenseSubmit(data, editingExpense)}
      />

      <IncomeDialog
        open={incomeDialogOpen}
        income={editingIncome}
        onClose={() => {
          setIncomeDialogOpen(false);
          setEditingIncome(null);
        }}
        onSubmit={(data) => handleIncomeSubmit(data, editingIncome)}
      />

      <CategoriesDialog
        open={categoriesOpen}
        onClose={() => setCategoriesOpen(false)}
        categories={categories}
        categoryTotals={categoryTotals}
        onAddCategory={handleAddCategory}
        onDeleteCategory={handleDeleteCategory}
      />

      <Dialog open={seeAllOpen} onClose={() => setSeeAllOpen(false)} fullWidth maxWidth="md">
        <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {txnType === "expenses" ? "All expenses" : "All income"} · {monthLabel(month)}
          <IconButton onClick={() => setSeeAllOpen(false)} size="small" aria-label="Close">
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        <DialogContent>
          {txnType === "expenses" ? (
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
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default HomePage;
