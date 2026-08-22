const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  register,
  login,
  guestLogin,
  resetPassword,
  changePassword,
} = require("../controllers/authController");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/guest", guestLogin);
router.post("/reset-password", resetPassword);
router.post("/change-password", authMiddleware, changePassword);

module.exports = router;
