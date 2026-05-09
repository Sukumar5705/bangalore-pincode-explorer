const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const pincodeRoutes = require("./routes/pincodeRoutes");
const { errorHandler, notFound } = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());
app.use(morgan("dev"));

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "🏙️ Bangalore Pincode Explorer API",
    version: "1.0.0",
    endpoints: {
      byPincode: "GET /api/pincode/:pincode",
      byArea: "GET /api/area/:name",
      suggestions: "GET /api/suggestions?q=query",
      all: "GET /api/all?page=1&limit=20",
    },
  });
});

// Routes
app.use("/api", pincodeRoutes);

// 404 + Error handlers
app.use(notFound);
app.use(errorHandler);

module.exports = app;
