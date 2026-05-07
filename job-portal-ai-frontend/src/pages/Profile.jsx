import React, { useEffect, useState } from "react";
import { authAPI } from "../api/aiApi";

const Profile = () => {
  const [role, setRole] = useState("");

  const [form, setForm] = useState({
    fullname: "",
    phoneNumber: "",
    bio: "",
    skills: "",
    education: "",
    experience: "",
    companyName: "",
    designation: "",
  });

  const [loading, setLoading] = useState(false);

  const fetchProfile = async () => {
    try {
      const res = await authAPI.getMe();
      const user = res.data.user;

      setRole(user.role);

      setForm({
        fullname: user.fullname || "",
        phoneNumber: user.phoneNumber || "",
        bio: user.profile?.bio || "",
        skills: user.profile?.skills?.join(", ") || "",
        education: user.profile?.education || "",
        experience: user.profile?.experience || "",
        companyName: user.profile?.companyName || "",
        designation: user.profile?.designation || "",
      });
    } catch (error) {
      alert("Failed to load profile");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await authAPI.updateProfile(form);
      alert(res.data.message || "Profile updated");
    } catch (error) {
      alert(error.response?.data?.message || "Profile update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <form onSubmit={updateProfile} style={formStyle}>
        <h1 style={titleStyle}>My Profile</h1>

        <p style={roleBadge}>Role: {role}</p>

        <input
          type="text"
          name="fullname"
          placeholder="Full Name"
          value={form.fullname}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="text"
          name="phoneNumber"
          placeholder="Phone Number"
          value={form.phoneNumber}
          onChange={handleChange}
          style={inputStyle}
        />

        <textarea
          name="bio"
          placeholder="Bio"
          value={form.bio}
          onChange={handleChange}
          style={textareaStyle}
        />

        {(role === "student" || role === "experienced") && (
          <>
            <input
              type="text"
              name="skills"
              placeholder="Skills e.g. React, Node.js"
              value={form.skills}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="text"
              name="education"
              placeholder="Education"
              value={form.education}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="text"
              name="experience"
              placeholder="Experience"
              value={form.experience}
              onChange={handleChange}
              style={inputStyle}
            />
          </>
        )}

        {(role === "experienced" || role === "recruiter") && (
          <>
            <input
              type="text"
              name="companyName"
              placeholder={
                role === "recruiter" ? "Recruiter Company Name" : "Current Company"
              }
              value={form.companyName}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="text"
              name="designation"
              placeholder={
                role === "recruiter"
                  ? "Recruiter Designation"
                  : "Current Designation"
              }
              value={form.designation}
              onChange={handleChange}
              style={inputStyle}
            />
          </>
        )}

        <button type="submit" style={buttonStyle}>
          {loading ? "Updating..." : "Update Profile"}
        </button>
      </form>
    </div>
  );
};

const pageStyle = {
  minHeight: "100vh",
  background: "#f8fafc",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "40px",
};

const formStyle = {
  width: "600px",
  background: "white",
  padding: "40px",
  borderRadius: "24px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
};

const titleStyle = {
  fontSize: "34px",
  fontWeight: "900",
  marginBottom: "10px",
};

const roleBadge = {
  background: "#ecfdf5",
  color: "#047857",
  padding: "8px 14px",
  borderRadius: "999px",
  display: "inline-block",
  fontWeight: "800",
  marginBottom: "20px",
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "14px",
  borderRadius: "12px",
  border: "1px solid #ddd",
};

const textareaStyle = {
  width: "100%",
  minHeight: "120px",
  padding: "14px",
  marginBottom: "14px",
  borderRadius: "12px",
  border: "1px solid #ddd",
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

export default Profile;