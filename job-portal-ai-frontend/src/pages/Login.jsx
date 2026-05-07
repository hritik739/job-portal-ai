import React, { useState } from "react";
import { authAPI } from "../api/aiApi";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "student",
  });

  const [loading, setLoading] = useState(false);

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const loginHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await authAPI.login(form);
      alert(res.data.message || "Login successful");

     if (res.data.user.role === "recruiter") {
  navigate("/manage-jobs");
} else {
  navigate("/jobs");
}

window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <form onSubmit={loginHandler} style={formStyle}>
        <h1 style={titleStyle}>Login to TalentPulse</h1>

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={changeHandler}
          style={inputStyle}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={changeHandler}
          style={inputStyle}
          required
        />

        <select
          name="role"
          value={form.role}
          onChange={changeHandler}
          style={inputStyle}
        >
          <option value="student">Student</option>
          <option value="experienced">Experienced</option>
          <option value="recruiter">Recruiter</option>
        </select>

        <button type="submit" style={buttonStyle}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p style={{ marginTop: "18px" }}>
          New user? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
};

const pageStyle = {
  minHeight: "90vh",
  background: "#f8fafc",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "40px",
};

const formStyle = {
  width: "520px",
  background: "#fff",
  padding: "40px",
  borderRadius: "24px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
};

const titleStyle = {
  fontSize: "30px",
  fontWeight: "900",
  marginBottom: "24px",
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "14px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  fontSize: "15px",
};

const buttonStyle = {
  width: "100%",
  padding: "15px",
  background: "#20c997",
  color: "white",
  border: "none",
  borderRadius: "12px",
  fontWeight: "900",
  cursor: "pointer",
};

export default Login;