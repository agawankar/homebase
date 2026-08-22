import { useEffect, useMemo, useState } from "react";

import { Box, Button, InputAdornment, Paper, TextField, Typography } from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

import NewTodoDialog from "../components/todos/NewTodoDialog";
import EditTodoDialog from "../components/todos/EditTodoDialog";

import Sidebar from "../components/dashboard/Sidebar";
import CompletionRing from "../components/dashboard/CompletionRing";
import PriorityBreakdown from "../components/dashboard/PriorityBreakdown";
import TodoTable from "../components/dashboard/TodoTable";

const Dashboard = () => {
  const { user, logout } = useAuth();

  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [newDialogOpen, setNewDialogOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  // --------------------------------------------------
  // Load Todos
  // --------------------------------------------------

  const loadTodos = async () => {
    try {
      setLoading(true);

      const response = await api.get("/todos");

      setTodos(response.data.data);
    } catch (error) {
      console.error("Failed to load todos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // --------------------------------------------------
  // Create Todo
  // --------------------------------------------------

  const handleTodoCreated = async (todoData) => {
    try {
      const response = await api.post("/todos", todoData);

      setTodos((current) => [response.data.data, ...current]);
    } catch (error) {
      console.error("Failed to create todo:", error);
    }
  };

  // --------------------------------------------------
  // Edit Todo
  // --------------------------------------------------

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setEditDialogOpen(true);
  };

  const handleTodoUpdated = async (id, todoData) => {
    try {
      const response = await api.put(`/todos/${id}`, todoData);

      setTodos((current) =>
        current.map((todo) => (todo.id === id ? response.data.data : todo)),
      );
    } catch (error) {
      console.error("Failed to update todo:", error);

      throw error;
    }
  };

  // --------------------------------------------------
  // Move Todo (status change)
  // --------------------------------------------------

  const handleMove = async (id, status) => {
    const previous = todos;

    setTodos((current) => current.map((todo) => (todo.id === id ? { ...todo, status } : todo)));

    try {
      const response = await api.patch(`/todos/${id}/status`, { status });

      setTodos((current) =>
        current.map((todo) => (todo.id === id ? response.data.data : todo)),
      );
    } catch (error) {
      console.error("Failed to update todo status:", error);

      setTodos(previous);
    }
  };

  // --------------------------------------------------
  // Delete Todo
  // --------------------------------------------------

  const handleDelete = async (id) => {
    try {
      await api.delete(`/todos/${id}`);

      setTodos((current) => current.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  // --------------------------------------------------
  // Derived data
  // --------------------------------------------------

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

  // --------------------------------------------------
  // Render
  // --------------------------------------------------

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <Sidebar user={user} counts={counts} onLogout={logout} />

      <Box sx={{ flex: 1, p: 4, minWidth: 0 }}>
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
            <Typography variant="h4">Dashboard</Typography>

            <Typography color="text.secondary">Welcome back, {user?.name}</Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <TextField
              placeholder="Search todos..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              size="small"
              sx={{ width: 260, "& .MuiOutlinedInput-root": { borderRadius: 3, bgcolor: "background.paper" } }}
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

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setNewDialogOpen(true)}
              sx={{ borderRadius: 2, px: 2.5 }}
            >
              New Todo
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr" },
            gap: 2,
            mb: 3,
          }}
        >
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
          <TodoTable
            todos={filteredTodos}
            onMove={handleMove}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </Box>

      <NewTodoDialog
        open={newDialogOpen}
        onClose={() => setNewDialogOpen(false)}
        onTodoCreated={handleTodoCreated}
      />

      <EditTodoDialog
        open={editDialogOpen}
        todo={editingTodo}
        onClose={() => {
          setEditDialogOpen(false);
          setEditingTodo(null);
        }}
        onTodoUpdated={handleTodoUpdated}
      />
    </Box>
  );
};

export default Dashboard;
