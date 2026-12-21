
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:5000/api";

const Events = () => {
  const [eventList, setEventList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(`${API_URL}/events`);

        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }

        const data = await response.json();

        setEventList(data.events);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return <h2>Loading Events...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="events">

      <div className="page-heading">
        <p className="small-title">
          DISCOVER & EXPERIENCE
        </p>

        <h1>Explore Our Events</h1>

        <p>
          Discover exciting events and be a part
          of unforgettable experiences.
        </p>
      </div>

      <div className="event-container">

        {eventList.map((event) => (

          <div className="event-card" key={event._id}>

            <div className="event-icon">
              {event.icon}
            </div>

            <span className="event-category">
              {event.category}
            </span>

            <h2>{event.name}</h2>

            <p>📅 {event.date}</p>

            <p>📍 {event.location}</p>

            <Link
              to={`/feedback?event=${event._id}`}
              className="event-btn"
            >
              Give Feedback →
            </Link>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Events;
