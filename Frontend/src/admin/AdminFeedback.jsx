
import React, { useEffect, useMemo, useState } from "react";

const API = `${import.meta.env.VITE_API_URL}/admin/feedback`;
const AdminFeedback = () => {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterRating, setFilterRating] = useState("All");

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        setLoading(true);

        const response = await fetch(API, {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("adminToken")}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch feedback");
        }

        setFeedback(data.feedback || []);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

  // RATING VALUE
  const getRatingValue = (rating) => {
    const values = {
      Excellent: 5,
      Good: 4,
      Average: 3,
      Poor: 2,
    };

    return values[rating] || 0;
  };

  // STATISTICS
  const averageRating = useMemo(() => {
    if (!feedback.length) return "0.0";

    const total = feedback.reduce(
      (sum, item) => sum + getRatingValue(item.rating),
      0
    );

    return (total / feedback.length).toFixed(1);
  }, [feedback]);

  const excellentCount = feedback.filter(
    (item) => item.rating === "Excellent"
  ).length;

  const goodCount = feedback.filter(
    (item) => item.rating === "Good"
  ).length;

  // FILTER FEEDBACK
  const filteredFeedback = feedback.filter((item) => {
    const matchesSearch = (
      `${item.name} ${item.event?.name || ""} ${item.message}`
    )
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesRating =
      filterRating === "All" || item.rating === filterRating;

    return matchesSearch && matchesRating;
  });

  // RATING CLASS
  const getRatingClass = (rating) => {
    switch (rating) {
      case "Excellent":
        return "rating-excellent";

      case "Good":
        return "rating-good";

      case "Average":
        return "rating-average";

      case "Poor":
        return "rating-poor";

      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className="feedback-loading">
        <div className="feedback-spinner"></div>
        <p>Loading customer feedback...</p>
      </div>
    );
  }

  return (
    <div className="manage-feedback">

      {/* PAGE HEADER */}

      <div className="feedback-page-heading">

        <div>
          <p className="feedback-eyebrow">CUSTOMER EXPERIENCE</p>

          <h2>Customer Feedback</h2>

          <p>
            Discover what people think about your events.
            Every opinion helps you improve.
          </p>
        </div>

        <div className="feedback-total-box">
          <div className="feedback-total-icon">✉</div>

          <div>
            <h3>{feedback.length}</h3>
            <p>Total Responses</p>
          </div>
        </div>

      </div>

      {/* ERROR */}

      {error && (
        <div className="feedback-error">
          <span>!</span>
          {error}
        </div>
      )}

      {/* STATISTICS */}

      <div className="feedback-stats">

        <div className="feedback-stat-card">
          <div className="feedback-stat-icon purple">✉</div>

          <div>
            <p>Total Feedback</p>
            <h2>{feedback.length}</h2>
            <small>All user responses</small>
          </div>
        </div>

        <div className="feedback-stat-card">
          <div className="feedback-stat-icon orange">★</div>

          <div>
            <p>Average Rating</p>
            <h2>{averageRating}<span>/5</span></h2>
            <small>Overall experience</small>
          </div>
        </div>

        <div className="feedback-stat-card">
          <div className="feedback-stat-icon green">✓</div>

          <div>
            <p>Excellent Reviews</p>
            <h2>{excellentCount}</h2>
            <small>5-star experiences</small>
          </div>
        </div>

        <div className="feedback-stat-card">
          <div className="feedback-stat-icon blue">↗</div>

          <div>
            <p>Good Reviews</p>
            <h2>{goodCount}</h2>
            <small>Positive experiences</small>
          </div>
        </div>

      </div>

      {/* FEEDBACK LIST */}

      <section className="feedback-content">

        <div className="feedback-content-header">

          <div>
            <h3>All Reviews</h3>
            <p>Read and explore customer experiences.</p>
          </div>

          <div className="feedback-filters">

            <div className="feedback-search">
              <span>⌕</span>

              <input
                type="text"
                placeholder="Search feedback..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filterRating}
              onChange={(e) => setFilterRating(e.target.value)}
            >
              <option value="All">All Ratings</option>
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Average">Average</option>
              <option value="Poor">Poor</option>
            </select>

          </div>

        </div>

        {filteredFeedback.length === 0 ? (

          <div className="feedback-empty">
            <div>✉</div>

            <h3>
              {feedback.length === 0
                ? "No Feedback Yet"
                : "No Matching Feedback"}
            </h3>

            <p>
              {feedback.length === 0
                ? "Customer feedback will appear here once users submit their reviews."
                : "Try changing your search or rating filter."}
            </p>
          </div>

        ) : (

          <div className="premium-feedback-grid">

            {filteredFeedback.map((item) => (

              <div className="premium-feedback-card" key={item._id}>

                {/* TOP */}

                <div className="premium-feedback-top">

                  <div className="feedback-customer">

                    <div className="customer-avatar">
                      {item.name?.charAt(0).toUpperCase() || "U"}
                    </div>

                    <div>
                      <h4>{item.name}</h4>

                      <small>
                        {new Date(item.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </small>
                    </div>

                  </div>

                  <span className={`feedback-rating ${getRatingClass(item.rating)}`}>
                    ★ {item.rating}
                  </span>

                </div>

                {/* EVENT */}

                <div className="feedback-event-info">
                  <span>◈</span>
                  {item.event?.name || "Event unavailable"}
                </div>

                {/* MESSAGE */}

                <div className="feedback-message-box">

                  <span className="quote-icon">“</span>

                  <p>{item.message}</p>

                </div>

                {/* FOOTER */}

                <div className="premium-feedback-footer">

                  <span>USER REVIEW</span>

                  <div className="feedback-stars">
                    {"★".repeat(getRatingValue(item.rating))}
                    <span>
                      {"☆".repeat(5 - getRatingValue(item.rating))}
                    </span>
                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

      <div className="feedback-page-footer">
        © 2026 Evently. Creating better experiences together.
      </div>

    </div>
  );
};

export default AdminFeedback;
