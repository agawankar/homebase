import { useState } from "react";

import { Box, Button, MenuItem, TextField } from "@mui/material";

const TodoForm = ({ onTodoCreated }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "MEDIUM",
    dueDate: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      return;
    }

    setLoading(true);

    try {
      await onTodoCreated({
        title: form.title,
        description: form.description || null,
        priority: form.priority,
        dueDate: form.dueDate || null,
      });

      setForm({
        title: "",
        description: "",
        priority: "MEDIUM",
        dueDate: "",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        py: 1,
      }}
    >
      <TextField
        label="Todo title"
        name="title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <TextField
        label="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
        multiline
        rows={3}
      />

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        <TextField
          select
          label="Priority"
          name="priority"
          value={form.priority}
          onChange={handleChange}
          sx={{ flex: 1, minWidth: 160 }}
        >
          <MenuItem value="LOW">Low</MenuItem>
          <MenuItem value="MEDIUM">Medium</MenuItem>
          <MenuItem value="HIGH">High</MenuItem>
        </TextField>

        <TextField
          label="Due date"
          name="dueDate"
          type="date"
          value={form.dueDate}
          onChange={handleChange}
          sx={{ flex: 1, minWidth: 160 }}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />
      </Box>

      <Button
        type="submit"
        variant="contained"
        disabled={loading}
        sx={{ borderRadius: 2, py: 1.2, fontWeight: 600 }}
      >
        {loading ? "Adding..." : "Add Todo"}
      </Button>
    </Box>
  );
};

export default TodoForm;
