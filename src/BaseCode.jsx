
import { useState, useEffect } from "react";
import "./BaseCode.css";
import { Routes, Route, NavLink, Link } from "react-router-dom";

import Dashboard from "./screens/Dashboard.jsx";
import AddStudent from "./screens/addStudent.jsx";
import AllStudents from "./screens/allStudents.jsx";
import Contact from "./screens/Contact.jsx";
import About from "./screens/About.jsx";

import adminImage from "./media/admin.png";
import logoImage from "./media/logo.png";

function BaseCode() {

  // Load students directly from LocalStorage
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("students");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error loading students:", error);
      return [];
    }
  });

  // Save students whenever data changes
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        <Link to="/" className="brand">
          <div className="brand-logo">
            <img src={logoImage} alt="StudentHub Logo" />
          </div>

          <div>
            <h2>StudentHub</h2>
            <small>Management System</small>
          </div>
        </Link>

        <p className="menu-heading">MAIN MENU</p>

        <nav className="sidebar-nav">
          <NavLink to="/">▦ Dashboard</NavLink>
          <NavLink to="/add-student">＋ Add Student</NavLink>
          <NavLink to="/all-students">♙ All Students</NavLink>
          <NavLink to="/contact">✉ Contact</NavLink>
          <NavLink to="/about">ⓘ About</NavLink>
        </nav>

        <div className="sidebar-bottom">
          <p>StudentHub v1.0</p>
          <small>Manage students smarter.</small>
        </div>

      </aside>

      {/* Main Area */}
      <div className="content-area">

        {/* Header */}
        <header className="top-header">

          <div className="header-title">
            <h3>Student Management</h3>
            <p>Welcome back! Manage your institution.</p>
          </div>

          <div className="header-right">

            <input
              type="search"
              placeholder="Search..."
              className="header-search"
            />

            <div className="notification">♧</div>

            <Link to="/profile" className="profile">
              <div className="profile-avatar">
                <img src={adminImage} alt="Admin Profile" />
              </div>

              <div className="profile-info">
                <strong>Admin</strong>
                <small>Administrator</small>
              </div>
            </Link>

          </div>
        </header>

        {/* Pages */}
        <main className="page-content">

          <Routes>

            <Route
              path="/"
              element={<Dashboard students={students} />}
            />

            <Route
              path="/add-student"
              element={
                <AddStudent
                  students={students}
                  setStudents={setStudents}
                />
              }
            />

            <Route
              path="/all-students"
              element={
                <AllStudents
                  students={students}
                  setStudents={setStudents}
                />
              }
            />

            <Route path="/contact" element={<Contact />} />

            <Route path="/about" element={<About />} />

          </Routes>

        </main>

        {/* Footer */}
        <footer className="main-footer">
          <span>© 2026 StudentHub. All rights reserved.</span>
          <span>Student Management System</span>
        </footer>

      </div>
    </div>
  );
}

export default BaseCode;
