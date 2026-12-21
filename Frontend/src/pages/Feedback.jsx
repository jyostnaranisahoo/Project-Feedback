
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

const Feedback = () => {

  const [searchParams] = useSearchParams();

  const [name, setName] = useState("");
  const [event, setEvent] = useState("");
  const [rating, setRating] = useState("");
  const [message, setMessage] = useState("");

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  // FETCH EVENTS
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);

        const response = await fetch(`${API_URL}/events`);

        if (!response.ok) {
          throw new Error("Unable to load events");
        }

        const data = await response.json();

        setEvents(data.events);

        const selectedEvent = searchParams.get("event");

        if (
          selectedEvent &&
          data.events.some((item) => item._id === selectedEvent)
        ) {
          setEvent(selectedEvent);
        }

      } catch (error) {
        setStatus(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [searchParams]);

  // SUBMIT FEEDBACK
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setStatus("");

      const response = await fetch(`${API_URL}/feedback`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          event,
          rating,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Feedback submission failed");
      }

      setStatus("Thank you! Your feedback has been submitted.");

      setName("");
      setEvent("");
      setRating("");
      setMessage("");

    } catch (error) {
      setStatus(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="feedback">

      <div className="page-heading">

        <p className="small-title">
          YOUR VOICE MATTERS
        </p>

        <h1>Share Your Experience</h1>

        <p>
          We would love to hear your thoughts.
          Help us improve our future events.
        </p>

      </div>

      <form onSubmit={handleSubmit}>

        <h2>Feedback Form</h2>

        <p className="form-subtitle">
          Please fill in the details below.
        </p>

        <label>Your Name</label>

        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          required
        />

        <label>Select Event</label>

        <select
          value={event}
          onChange={(e) => setEvent(e.target.value)}
          required
          disabled={loading}
        >
          <option value="">
            {loading ? "Loading events..." : "Choose an event"}
          </option>

          {events.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}

        </select>

        <label>How was your experience?</label>

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
        >
          <option value="">Select your rating</option>

          <option value="Excellent">
            Excellent ⭐⭐⭐⭐⭐
          </option>

          <option value="Good">
            Good ⭐⭐⭐⭐
          </option>

          <option value="Average">
            Average ⭐⭐⭐
          </option>

          <option value="Poor">
            Poor ⭐⭐
          </option>

        </select>

        <label>Your Message</label>

        <textarea
          placeholder="Write your valuable feedback here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={2000}
          required
        />

        <button type="submit" disabled={submitting || loading}>
          {submitting ? "Submitting..." : "Submit Feedback →"}
        </button>

        {status && (
          <p className="privacy-text" role="status">
            {status}
          </p>
        )}

        <p className="privacy-text">
          Thank you for helping us create better events.
        </p>

      </form>

    </div>
  );
};

export default Feedback;
