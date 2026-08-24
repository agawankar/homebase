const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const {
  getFamily,
  createFamily,
  joinFamily,
  leaveFamily,
  addSharedExpense,
  deleteSharedExpense,
} = require("../controllers/familyController");

const router = express.Router();

router.use(authMiddleware);

router.get("/", getFamily);
router.post("/", createFamily);
router.post("/join", joinFamily);
router.post("/leave", leaveFamily);
router.post("/shared-expenses", addSharedExpense);
router.delete("/shared-expenses/:id", deleteSharedExpense);

module.exports = router;
