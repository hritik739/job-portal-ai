import React, { useEffect, useState } from "react";
import { jobAPI } from "../api/aiApi";

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    const res = await jobAPI.getMyJobs();
    setJobs(res.data.jobs || []);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const closeJob = async (id) => {
    await jobAPI.closeJob(id);
    alert("Applications closed");
    fetchJobs();
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    await jobAPI.deleteJob(id);
    alert("Job deleted");
    fetchJobs();
  };

  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>Manage Posted Jobs</h1>

      {jobs.map((job) => (
        <div key={job._id} style={cardStyle}>
          <h2>{job.title}</h2>
          <p>{job.companyName}</p>
          <p>{job.location}</p>

          <p>
            Status:{" "}
            <b style={{ color: job.isClosed ? "red" : "green" }}>
              {job.isClosed ? "Applications Closed" : "Applications Open"}
            </b>
          </p>

          <button onClick={() => closeJob(job._id)} style={closeBtn}>
            Close Applications
          </button>

          <button onClick={() => deleteJob(job._id)} style={deleteBtn}>
            Delete Job
          </button>
        </div>
      ))}
    </div>
  );
};

const pageStyle = {
  padding: "50px",
  background: "#f8fafc",
  minHeight: "100vh",
};

const titleStyle = {
  fontSize: "40px",
  fontWeight: "900",
  marginBottom: "30px",
};

const cardStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "18px",
  marginBottom: "20px",
  boxShadow: "0 12px 35px rgba(0,0,0,0.08)",
};

const closeBtn = {
  background: "#f59e0b",
  color: "white",
  padding: "12px 18px",
  border: "none",
  borderRadius: "10px",
  fontWeight: "800",
  marginRight: "12px",
  cursor: "pointer",
};

const deleteBtn = {
  background: "#ef4444",
  color: "white",
  padding: "12px 18px",
  border: "none",
  borderRadius: "10px",
  fontWeight: "800",
  cursor: "pointer",
};

export default ManageJobs;