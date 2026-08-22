const prisma = require("../config/database");

const STATUSES = ["TODO", "IN_PROGRESS", "DONE"];

const getTodos = async (req, res) => {
  try {
    const todos = await prisma.todo.findMany({
      where: {
        userId: req.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json({
      success: true,
      data: todos,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch todos",
    });
  }
};

const createTodo = async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    const todo = await prisma.todo.create({
      data: {
        title,
        description,
        priority: priority || "MEDIUM",
        dueDate: dueDate ? new Date(dueDate) : null,
        userId: req.user.id,
      },
    });

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: todo,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create todo",
    });
  }
};

const updateTodo = async (req, res) => {
  try {
    const todoId = Number(req.params.id);

    const existingTodo = await prisma.todo.findFirst({
      where: {
        id: todoId,
        userId: req.user.id,
      },
    });

    if (!existingTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    const { title, description, priority, dueDate, status } = req.body;

    if (status && !STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const todo = await prisma.todo.update({
      where: {
        id: todoId,
      },
      data: {
        title,
        description,
        priority,
        dueDate: dueDate ? new Date(dueDate) : null,
        ...(status && { status }),
      },
    });

    res.json({
      success: true,
      message: "Todo updated successfully",
      data: todo,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update todo",
    });
  }
};

const setTodoStatus = async (req, res) => {
  try {
    const todoId = Number(req.params.id);
    const { status } = req.body;

    if (!STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const existingTodo = await prisma.todo.findFirst({
      where: {
        id: todoId,
        userId: req.user.id,
      },
    });

    if (!existingTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    const todo = await prisma.todo.update({
      where: {
        id: todoId,
      },
      data: {
        status,
      },
    });

    res.json({
      success: true,
      data: todo,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update todo status",
    });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const todoId = Number(req.params.id);

    const existingTodo = await prisma.todo.findFirst({
      where: {
        id: todoId,
        userId: req.user.id,
      },
    });

    if (!existingTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    await prisma.todo.delete({
      where: {
        id: todoId,
      },
    });

    res.json({
      success: true,
      message: "Todo deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete todo",
    });
  }
};

module.exports = {
  getTodos,
  createTodo,
  updateTodo,
  setTodoStatus,
  deleteTodo,
};
