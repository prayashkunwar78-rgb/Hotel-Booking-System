const express = require("express");

const app = express();

// =========================================
// Routes
// =========================================
const authRoutes = require("./routes/auth.routes");

// =========================================
// Global Error Handler
// =========================================
const errorHandler = require("./middleware/errorMiddleware");

// =========================================
// Middlewares
// =========================================
app.use(express.json());

// =========================================
// Test Route
// =========================================
app.get("/", (req, res) => {
  res.status(200).send("Backend API is Running...");
});

// =========================================
// API Routes
// =========================================
app.use("/api/auth", authRoutes);

// =========================================
// Global Error Handler (Always Last)
// =========================================
app.use(errorHandler);

// =========================================
// Export App
// =========================================
module.exports = app;