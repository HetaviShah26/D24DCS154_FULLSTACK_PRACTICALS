import React from 'react';
import { Link } from 'react-router-dom';
import './App.css';

function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <Link to="/" className="sidebar-btn" onClick={toggleSidebar}>Home</Link>
      <Link to="/about" className="sidebar-btn" onClick={toggleSidebar}>About</Link>
      <Link to="/contact" className="sidebar-btn" onClick={toggleSidebar}>Contact</Link>
    </div>
  );
}

export default Sidebar;
