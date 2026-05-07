import React from "react";
import { Link } from "react-router-dom";

const roles = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "MERN Stack Developer",
  "Java Developer",
  "Python Developer",
  "React Developer",
  "Node.js Developer",
  "Data Scientist",
  "Data Analyst",
  "AI/ML Engineer",
  "DevOps Engineer",
  "Cloud Engineer",
  "Cybersecurity Analyst",
  "QA Tester",
  "UI/UX Designer",
];

const ITDrawer = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <>
      <div style={overlayStyle} onClick={onClose}></div>

      <div style={drawerStyle}>
        <div style={headerStyle}>
          <h2 style={{ margin: 0 }}>Explore IT Roles</h2>
          <button onClick={onClose} style={closeBtn}>×</button>
        </div>

        <p style={subText}>Choose a role and explore related jobs.</p>

        <div style={roleList}>
          {roles.map((role) => (
            <Link
              key={role}
              to={`/jobs?search=${encodeURIComponent(role)}`}
              onClick={onClose}
              style={roleCard}
            >
              {role}
              <span>→</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

const overlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.35)",
  zIndex: 998,
};

const drawerStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "360px",
  height: "100vh",
  background: "white",
  zIndex: 999,
  padding: "28px",
  boxShadow: "20px 0 60px rgba(0,0,0,0.2)",
  overflowY: "auto",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const closeBtn = {
  border: "none",
  background: "#f1f5f9",
  width: "38px",
  height: "38px",
  borderRadius: "50%",
  fontSize: "26px",
  cursor: "pointer",
};

const subText = {
  color: "#64748b",
  marginTop: "10px",
  marginBottom: "22px",
};

const roleList = {
  display: "grid",
  gap: "12px",
};

const roleCard = {
  padding: "16px",
  borderRadius: "14px",
  background: "#f8fafc",
  color: "#0f172a",
  textDecoration: "none",
  fontWeight: "800",
  display: "flex",
  justifyContent: "space-between",
  border: "1px solid #e2e8f0",
};

export default ITDrawer;