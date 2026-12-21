
import React, { useEffect, useState, useCallback } from "react";
import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
} from "react-router-dom";
import "./Admin.css";

const API = `${import.meta.env.VITE_API_URL}/admin`;
const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [stats, setStats] = useState({
    totalEvents: 0,
    totalFeedback: 0,
    averageRating: 0,
  });

  const [recentFeedback, setRecentFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = sessionStorage.getItem("adminToken");

  const fetchDashboard = useCallback(async () => {
    try {
      const response = await fetch(`${API}/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setStats(data.stats);
      setRecentFeedback(data.recentFeedback);

    } catch (error) {
      sessionStorage.removeItem("adminToken");
      navigate("/admin", { replace: true });
    } finally {
      setLoading(false);
    }
  }, [token, navigate]);

  useEffect(() => {
    if (!token) {
      navigate("/admin", { replace: true });
      return;
    }

    fetchDashboard();
  }, [token, fetchDashboard, navigate]);

  const logout = () => {
    sessionStorage.removeItem("adminToken");
    navigate("/admin", { replace: true });
  };

  const isOverview = location.pathname === "/admin/dashboard";

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Preparing your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <div className="brand-icon">E</div>

          <div>
            <h2>evently<span>.</span></h2>
            <p>ADMIN PANEL</p>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>

          <NavLink
            to="/admin/dashboard"
            end
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="nav-icon">▦</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/dashboard/events"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="nav-icon">◈</span>
            Manage Events
          </NavLink>

          <NavLink
            to="/admin/dashboard/feedback"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="nav-icon">✉</span>
            Feedback
          </NavLink>
        </div>

        <div className="sidebar-bottom">

          <div className="admin-profile">
            <div className="profile-avatar">A</div>

            <div>
              <h4>Administrator</h4>
              <p>Super Admin</p>
            </div>
          </div>

          <button className="sidebar-logout" onClick={logout}>
            <span>↪</span>
            Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="admin-main">

        {/* HEADER */}

        <header className="admin-header">

          <div>
            <p className="header-subtitle">OVERVIEW / EVENTLY</p>

            <h1>
              {isOverview ? "Dashboard Overview" : "Manage Workspace"}
            </h1>

            <p className="header-description">
              Welcome back! Here's what's happening with your events.
            </p>
          </div>

          <div className="header-actions">

            <button
              className="refresh-btn"
              onClick={fetchDashboard}
              title="Refresh dashboard"
            >
              ↻
            </button>

            <div className="header-admin">
              <div className="header-avatar">A</div>
              <div>
                <h4>Admin</h4>
                <span>Online</span>
              </div>
            </div>

          </div>

        </header>

        {/* STATISTICS */}

        <section className="admin-stats">

          <div className="stat-card stat-purple">
            <div className="stat-top">
              <div className="stat-icon">◈</div>
              <span className="stat-tag">EVENTS</span>
            </div>

            <p>Total Events</p>
            <h2>{stats.totalEvents}</h2>

            <div className="stat-footer">
              <span>↗</span> Events in your platform
            </div>
          </div>

          <div className="stat-card stat-blue">
            <div className="stat-top">
              <div className="stat-icon">✉</div>
              <span className="stat-tag">FEEDBACK</span>
            </div>

            <p>Total Feedback</p>
            <h2>{stats.totalFeedback}</h2>

            <div className="stat-footer">
              <span>↗</span> User responses received
            </div>
          </div>

          <div className="stat-card stat-orange">
            <div className="stat-top">
              <div className="stat-icon">★</div>
              <span className="stat-tag">RATING</span>
            </div>

            <p>Average Rating</p>
            <h2>{Number(stats.averageRating).toFixed(1)}<small>/5</small></h2>

            <div className="stat-footer">
              <span>★</span> Overall event experience
            </div>
          </div>

        </section>

        {/* CHILD ROUTES */}

        <Outlet />

        {/* RECENT FEEDBACK - SHOW ONLY ON OVERVIEW */}

        {isOverview && (
          <section className="recent-feedback">

            <div className="section-heading">
              <div>
                <p className="section-eyebrow">USER EXPERIENCE</p>
                <h2>Recent Feedback</h2>
                <p>Latest responses from your event attendees.</p>
              </div>

              <NavLink to="/admin/dashboard/feedback">
                View All →
              </NavLink>
            </div>

            <div className="feedback-table">

              <div className="feedback-table-header">
                <span>USER</span>
                <span>EVENT</span>
                <span>MESSAGE</span>
                <span>RATING</span>
              </div>

              {recentFeedback.length === 0 ? (
                <div className="empty-feedback">
                  <span>✉</span>
                  <h3>No feedback yet</h3>
                  <p>Feedback from your users will appear here.</p>
                </div>
              ) : (

                recentFeedback.map((item) => (

                  <div className="feedback-row" key={item._id}>

                    <div className="feedback-user">
                      <div className="user-avatar">
                        {item.name?.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <h4>{item.name}</h4>
                        <small>
                          {new Date(item.createdAt).toLocaleDateString()}
                        </small>
                      </div>
                    </div>

                    <div className="feedback-event">
                      {item.event?.name || "Event unavailable"}
                    </div>

                    <div className="feedback-message">
                      {item.message}
                    </div>

                    <div>
                      <span className={`rating-badge ${item.rating?.toLowerCase()}`}>
                        ★ {item.rating}
                      </span>
                    </div>

                  </div>

                ))
              )}

            </div>

          </section>
        )}

        <footer className="admin-footer">
          <p>© 2026 Evently Admin Panel. All rights reserved.</p>
          <p>Made with care for better experiences.</p>
        </footer>

      </main>

    </div>
  );
};

export default AdminDashboard;
