import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">

      <div className="hero-content">

        <p className="small-title">
          WELCOME TO EVENTLY
        </p>

        <h1>
          Every Event Has
          <br />
          A <span>Story</span> To Tell.
        </h1>

        <p className="hero-description">
          Your experience matters to us. Explore our events,
          share your thoughts and help us make every
          experience more memorable.
        </p>

        <div className="hero-buttons">
          <Link to="/events" className="primary-btn">
            Explore Events →
          </Link>

          <Link to="/feedback" className="secondary-btn">
            Share Feedback
          </Link>
        </div>

      </div>

      <div className="hero-bottom">
        <div>
          <h3>Memorable</h3>
          <p>Experiences</p>
        </div>

        <div>
          <h3>Meaningful</h3>
          <p>Connections</p>
        </div>

        <div>
          <h3>Valuable</h3>
          <p>Feedback</p>
        </div>
      </div>

    </div>
  );
};

export default Home;