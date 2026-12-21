
const Feedback = require("../models/Feedback");
const Event = require("../models/Event");

// CREATE FEEDBACK
const createFeedback = async (req, res) => {
  try {
    const { name, event, rating, message } = req.body;

    if (!name || !event || !rating || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (!["Excellent", "Good", "Average", "Poor"].includes(rating)) {
      return res.status(400).json({
        success: false,
        message: "Invalid rating",
      });
    }

    if (
      typeof name !== "string" ||
      typeof message !== "string" ||
      name.trim().length > 100 ||
      message.trim().length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid name or message",
      });
    }

    const selectedEvent = await Event.findById(event);

    if (!selectedEvent) {
      return res.status(404).json({
        success: false,
        message: "Selected event not found",
      });
    }

    const newFeedback = await Feedback.create({
      name: name.trim(),
      event: selectedEvent._id,
      rating,
      message: message.trim(),
    });

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully",
      feedback: newFeedback,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL FEEDBACK
const getFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find()
      .populate("event", "name date location")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      feedback,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createFeedback,
  getFeedback,
};
