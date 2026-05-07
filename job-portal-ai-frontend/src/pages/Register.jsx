import React, { useState } from "react";
import { authAPI } from "../api/aiApi";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "student",
    bio: "",
    skills: "",
    experience: "",
    education: "",
    companyName: "",
    designation: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const registerHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await authAPI.register(formData);
      alert(res.data.message || "Registration successful");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Register failed");
    }
  };

  return (
    <div style={pageStyle}>
      <form onSubmit={registerHandler} style={formStyle}>
        <h1 style={titleStyle}>Create TalentPulse Account</h1>

        <input name="fullname" placeholder="Full Name" value={formData.fullname} onChange={handleChange} style={inputStyle} required />
        <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} style={inputStyle} required />
        <input name="phoneNumber" placeholder="Phone Number" value={formData.phoneNumber} onChange={handleChange} style={inputStyle} required />
        <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} style={inputStyle} required />

        <select name="role" value={formData.role} onChange={handleChange} style={inputStyle}>
          <option value="student">Student</option>
          <option value="experienced">Experienced</option>
          <option value="recruiter">Recruiter</option>
        </select>

        <textarea
          name="bio"
          placeholder="Short Bio"
          value={formData.bio}
          onChange={handleChange}
          style={textareaStyle}
        />

        {formData.role === "student" && (
          <>
            <input name="education" placeholder="Education e.g. B.Tech CSE" value={formData.education} onChange={handleChange} style={inputStyle} />
            <input name="skills" placeholder="Skills e.g. React, Node.js" value={formData.skills} onChange={handleChange} style={inputStyle} />
            <input name="experience" placeholder="Experience e.g. Fresher" value={formData.experience} onChange={handleChange} style={inputStyle} />
          </>
        )}

        {formData.role === "experienced" && (
          <>
            <input name="companyName" placeholder="Current Company" value={formData.companyName} onChange={handleChange} style={inputStyle} />
            <input name="designation" placeholder="Designation" value={formData.designation} onChange={handleChange} style={inputStyle} />
            <input name="experience" placeholder="Experience e.g. 2 years" value={formData.experience} onChange={handleChange} style={inputStyle} />
            <input name="skills" placeholder="Skills e.g. MERN, AWS" value={formData.skills} onChange={handleChange} style={inputStyle} />
          </>
        )}

        {formData.role === "recruiter" && (
          <>
            <input name="companyName" placeholder="Company Name" value={formData.companyName} onChange={handleChange} style={inputStyle} />
            <input name="designation" placeholder="HR / Talent Acquisition / Recruiter" value={formData.designation} onChange={handleChange} style={inputStyle} />
          </>
        )}

        <button type="submit" style={buttonStyle}>Register</button>

        <p style={{ marginTop: "18px" }}>
          Already have an account? <Link to="/login">Login</Link>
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

const textareaStyle = {
  width: "100%",
  minHeight: "90px",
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
  marginTop: "8px",
};

export default Register;