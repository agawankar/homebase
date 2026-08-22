import { useMemo, useState } from "react";

import {
  Box,
  Chip,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import InboxIcon from "@mui/icons-material/Inbox";

import { priorityColors, stageColors, stageLabels } from "../../theme";
import { PRIORITY_ORDER, STATUS_ORDER, isOverdue } from "../../utils/todo";

const COLUMNS = [
  { id: "title", label: "Todo" },
  { id: "priority", label: "Priority" },
  { id: "status", label: "Status" },
  { id: "dueDate", label: "Due date" },
  { id: "actions", label: "", sortable: false },
];

const getSortValue = (todo, field) => {
  switch (field) {
    case "title":
      return todo.title?.toLowerCase() || "";
    case "priority":
      return PRIORITY_ORDER[todo.priority] ?? 0;
    case "status":
      return STATUS_ORDER[todo.status] ?? 0;
    case "dueDate":
      return todo.dueDate ? new Date(todo.dueDate).getTime() : Infinity;
    default:
      return 0;
  }
};

const TodoTable = ({ todos, onMove, onEdit, onDelete }) => {
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sort, setSort] = useState({ field: "dueDate", direction: "asc" });

  const handleSort = (field) => {
    setSort((current) => ({
      field,
      direction: current.field === field && current.direction === "asc" ? "desc" : "asc",
    }));
  };

  const visibleTodos = useMemo(() => {
    const filtered =
      statusFilter === "ALL" ? todos : todos.filter((todo) => todo.status === statusFilter);

    const sorted = [...filtered].sort((a, b) => {
      const aVal = getSortValue(a, sort.field);
      const bVal = getSortValue(b, sort.field);

      if (aVal < bVal) return sort.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sort.direction === "asc" ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [todos, statusFilter, sort]);

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
        <ToggleButtonGroup
          value={statusFilter}
          exclusive
          size="small"
          onChange={(event, value) => value && setStatusFilter(value)}
          sx={{ "& .MuiToggleButton-root": { borderRadius: 2, px: 2 } }}
        >
          <ToggleButton value="ALL">All</ToggleButton>

          {Object.keys(stageLabels).map((key) => (
            <ToggleButton key={key} value={key}>
              {stageLabels[key]}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 3, border: 1, borderColor: "divider" }}
      >
        <Table>
          <TableHead>
            <TableRow>
              {COLUMNS.map((column) => (
                <TableCell key={column.id} sx={{ fontWeight: 700 }}>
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

          <TableBody>
            {visibleTodos.length === 0 ? (
              <TableRow>
                <TableCell colSpan={COLUMNS.length} sx={{ border: 0 }}>
                  <Box sx={{ textAlign: "center", py: 6, color: "text.disabled" }}>
                    <InboxIcon sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="body2">No todos found</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              visibleTodos.map((todo) => (
                <TableRow
                  key={todo.id}
                  hover
                  sx={{ opacity: todo.status === "DONE" ? 0.65 : 1 }}
                >
                  <TableCell sx={{ maxWidth: 360 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        textDecoration: todo.status === "DONE" ? "line-through" : "none",
                      }}
                    >
                      {todo.title}
                    </Typography>

                    {todo.description && (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          display: "-webkit-box",
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {todo.description}
                      </Typography>
                    )}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={todo.priority}
                      size="small"
                      sx={{
                        bgcolor: `${priorityColors[todo.priority]}1f`,
                        color: priorityColors[todo.priority],
                        fontWeight: 700,
                      }}
                    />
                  </TableCell>

                  <TableCell>
                    <Select
                      value={todo.status}
                      onChange={(event) => onMove(todo.id, event.target.value)}
                      size="small"
                      variant="standard"
                      disableUnderline
                      sx={{
                        fontWeight: 700,
                        fontSize: "0.8125rem",
                        color: stageColors[todo.status],
                        "& .MuiSelect-select": { display: "flex", alignItems: "center", py: 0.5 },
                      }}
                      renderValue={(value) => (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              bgcolor: stageColors[value],
                            }}
                          />
                          {stageLabels[value]}
                        </Box>
                      )}
                    >
                      {Object.keys(stageLabels).map((key) => (
                        <MenuItem key={key} value={key}>
                          {stageLabels[key]}
                        </MenuItem>
                      ))}
                    </Select>
                  </TableCell>

                  <TableCell>
                    {todo.dueDate ? (
                      <Typography
                        variant="body2"
                        color={isOverdue(todo) ? "error.main" : "text.secondary"}
                        sx={{ fontWeight: isOverdue(todo) ? 700 : 400 }}
                      >
                        {new Date(todo.dueDate).toLocaleDateString()}
                      </Typography>
                    ) : (
                      <Typography variant="body2" color="text.disabled">
                        —
                      </Typography>
                    )}
                  </TableCell>

                  <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                    <IconButton size="small" onClick={() => onEdit(todo)} aria-label="Edit todo">
                      <EditIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => onDelete(todo.id)}
                      aria-label="Delete todo"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default TodoTable;
