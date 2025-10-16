import React from "react";
import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <nav>
        <Link to="profile" style={{ marginRight: 10 }}>Profile</Link>
        <Link to="settings">Settings</Link>
      </nav>

      {/* Outlet renders the child routes */}
      <div style={{ marginTop: 20 }}>
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;