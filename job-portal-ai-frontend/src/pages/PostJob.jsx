import React, { useState } from "react";
import { jobAPI } from "../api/aiApi";
import { useNavigate } from "react-router-dom";

const PostJob = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    companyName: "",
    location: "",
    salary: "",
    experience: "",
    jobType: "",
    candidateType: "both",
    description: "",
    requirements: "",
    companyLogo: "",
  });

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await jobAPI.createJob(form);
      alert("Job posted successfully");
      navigate("/jobs");
    } catch (error) {
  console.log("Post job error:", error.response?.data);
  alert(error.response?.data?.message || "Failed to post job");
}
  };

  return (
    <div style={pageStyle}>
      <form onSubmit={submitHandler} style={formStyle}>
        <h1 style={titleStyle}>Post a New Job</h1>

        <input name="title" placeholder="Job Title" value={form.title} onChange={changeHandler} style={inputStyle} required />

        <input name="companyName" placeholder="Company Name" value={form.companyName} onChange={changeHandler} style={inputStyle} required />

        <input name="location" placeholder="Location" value={form.location} onChange={changeHandler} style={inputStyle} required />

        <input name="salary" placeholder="Salary e.g. 6-10 LPA" value={form.salary} onChange={changeHandler} style={inputStyle} />

        <input name="experience" placeholder="Experience e.g. Fresher / 1 Year" value={form.experience} onChange={changeHandler} style={inputStyle} />

        <select name="candidateType" value={form.candidateType} onChange={changeHandler} style={inputStyle}>
          <option value="student_fresher">Student / Fresher only</option>
          <option value="experienced">Experienced only</option>
          <option value="both">Student + Experienced</option>
        </select>

        <input name="jobType" placeholder="Job Type e.g. Full Time" value={form.jobType} onChange={changeHandler} style={inputStyle} />

        <input name="companyLogo" placeholder="Company Logo URL" value={form.companyLogo} onChange={changeHandler} style={inputStyle} />

        <textarea name="description" placeholder="Job Description" value={form.description} onChange={changeHandler} style={textareaStyle} required />

        <textarea name="requirements" placeholder="Requirements e.g. React, Node.js, MongoDB" value={form.requirements} onChange={changeHandler} style={textareaStyle} required />

        {form.companyLogo && (
          <div style={{ marginBottom: "18px" }}>
            <h3>Logo Preview:</h3>
            <img src={form.companyLogo} alt="logo preview" style={logoStyle} />
          </div>
        )}

        <button type="submit" style={buttonStyle}>
          Post Job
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
  padding: "50px",
};

const formStyle = {
  width: "760px",
  background: "white",
  padding: "36px",
  borderRadius: "24px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
};

const titleStyle = {
  fontSize: "34px",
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
  minHeight: "110px",
  padding: "14px",
  marginBottom: "14px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  fontSize: "15px",
};

const logoStyle = {
  width: "90px",
  height: "90px",
  objectFit: "contain",
  border: "1px solid #ddd",
  borderRadius: "14px",
  padding: "10px",
};

const buttonStyle = {
  background: "#20c997",
  color: "white",
  padding: "15px 30px",
  border: "none",
  borderRadius: "12px",
  fontWeight: "900",
  cursor: "pointer",
};

export default PostJob;