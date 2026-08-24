import { useEffect, useMemo, useState } from "react";

import { Alert, Box, Button, InputAdornment, Paper, Snackbar, TextField, Typography } from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import ChecklistRoundedIcon from "@mui/icons-material/ChecklistRounded";

import { useAuth } from "../hooks/useAuth";
import api from "../services/api";

import AppShell from "../components/dashboard/AppShell";
import TodoSidebar from "../components/dashboard/TodoSidebar";
import BottomNav from "../components/dashboard/BottomNav";
import CompletionRing from "../components/dashboard/CompletionRing";
import PriorityBreakdown from "../components/dashboard/PriorityBreakdown";
import TodoTable from "../components/dashboard/TodoTable";
import NewTodoDialog from "../components/todos/NewTodoDialog";
import EditTodoDialog from "../components/todos/EditTodoDialog";

const TABS = [{ value: "/todos", label: "Board", icon: ChecklistRoundedIcon }];

const TodoPage = () => {
  const { user, logout } = useAuth();

  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const [newDialogOpen, setNewDialogOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  useEffect(() => {
    const loadTodos = async () => {
      try {
        setLoading(true);

        const response = await api.get("/todos");

        setTodos(response.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load todos");
      } finally {
        setLoading(false);
      }
    };

    loadTodos();
  }, []);

  const handleTodoCreated = async (todoData) => {
    try {
      const response = await api.post("/todos", todoData);

      setTodos((current) => [response.data.data, ...current]);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create todo");

      throw err;
    }
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setEditDialogOpen(true);
  };

  const handleTodoUpdated = async (id, todoData) => {
    try {
      const response = await api.put(`/todos/${id}`, todoData);

      setTodos((current) => current.map((todo) => (todo.id === id ? response.data.data : todo)));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update todo");

      throw err;
    }
  };

  const handleMove = async (id, status) => {
    const previous = todos;

    setTodos((current) => current.map((todo) => (todo.id === id ? { ...todo, status } : todo)));

    try {
      const response = await api.patch(`/todos/${id}/status`, { status });

      setTodos((current) => current.map((todo) => (todo.id === id ? response.data.data : todo)));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update todo status");

      setTodos(previous);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/todos/${id}`);

      setTodos((current) => current.filter((todo) => todo.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete todo");
    }
  };

  const counts = useMemo(
    () => ({
      TODO: todos.filter((todo) => todo.status === "TODO").length,
      IN_PROGRESS: todos.filter((todo) => todo.status === "IN_PROGRESS").length,
      DONE: todos.filter((todo) => todo.status === "DONE").length,
    }),
    [todos],
  );

  const filteredTodos = useMemo(() => {
    if (!search.trim()) {
      return todos;
    }

    const searchValue = search.trim().toLowerCase();

    return todos.filter((todo) => {
      const title = todo.title?.toLowerCase() || "";
      const description = todo.description?.toLowerCase() || "";

      return title.includes(searchValue) || description.includes(searchValue);
    });
  }, [todos, search]);

  return (
    <AppShell sidebar={<TodoSidebar user={user} onLogout={logout} />} bottomNav={<BottomNav tabs={TABS} />}>
      <Box sx={{ p: { xs: 2.5, md: 4 } }}>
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
          <Box>
            <Typography variant="h4">Todos</Typography>

            <Typography color="text.secondary">Welcome back, {user?.name}</Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <TextField
              placeholder="Search todos..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              size="small"
              sx={{ width: 260, "& .MuiOutlinedInput-root": { bgcolor: "background.paper" } }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Button variant="contained" startIcon={<AddIcon />} onClick={() => setNewDialogOpen(true)} sx={{ px: 2.5 }}>
              New Todo
            </Button>
          </Box>
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" }, gap: 2, mb: 3 }}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: 1, borderColor: "divider" }}>
            <CompletionRing total={todos.length} completed={counts.DONE} />
          </Paper>

          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: 1, borderColor: "divider" }}>
            <PriorityBreakdown todos={todos} />
          </Paper>
        </Box>

        {loading ? (
          <Typography color="text.secondary">Loading todos...</Typography>
        ) : (
          <TodoTable todos={filteredTodos} onMove={handleMove} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </Box>

      <NewTodoDialog open={newDialogOpen} onClose={() => setNewDialogOpen(false)} onTodoCreated={handleTodoCreated} />

      <EditTodoDialog
        open={editDialogOpen}
        todo={editingTodo}
        onClose={() => {
          setEditDialogOpen(false);
          setEditingTodo(null);
        }}
        onTodoUpdated={handleTodoUpdated}
      />

      <Snackbar open={Boolean(error)} autoHideDuration={4000} onClose={() => setError("")}>
        <Alert severity="error" onClose={() => setError("")} sx={{ width: "100%" }}>
          {error}
        </Alert>
      </Snackbar>
    </AppShell>
  );
};

export default TodoPage;
