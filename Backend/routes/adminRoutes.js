
const express = require("express");
const router = express.Router();

const { adminLogin } = require("../controllers/adminController");

const {
  addEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/adminEventController");

const { getDashboardStats } = require("../controllers/dashboardController");

const { getFeedback } = require("../controllers/feedbackController");

const adminAuth = require("../middleware/adminAuth");

// LOGIN
router.post("/login", adminLogin);

// PROTECTED ROUTES
router.get("/dashboard", adminAuth, getDashboardStats);

router.get("/feedback", adminAuth, getFeedback);

router.post("/events", adminAuth, addEvent);

router.put("/events/:id", adminAuth, updateEvent);

router.delete("/events/:id", adminAuth, deleteEvent);

module.exports = router;
