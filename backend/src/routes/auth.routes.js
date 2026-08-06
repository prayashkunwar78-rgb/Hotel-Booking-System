const express = require("express");

const router = express.Router();

// =========================================
// Middleware
// =========================================
const protect = require("../middleware/auth.middleware");
const authorize = require("../middleware/authorize.middleware");

// =========================================
// Controllers
// =========================================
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
// Role-Based Authorization Demo Routes
// =========================================

// Admin Only
router.get(
  "/admin",
  protect,
  authorize("admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Admin",
      data: req.user,
    });
  }
);

// Hotel Owner Only
router.get(
  "/owner",
  protect,
  authorize("hotelOwner"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Hotel Owner",
      data: req.user,
    });
  }
);

// Customer Only
router.get(
  "/customer",
  protect,
  authorize("customer"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Customer",
      data: req.user,
    });
  }
);

// =========================================
// Export Router
// =========================================
module.exports = router;