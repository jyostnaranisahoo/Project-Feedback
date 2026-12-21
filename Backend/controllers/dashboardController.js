
const Event = require("../models/Event");
const Feedback = require("../models/Feedback");

const getDashboardStats = async (req, res) => {
  try {
    const totalEvents = await Event.countDocuments();

    const totalFeedback = await Feedback.countDocuments();

    const ratings = await Feedback.aggregate([
      {
        $group: {
          _id: null,
          averageRating: {
            $avg: {
              $switch: {
                branches: [
                  { case: { $eq: ["$rating", "Excellent"] }, then: 5 },
                  { case: { $eq: ["$rating", "Good"] }, then: 4 },
                  { case: { $eq: ["$rating", "Average"] }, then: 3 },
                  { case: { $eq: ["$rating", "Poor"] }, then: 2 },
                ],
                default: 0,
              },
            },
          },
        },
      },
    ]);

    const averageRating = ratings.length
      ? Number(ratings[0].averageRating.toFixed(1))
      : 0;

    const recentFeedback = await Feedback.find()
      .populate("event", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      stats: {
        totalEvents,
        totalFeedback,
        averageRating,
      },
      recentFeedback,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getDashboardStats };
