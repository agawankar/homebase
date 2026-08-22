const prisma = require("../config/database");
const { getMonthRange } = require("../utils/month");

const getExpenses = async (req, res) => {
  try {
    const { start, end } = getMonthRange(req.query.month);

    const expenses = await prisma.expense.findMany({
      where: {
        userId: req.user.id,
        date: {
          gte: start,
          lt: end,
        },
      },
      include: {
        category: true,
      },
      orderBy: {
        date: "desc",
      },
    });

    res.json({
      success: true,
      data: expenses,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch expenses",
    });
  }
};

const createExpense = async (req, res) => {
  try {
    const { note, amount, date, categoryId } = req.body;

    if (!amount || !date || !categoryId) {
      return res.status(400).json({
        success: false,
        message: "Amount, date and category are required",
      });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than zero",
      });
    }

    const category = await prisma.category.findFirst({
      where: {
        id: Number(categoryId),
        userId: req.user.id,
      },
    });

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Invalid category",
      });
    }

    const expense = await prisma.expense.create({
      data: {
        note: note || null,
        amount: Number(amount),
        date: new Date(date),
        categoryId: category.id,
        userId: req.user.id,
      },
      include: {
        category: true,
      },
    });

    res.status(201).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create expense",
    });
  }
};

const updateExpense = async (req, res) => {
  try {
    const expenseId = Number(req.params.id);

    const existing = await prisma.expense.findFirst({
      where: {
        id: expenseId,
        userId: req.user.id,
      },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    const { note, amount, date, categoryId } = req.body;

    if (categoryId) {
      const category = await prisma.category.findFirst({
        where: {
          id: Number(categoryId),
          userId: req.user.id,
        },
      });

      if (!category) {
        return res.status(400).json({
          success: false,
          message: "Invalid category",
        });
      }
    }

    const expense = await prisma.expense.update({
      where: {
        id: expenseId,
      },
      data: {
        note: note !== undefined ? note || null : undefined,
        amount: amount !== undefined ? Number(amount) : undefined,
        date: date ? new Date(date) : undefined,
        categoryId: categoryId ? Number(categoryId) : undefined,
      },
      include: {
        category: true,
      },
    });

    res.json({
      success: true,
      data: expense,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update expense",
    });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const expenseId = Number(req.params.id);

    const existing = await prisma.expense.findFirst({
      where: {
        id: expenseId,
        userId: req.user.id,
      },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    await prisma.expense.delete({
      where: {
        id: expenseId,
      },
    });

    res.json({
      success: true,
      message: "Expense deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete expense",
    });
  }
};

module.exports = {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
};
