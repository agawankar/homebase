import { useMemo, useState } from "react";

import {
  Box,
  Chip,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import InboxIcon from "@mui/icons-material/Inbox";

import { colorForCategory } from "../../theme";
import { iconForCategory } from "../../utils/categoryIcons";
import { formatMoney } from "../../utils/money";

const COLUMNS = [
  { id: "date", label: "Date" },
  { id: "category", label: "Category" },
  { id: "note", label: "Note", sortable: false },
  { id: "amount", label: "Amount" },
  { id: "actions", label: "", sortable: false },
];

const getSortValue = (expense, field) => {
  switch (field) {
    case "date":
      return new Date(expense.date).getTime();
    case "category":
      return expense.category?.name?.toLowerCase() || "";
    case "amount":
      return expense.amount;
    default:
      return 0;
  }
};

const ExpenseTable = ({ expenses, categories, onEdit, onDelete }) => {
  const theme = useTheme();
  const mode = theme.palette.mode;
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [sort, setSort] = useState({ field: "date", direction: "desc" });

  const handleSort = (field) => {
    setSort((current) => ({
      field,
      direction: current.field === field && current.direction === "asc" ? "desc" : "asc",
    }));
  };

  const visibleExpenses = useMemo(() => {
    const filtered =
      categoryFilter === "ALL"
        ? expenses
        : expenses.filter((expense) => expense.categoryId === categoryFilter);

    return [...filtered].sort((a, b) => {
      const aVal = getSortValue(a, sort.field);
      const bVal = getSortValue(b, sort.field);

      if (aVal < bVal) return sort.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sort.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [expenses, categoryFilter, sort]);

  const categoryFilterField = (
    <TextField
      select
      size="small"
      value={categoryFilter}
      onChange={(event) => setCategoryFilter(event.target.value)}
      sx={{ minWidth: 200 }}
    >
      <MenuItem value="ALL">All categories</MenuItem>

      {categories.map((category) => (
        <MenuItem key={category.id} value={category.id}>
          {category.name}
        </MenuItem>
      ))}
    </TextField>
  );

  if (isMobile) {
    return (
      <Box>
        <Box sx={{ mb: 2 }}>{categoryFilterField}</Box>

        {visibleExpenses.length === 0 ? (
          <Paper
            elevation={0}
            sx={{ borderRadius: 3, border: 1, borderColor: "divider", py: 6, textAlign: "center", color: "text.disabled" }}
          >
            <InboxIcon sx={{ fontSize: 32, mb: 1 }} />
            <Typography variant="body2">No expenses found</Typography>
          </Paper>
        ) : (
          <Stack gap={1.5}>
            {visibleExpenses.map((expense) => {
              const Icon = iconForCategory(expense.category?.name);
              const color = colorForCategory(expense.categoryId, mode);

              return (
                <Paper
                  key={expense.id}
                  elevation={0}
                  sx={{ borderRadius: 3, border: 1, borderColor: "divider", p: 2 }}
                >
                  <Stack direction="row" alignItems="flex-start" gap={1.5}>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: `${color}1f`,
                        color,
                        flexShrink: 0,
                      }}
                    >
                      <Icon sx={{ fontSize: 18 }} />
                    </Box>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {expense.category?.name || "Unknown"}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 800 }}>
                          {formatMoney(expense.amount)}
                        </Typography>
                      </Stack>

                      <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                        {new Date(expense.date).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          timeZone: "UTC",
                        })}
                        {expense.note ? ` · ${expense.note}` : ""}
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" justifyContent="flex-end" gap={0.5} sx={{ mt: 1 }}>
                    <IconButton size="small" onClick={() => onEdit(expense)} aria-label="Edit expense">
                      <EditIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => onDelete(expense.id)}
                      aria-label="Delete expense"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </Paper>
              );
            })}

            <Typography variant="caption" color="text.disabled" sx={{ textAlign: "center", py: 1 }}>
              {visibleExpenses.length} expense{visibleExpenses.length === 1 ? "" : "s"} · Total{" "}
              {formatMoney(visibleExpenses.reduce((sum, expense) => sum + expense.amount, 0))}
            </Typography>
          </Stack>
        )}
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>{categoryFilterField}</Box>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 3, border: 1, borderColor: "divider" }}
      >
        <Table size="small">
          <TableHead>
            <TableRow>
              {COLUMNS.map((column) => (
                <TableCell key={column.id} sx={{ fontWeight: 700, py: 1 }}>
                  {column.sortable === false ? (
                    column.label
                  ) : (
                    <TableSortLabel
                      active={sort.field === column.id}
                      direction={sort.field === column.id ? sort.direction : "asc"}
                      onClick={() => handleSort(column.id)}
                    >
                      {column.label}
                    </TableSortLabel>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody sx={{ "& .MuiTableCell-root": { py: 0.75 } }}>
            {visibleExpenses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={COLUMNS.length} sx={{ border: 0 }}>
                  <Box sx={{ textAlign: "center", py: 6, color: "text.disabled" }}>
                    <InboxIcon sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="body2">No expenses found</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              visibleExpenses.map((expense) => {
                const Icon = iconForCategory(expense.category?.name);
                const color = colorForCategory(expense.categoryId, mode);

                return (
                  <TableRow key={expense.id} hover>
                    <TableCell sx={{ whiteSpace: "nowrap", py: 0.75 }}>
                      <Typography variant="body2">
                        {new Date(expense.date).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          timeZone: "UTC",
                        })}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        icon={<Icon sx={{ fontSize: 16 }} />}
                        label={expense.category?.name || "Unknown"}
                        size="small"
                        sx={{
                          bgcolor: `${color}1f`,
                          color,
                          fontWeight: 700,
                          "& .MuiChip-icon": { color },
                        }}
                      />
                    </TableCell>

                    <TableCell sx={{ maxWidth: 280 }}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          display: "-webkit-box",
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {expense.note || "—"}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {formatMoney(expense.amount)}
                      </Typography>
                    </TableCell>

                    <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                      <IconButton
                        size="small"
                        onClick={() => onEdit(expense)}
                        aria-label="Edit expense"
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>

                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => onDelete(expense.id)}
                        aria-label="Delete expense"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>

          {visibleExpenses.length > 0 && (
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3} sx={{ borderBottom: 0, py: 1 }}>
                  <Typography variant="caption" color="text.disabled">
                    {visibleExpenses.length} expense{visibleExpenses.length === 1 ? "" : "s"}
                  </Typography>
                </TableCell>

                <TableCell sx={{ borderBottom: 0, py: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 800 }}>
                    {formatMoney(visibleExpenses.reduce((sum, expense) => sum + expense.amount, 0))}
                  </Typography>
                </TableCell>

                <TableCell sx={{ borderBottom: 0, py: 1 }} />
              </TableRow>
            </TableFooter>
          )}
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ExpenseTable;
