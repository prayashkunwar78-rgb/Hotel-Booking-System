const express = require("express");

const router = express.Router();

// Middleware
const protect = require("../middleware/auth.middleware");

// Controllers
const {
  registerUser,
  loginUser,
  getMe,
} = require("../controllers/auth.controller");

// =========================================
// Public Routes
// =========================================

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// =========================================
// Protected Routes
// =========================================

// Get Logged In User Profile
router.get("/me", protect, getMe);

// =========================================
// Export Router
// =========================================
module.exports = router;