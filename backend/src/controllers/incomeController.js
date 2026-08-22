const prisma = require("../config/database");
const { getMonthRange } = require("../utils/month");

const getIncomes = async (req, res) => {
  try {
    const { start, end } = getMonthRange(req.query.month);

    const incomes = await prisma.income.findMany({
      where: {
        userId: req.user.id,
        date: {
          gte: start,
          lt: end,
        },
      },
      orderBy: {
        date: "desc",
      },
    });

    res.json({
      success: true,
      data: incomes,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch incomes",
    });
  }
};

const createIncome = async (req, res) => {
  try {
    const { source, amount, date } = req.body;

    if (!source || !amount || !date) {
      return res.status(400).json({
        success: false,
        message: "Source, amount and date are required",
      });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than zero",
      });
    }

    const income = await prisma.income.create({
      data: {
        source,
        amount: Number(amount),
        date: new Date(date),
        userId: req.user.id,
      },
    });

    res.status(201).json({
      success: true,
      data: income,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create income",
    });
  }
};

const updateIncome = async (req, res) => {
  try {
    const incomeId = Number(req.params.id);

    const existing = await prisma.income.findFirst({
      where: {
        id: incomeId,
        userId: req.user.id,
      },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Income not found",
      });
    }

    const { source, amount, date } = req.body;

    const income = await prisma.income.update({
      where: {
        id: incomeId,
      },
      data: {
        source,
        amount: amount !== undefined ? Number(amount) : undefined,
        date: date ? new Date(date) : undefined,
      },
    });

    res.json({
      success: true,
      data: income,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to update income",
    });
  }
};

const deleteIncome = async (req, res) => {
  try {
    const incomeId = Number(req.params.id);

    const existing = await prisma.income.findFirst({
      where: {
        id: incomeId,
        userId: req.user.id,
      },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Income not found",
      });
    }

    await prisma.income.delete({
      where: {
        id: incomeId,
      },
    });

    res.json({
      success: true,
      message: "Income deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete income",
    });
  }
};

module.exports = {
  getIncomes,
  createIncome,
  updateIncome,
  deleteIncome,
};
