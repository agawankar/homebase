const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const {
  getTodos,
  createTodo,
  updateTodo,
  setTodoStatus,
  deleteTodo,
} = require("../controllers/todoController");

const router = express.Router();

router.use(authMiddleware);

router.get("/", getTodos);
router.post("/", createTodo);
router.put("/:id", updateTodo);
router.patch("/:id/status", setTodoStatus);
router.delete("/:id", deleteTodo);

module.exports = router;
