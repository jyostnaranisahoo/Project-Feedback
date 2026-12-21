
import React, { useEffect, useState } from "react";

const API = `${import.meta.env.VITE_API_URL}/admin`;
const EVENTS_API = `${import.meta.env.VITE_API_URL}/events`;

const emptyForm = {
  name: "",
  date: "",
  location: "",
  category: "",
  icon: "🎉",
};

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");

  const token = sessionStorage.getItem("adminToken");

  // FETCH EVENTS
  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(EVENTS_API);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch events");
      }

      setEvents(data.events || []);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // RESET FORM
  const resetForm = () => {
    setForm(emptyForm);
    setEditId(null);
  };

  // ADD / UPDATE EVENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        editId
          ? `${API}/events/${editId}`
          : `${API}/events`,
        {
          method: editId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      setSuccess(data.message);

      resetForm();
      await fetchEvents();

    } catch (error) {
      setError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  // EDIT EVENT
  const handleEdit = (event) => {
    setEditId(event._id);

    setForm({
      name: event.name,
      date: event.date,
      location: event.location,
      category: event.category,
      icon: event.icon || "🎉",
    });

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DELETE EVENT
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    try {
      setError("");
      setSuccess("");

      const response = await fetch(`${API}/events/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete event");
      }

      setSuccess(data.message);

      if (editId === id) resetForm();

      await fetchEvents();

    } catch (error) {
      setError(error.message);
    }
  };

  // SEARCH EVENTS
  const filteredEvents = events.filter((event) =>
    `${event.name} ${event.category} ${event.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="manage-events">

      {/* PAGE TITLE */}

      <div className="events-page-heading">

        <div>
          <p className="events-eyebrow">EVENT MANAGEMENT</p>

          <h2>Manage Events</h2>

          <p>
            Create, organize and manage all your upcoming events.
          </p>
        </div>

        <div className="total-event-box">
          <span>◈</span>

          <div>
            <h3>{events.length}</h3>
            <p>Total Events</p>
          </div>
        </div>

      </div>

      {/* NOTIFICATIONS */}

      {success && (
        <div className="event-alert success-alert">
          <span>✓</span>
          {success}
          <button onClick={() => setSuccess("")}>×</button>
        </div>
      )}

      {error && (
        <div className="event-alert error-alert">
          <span>!</span>
          {error}
          <button onClick={() => setError("")}>×</button>
        </div>
      )}

      {/* ADD EVENT FORM */}

      <section className="event-form-section">

        <div className="form-heading">

          <div className="form-heading-icon">
            {editId ? "✎" : "+"}
          </div>

          <div>
            <h3>{editId ? "Update Event" : "Create New Event"}</h3>

            <p>
              {editId
                ? "Update your event information below."
                : "Fill in the details to publish a new event."}
            </p>
          </div>

        </div>

        <form onSubmit={handleSubmit} className="event-form">

          <div className="event-input-group">
            <label>Event Name *</label>

            <input
              name="name"
              placeholder="Enter event name"
              value={form.name}
              onChange={handleChange}
              maxLength={100}
              required
            />
          </div>

          <div className="event-input-group">
            <label>Event Date *</label>

            <input
              name="date"
              placeholder="20 December 2026"
              value={form.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="event-input-group">
            <label>Event Location *</label>

            <input
              name="location"
              placeholder="Enter event location"
              value={form.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="event-input-group">
            <label>Event Category *</label>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              <option value="CULTURAL EVENT">Cultural Event</option>
              <option value="TECHNICAL EVENT">Technical Event</option>
              <option value="ENTERTAINMENT">Entertainment</option>
              <option value="SPORTS EVENT">Sports Event</option>
              <option value="EDUCATIONAL EVENT">Educational Event</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div className="event-input-group icon-input">
            <label>Event Icon / Emoji</label>

            <input
              name="icon"
              placeholder="🎉"
              value={form.icon}
              onChange={handleChange}
            />
          </div>

          <div className="event-form-actions">

            {editId && (
              <button
                type="button"
                className="cancel-event-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}

            <button
              type="submit"
              className="save-event-btn"
              disabled={submitting}
            >
              {submitting
                ? "Saving..."
                : editId
                  ? "✓ Update Event"
                  : "+ Create Event"}
            </button>

          </div>

        </form>

      </section>

      {/* EVENT LIST */}

      <section className="all-events-section">

        <div className="all-events-heading">

          <div>
            <h3>All Events</h3>
            <p>Manage all your published events.</p>
          </div>

          <div className="event-search">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

        </div>

        {loading ? (

          <div className="events-loading">
            <div className="event-spinner"></div>
            <p>Loading events...</p>
          </div>

        ) : filteredEvents.length === 0 ? (

          <div className="events-empty">
            <span>◈</span>
            <h3>No Events Found</h3>
            <p>
              {search
                ? "Try another search keyword."
                : "Create your first event using the form above."}
            </p>
          </div>

        ) : (

          <div className="premium-event-grid">

            {filteredEvents.map((event) => (

              <div className="premium-event-card" key={event._id}>

                <div className="premium-event-top">

                  <div className="premium-event-icon">
                    {event.icon || "🎉"}
                  </div>

                  <span className="event-status">
                    Active
                  </span>

                </div>

                <span className="premium-event-category">
                  {event.category}
                </span>

                <h3>{event.name}</h3>

                <div className="premium-event-details">

                  <p>
                    <span>▦</span>
                    {event.date}
                  </p>

                  <p>
                    <span>⌖</span>
                    {event.location}
                  </p>

                </div>

                <div className="premium-event-actions">

                  <button
                    className="edit-event-btn"
                    onClick={() => handleEdit(event)}
                  >
                    ✎ Edit
                  </button>

                  <button
                    className="delete-event-btn"
                    onClick={() => handleDelete(event._id)}
                  >
                    ♲ Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
};

export default AdminEvents;
