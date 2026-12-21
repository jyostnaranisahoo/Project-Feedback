
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

const {
  seedEvents,
} = require("./controllers/eventController");

dotenv.config();

const app = express();

// MIDDLEWARE
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
}));

app.use(express.json());

// API ROUTES
app.use("/api/events", require("./routes/eventRoutes"));

app.use("/api/feedback", require("./routes/feedbackRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("Evently API is Running Successfully");
});

// START SERVER
const startServer = async () => {
  try {
    await connectDB();

    await seedEvents();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
