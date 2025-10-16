import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Settings from "./Settings";

function App() {
  return (
    <Router>
      <div style={{ padding: 20 }}>
        <h1>Nested Routes Example</h1>
        <nav>
          <Link to="/dashboard" style={{ marginRight: 10 }}>Dashboard</Link>
        </nav>

        <Routes>
          <Route path="/dashboard" element={<Dashboard />}>
            {/* Nested routes */}
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;