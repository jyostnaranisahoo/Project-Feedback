
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Events from "./pages/Events";
import Feedback from "./pages/Feedback";
import Nav from "./components/Nav";


import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import AdminEvents from "./admin/AdminEvents";
import AdminFeedback from "./admin/AdminFeedback";


const App = () => {
  return (
    <BrowserRouter>
    <Nav/>
      <Routes>

        {/* USER PAGES */}
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/feedback" element={<Feedback />} />

        {/* ADMIN LOGIN */}
        <Route path="/admin" element={<AdminLogin />} />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        >
          <Route path="events" element={<AdminEvents />} />
          <Route path="feedback" element={<AdminFeedback />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default App;
