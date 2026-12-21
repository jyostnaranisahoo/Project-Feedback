
const Event = require("../models/Event");

const initialEvents = [
  {
    name: "Annual College Fest",
    date: "20 December 2026",
    location: "College Auditorium",
    category: "CULTURAL EVENT",
    icon: "🎭",
  },
  {
    name: "Technical Workshop",
    date: "22 December 2026",
    location: "Computer Lab",
    category: "TECHNICAL EVENT",
    icon: "💻",
  },
  {
    name: "Cultural Program",
    date: "25 December 2026",
    location: "College Ground",
    category: "ENTERTAINMENT",
    icon: "🎤",
  },
];

const seedEvents = async () => {
  for (const event of initialEvents) {
    await Event.updateOne(
      { name: event.name },
      { $setOnInsert: event },
      { upsert: true }
    );
  }

  console.log("Initial Events Added");
};

// GET ALL EVENTS
const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE EVENT
const getSingleEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.status(200).json({
      success: true,
      event,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid event ID",
    });
  }
};

module.exports = {
  seedEvents,
  getEvents,
  getSingleEvent,
};
