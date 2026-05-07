import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { authAPI } from "../api/aiApi";
import ITDrawer from "./ITDrawer";

const Navbar = () => {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    try {
      const res = await authAPI.getMe();
      setUser(res.data.user);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const logoutHandler = async () => {
    try {
      await authAPI.logout();
      setUser(null);
      navigate("/login");
      window.location.reload();
    } catch {
      alert("Logout failed");
    }
  };

  return (
    <>
      <nav style={navbarStyle}>
        <div style={leftSectionStyle}>
          <button onClick={() => setDrawerOpen(true)} style={menuBtnStyle}>
            <FaBars />
          </button>

          <Link to="/" style={logoStyle}>
            TalentPulse
          </Link>
        </div>

        <div style={navLinksStyle}>
          <Link to="/jobs" style={linkStyle}>Jobs</Link>

          {user ? (
            <>
              <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
              <Link to="/profile" style={linkStyle}>Profile</Link>

              {(user.role === "student" || user.role === "experienced") && (
                <Link to="/my-applications" style={linkStyle}>
                  My Applications
                </Link>
              )}

              {user.role === "recruiter" && (
                <>
                  <Link to="/post-job" style={postJobStyle}>Post Job</Link>
                  <Link to="/recruiter/applicants" style={linkStyle}>Applicants</Link>
                  <Link to="/manage-jobs" style={linkStyle}>Manage Jobs</Link>
                </>
              )}

              <button onClick={logoutHandler} style={logoutBtnStyle}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={linkStyle}>Login</Link>
              <Link to="/register" style={registerBtnStyle}>Register</Link>
            </>
          )}
        </div>
      </nav>

      <ITDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
};

const navbarStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px 40px",
  background: "white",
  borderBottom: "1px solid #e5e7eb",
  position: "sticky",
  top: 0,
  zIndex: 100,
};

const leftSectionStyle = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
};

const logoStyle = {
  textDecoration: "none",
  fontSize: "36px",
  fontWeight: "900",
  color: "#34d399",
};

const navLinksStyle = {
  display: "flex",
  alignItems: "center",
  gap: "18px",
  flexWrap: "wrap",
  justifyContent: "flex-end",
};

const linkStyle = {
  textDecoration: "none",
  color: "#0f172a",
  fontWeight: "800",
  fontSize: "16px",
};

const registerBtnStyle = {
  background: "#34d399",
  color: "white",
  padding: "10px 16px",
  borderRadius: "12px",
  textDecoration: "none",
  fontWeight: "900",
};

const postJobStyle = {
  background: "#0ea5e9",
  color: "white",
  padding: "10px 16px",
  borderRadius: "12px",
  textDecoration: "none",
  fontWeight: "900",
};

const logoutBtnStyle = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "12px",
  fontWeight: "900",
  cursor: "pointer",
};

const menuBtnStyle = {
  background: "transparent",
  border: "none",
  fontSize: "28px",
  cursor: "pointer",
  color: "#111827",
};

export default Navbar;