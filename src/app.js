const express = require("express");

const authRoutes = require("./routes/auth.routes");

const app = express();

// Middleware
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Backend API is Running...");
});

// Authentication Routes
app.use("/api/auth", authRoutes);

// Export App
module.exports = app;