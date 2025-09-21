// src/components/Navbar.jsx
import React from "react";
import "./Navbar.css"; // optional if you want custom CSS

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h1>Creative Upaay Dashboard</h1>
      </div>
      <div className="navbar-actions">
        {/* Example: Add theme toggle or profile later */}
        <button className="navbar-btn">+ Add Task</button>
      </div>
    </nav>
  );
};

export default Navbar;
