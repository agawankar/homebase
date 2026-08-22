import { useMemo, useState } from "react";

import {
  Box,
  IconButton,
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
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import InboxIcon from "@mui/icons-material/Inbox";

import { formatMoney } from "../../utils/money";

const COLUMNS = [
  { id: "date", label: "Date" },
  { id: "source", label: "Source" },
  { id: "amount", label: "Amount" },
  { id: "actions", label: "", sortable: false },
];

const getSortValue = (income, field) => {
  if (field === "date") return new Date(income.date).getTime();
  if (field === "source") return income.source.toLowerCase();
  if (field === "amount") return income.amount;
  return 0;
};

const IncomeTable = ({ incomes, onEdit, onDelete }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [sort, setSort] = useState({ field: "date", direction: "desc" });

  const handleSort = (field) => {
    setSort((current) => ({
      field,
      direction: current.field === field && current.direction === "asc" ? "desc" : "asc",
    }));
  };

  const sorted = useMemo(
    () =>
      [...incomes].sort((a, b) => {
        const aVal = getSortValue(a, sort.field);
        const bVal = getSortValue(b, sort.field);

        if (aVal < bVal) return sort.direction === "asc" ? -1 : 1;
        if (aVal > bVal) return sort.direction === "asc" ? 1 : -1;
        return 0;
      }),
    [incomes, sort],
  );

  if (isMobile) {
    return (
      <Box>
        {sorted.length === 0 ? (
          <Paper
            elevation={0}
            sx={{ borderRadius: 3, border: 1, borderColor: "divider", py: 6, textAlign: "center", color: "text.disabled" }}
          >
            <InboxIcon sx={{ fontSize: 32, mb: 1 }} />
            <Typography variant="body2">No income recorded</Typography>
          </Paper>
        ) : (
          <Stack gap={1.5}>
            {sorted.map((income) => (
              <Paper
                key={income.id}
                elevation={0}
                sx={{ borderRadius: 3, border: 1, borderColor: "divider", p: 2 }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {income.source}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(income.date).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        timeZone: "UTC",
                      })}
                    </Typography>
                  </Box>

                  <Typography variant="body2" sx={{ fontWeight: 800, color: "success.main" }}>
                    {formatMoney(income.amount)}
                  </Typography>
                </Stack>

                <Stack direction="row" justifyContent="flex-end" gap={0.5} sx={{ mt: 1 }}>
                  <IconButton size="small" onClick={() => onEdit(income)} aria-label="Edit income">
                    <EditIcon fontSize="small" />
                  </IconButton>

                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => onDelete(income.id)}
                    aria-label="Delete income"
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </Paper>
            ))}

            <Typography variant="caption" color="text.disabled" sx={{ textAlign: "center", py: 1 }}>
              {sorted.length} entr{sorted.length === 1 ? "y" : "ies"} · Total{" "}
              {formatMoney(sorted.reduce((sum, income) => sum + income.amount, 0))}
            </Typography>
          </Stack>
        )}
      </Box>
    );
  }

  return (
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
          {sorted.length === 0 ? (
            <TableRow>
              <TableCell colSpan={COLUMNS.length} sx={{ border: 0 }}>
                <Box sx={{ textAlign: "center", py: 6, color: "text.disabled" }}>
                  <InboxIcon sx={{ fontSize: 32, mb: 1 }} />
                  <Typography variant="body2">No income recorded</Typography>
                </Box>
              </TableCell>
            </TableRow>
          ) : (
            sorted.map((income) => (
              <TableRow key={income.id} hover>
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  <Typography variant="body2">
                    {new Date(income.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      timeZone: "UTC",
                    })}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Typography variant="body2">{income.source}</Typography>
                </TableCell>

                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: "success.main" }}>
                    {formatMoney(income.amount)}
                  </Typography>
                </TableCell>

                <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                  <IconButton size="small" onClick={() => onEdit(income)} aria-label="Edit income">
                    <EditIcon fontSize="small" />
                  </IconButton>

                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => onDelete(income.id)}
                    aria-label="Delete income"
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>

        {sorted.length > 0 && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2} sx={{ borderBottom: 0, py: 1 }}>
                <Typography variant="caption" color="text.disabled">
                  {sorted.length} entr{sorted.length === 1 ? "y" : "ies"}
                </Typography>
              </TableCell>

              <TableCell sx={{ borderBottom: 0, py: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 800, color: "success.main" }}>
                  {formatMoney(sorted.reduce((sum, income) => sum + income.amount, 0))}
                </Typography>
              </TableCell>

              <TableCell sx={{ borderBottom: 0, py: 1 }} />
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </TableContainer>
  );
};

export default IncomeTable;
