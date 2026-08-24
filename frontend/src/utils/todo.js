export const PRIORITY_ORDER = { LOW: 0, MEDIUM: 1, HIGH: 2 };
export const STATUS_ORDER = { TODO: 0, IN_PROGRESS: 1, DONE: 2 };

export const isOverdue = (todo) =>
  Boolean(
    todo.dueDate &&
      todo.status !== "DONE" &&
      new Date(todo.dueDate) < new Date(new Date().toDateString()),
  );
