
import React from "react";
import { Link, useLocation } from "react-router-dom";

const Nav = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span>EVENT</span>LY.
      </Link>

      <div className="nav-links">
        <Link
          to="/"
          className={location.pathname === "/" ? "active" : ""}
        >
          Home
        </Link>

        <Link
          to="/events"
          className={location.pathname === "/events" ? "active" : ""}
        >
          Events
        </Link>

        <Link
          to="/feedback"
          className={location.pathname === "/feedback" ? "active" : ""}
        >
          Feedback
        </Link>
      </div>

      <div className="nav-actions">
        <Link to="/admin" className="admin-nav-btn">
          Admin Login
        </Link>

        <Link to="/feedback" className="nav-btn">
          Give Feedback
        </Link>
      </div>
    </nav>
  );
};

export default Nav;
