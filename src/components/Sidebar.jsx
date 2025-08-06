// Sidebar.jsx
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar({ onLogout }) {
  const navigate = useNavigate();

  const items = [
    { to: "/dashboard", label: "Dashboard", key: "dashboard" },
    { to: "/student-incident", label: "Student / Incident Management", key: "student" },
    { to: "/violation", label: "Violation Management", key: "violation" },
    { to: "/sanction", label: "Sanction Management", key: "sanction" },
    { to: "/department", label: "Department Management", key: "department" },
    { to: "/grade", label: "Grade Management", key: "grade" },
    { to: "/section", label: "Section Management", key: "section" },
    { to: "/strand", label: "Strand Management", key: "strand" },
    { to: "/user", label: "User Management", key: "user" },
    { to: "/report", label: "Report Management", key: "report" }
  ];

  function handleLogoutClick() {
    if (onLogout) onLogout();
    navigate("/", { replace: true });
  }

  return (
    <aside className="rcc-sidebar" aria-label="Main sidebar">
      <div className="rcc-brand">
        <div className="rcc-logo">
          <svg viewBox="0 0 48 48" className="rcc-logo-svg" aria-hidden="true">
            <rect x="4" y="8" width="40" height="32" rx="4" />
          </svg>
        </div>
        <div className="rcc-brand-text">
          <div className="rcc-title">Student</div>
          <div className="rcc-subtitle">Discipline System</div>
        </div>
      </div>

      <nav className="rcc-nav" aria-label="Main navigation">
        {items.map((it) => (
          <NavLink
            key={it.key}
            to={it.to}
            className={({ isActive }) =>
              "rcc-nav-item" + (isActive ? " active" : "")
            }
            end
          >
            <span className="rcc-icon" aria-hidden="true">●</span>
            <span className="rcc-label">{it.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="rcc-footer">
        <div className="rcc-user">
          <div className="rcc-user-badge">OSA</div>
          <div className="rcc-user-name">Office of Student Affairs</div>
        </div>

        <div style={{ marginTop: 12 }}>
          <button className="rcc-logout-btn" onClick={handleLogoutClick}>
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}
