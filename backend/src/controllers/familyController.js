const crypto = require("crypto");
const prisma = require("../config/database");

const INVITE_CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I

const generateInviteCode = () => {
  let code = "";
  for (let i = 0; i < 6; i += 1) {
    code += INVITE_CODE_CHARS[crypto.randomInt(INVITE_CODE_CHARS.length)];
  }
  return code;
};

const createUniqueInviteCode = async () => {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = generateInviteCode();
    const existing = await prisma.family.findUnique({ where: { inviteCode: code } });
    if (!existing) {
      return code;
    }
  }
  throw new Error("Could not generate a unique invite code");
};

const serializeFamily = (family) => ({
  id: family.id,
  name: family.name,
  inviteCode: family.inviteCode,
  createdAt: family.createdAt,
  members: family.members.map((member) => ({
    id: member.id,
    role: member.role,
    joinedAt: member.joinedAt,
    userId: member.userId,
    name: member.user.name,
  })),
  sharedExpenses: family.sharedExpenses.map((expense) => ({
    id: expense.id,
    description: expense.description,
    amount: expense.amount,
    date: expense.date,
    createdById: expense.createdById,
    createdByName: expense.createdBy.name,
    createdAt: expense.createdAt,
  })),
});

const FAMILY_INCLUDE = {
  members: {
    include: { user: true },
    orderBy: { joinedAt: "asc" },
  },
  sharedExpenses: {
    include: { createdBy: true },
    orderBy: { date: "desc" },
  },
};

const getFamily = async (req, res) => {
  try {
    const membership = await prisma.familyMember.findUnique({
      where: { userId: req.user.id },
      include: { family: { include: FAMILY_INCLUDE } },
    });

    if (!membership) {
      return res.json({ success: true, data: { family: null } });
    }

    res.json({
      success: true,
      data: { family: serializeFamily(membership.family), role: membership.role },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch family",
    });
  }
};

const createFamily = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Family name is required",
      });
    }

    const existing = await prisma.familyMember.findUnique({ where: { userId: req.user.id } });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "You're already in a family",
      });
    }

    const inviteCode = await createUniqueInviteCode();

    const family = await prisma.$transaction(async (tx) => {
      const created = await tx.family.create({
        data: { name: name.trim(), inviteCode },
      });

      await tx.familyMember.create({
        data: { familyId: created.id, userId: req.user.id, role: "OWNER" },
      });

      return tx.family.findUnique({ where: { id: created.id }, include: FAMILY_INCLUDE });
    });

    res.status(201).json({
      success: true,
      data: { family: serializeFamily(family), role: "OWNER" },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create family",
    });
  }
};

const joinFamily = async (req, res) => {
  try {
    const { inviteCode } = req.body;

    if (!inviteCode || !inviteCode.trim()) {
      return res.status(400).json({
        success: false,
        message: "Invite code is required",
      });
    }

    const existing = await prisma.familyMember.findUnique({ where: { userId: req.user.id } });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "You're already in a family",
      });
    }

    const family = await prisma.family.findUnique({
      where: { inviteCode: inviteCode.trim().toUpperCase() },
    });

    if (!family) {
      return res.status(404).json({
        success: false,
        message: "Invalid invite code",
      });
    }

    await prisma.familyMember.create({
      data: { familyId: family.id, userId: req.user.id, role: "MEMBER" },
    });

    const full = await prisma.family.findUnique({ where: { id: family.id }, include: FAMILY_INCLUDE });

    res.status(201).json({
      success: true,
      data: { family: serializeFamily(full), role: "MEMBER" },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to join family",
    });
  }
};

const leaveFamily = async (req, res) => {
  try {
    const membership = await prisma.familyMember.findUnique({ where: { userId: req.user.id } });

    if (!membership) {
      return res.status(400).json({
        success: false,
        message: "You're not in a family",
      });
    }

    await prisma.$transaction(async (tx) => {
      await tx.familyMember.delete({ where: { id: membership.id } });

      const remaining = await tx.familyMember.findMany({
        where: { familyId: membership.familyId },
        orderBy: { joinedAt: "asc" },
      });

      if (remaining.length === 0) {
        await tx.family.delete({ where: { id: membership.familyId } });
        return;
      }

      if (membership.role === "OWNER" && !remaining.some((member) => member.role === "OWNER")) {
        await tx.familyMember.update({
          where: { id: remaining[0].id },
          data: { role: "OWNER" },
        });
      }
    });

    res.json({
      success: true,
      message: "Left family successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to leave family",
    });
  }
};

const addSharedExpense = async (req, res) => {
  try {
    const { description, amount, date } = req.body;

    if (!description || !amount || !date) {
      return res.status(400).json({
        success: false,
        message: "Description, amount and date are required",
      });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than zero",
      });
    }

    const membership = await prisma.familyMember.findUnique({ where: { userId: req.user.id } });

    if (!membership) {
      return res.status(400).json({
        success: false,
        message: "You're not in a family",
      });
    }

    const expense = await prisma.sharedExpense.create({
      data: {
        description: description.trim(),
        amount: Number(amount),
        date: new Date(date),
        familyId: membership.familyId,
        createdById: req.user.id,
      },
      include: { createdBy: true },
    });

    res.status(201).json({
      success: true,
      data: {
        id: expense.id,
        description: expense.description,
        amount: expense.amount,
        date: expense.date,
        createdById: expense.createdById,
        createdByName: expense.createdBy.name,
        createdAt: expense.createdAt,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to add shared expense",
    });
  }
};

const deleteSharedExpense = async (req, res) => {
  try {
    const expenseId = Number(req.params.id);

    const membership = await prisma.familyMember.findUnique({ where: { userId: req.user.id } });

    if (!membership) {
      return res.status(400).json({
        success: false,
        message: "You're not in a family",
      });
    }

    const existing = await prisma.sharedExpense.findFirst({
      where: { id: expenseId, familyId: membership.familyId },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Shared expense not found",
      });
    }

    if (existing.createdById !== req.user.id && membership.role !== "OWNER") {
      return res.status(403).json({
        success: false,
        message: "Only the creator or family owner can delete this expense",
      });
    }

    await prisma.sharedExpense.delete({ where: { id: expenseId } });

    res.json({
      success: true,
      message: "Shared expense deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to delete shared expense",
    });
  }
};

module.exports = {
  getFamily,
  createFamily,
  joinFamily,
  leaveFamily,
  addSharedExpense,
  deleteSharedExpense,
};
