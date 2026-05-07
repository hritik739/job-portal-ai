import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { jobAPI } from "../api/aiApi";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const res = await jobAPI.getAllJobs();
      setJobs(res.data.jobs || []);
    } catch (error) {
      alert("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "50px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "42px", fontWeight: "900", marginBottom: "30px" }}>
          Explore Jobs
        </h1>

        {loading && <p>Loading jobs...</p>}

        <div style={{ display: "grid", gap: "22px" }}>
          {jobs.map((job) => (
            <div key={job._id} style={cardStyle}>
              <div style={{ display: "flex", gap: "18px", alignItems: "flex-start" }}>
                <div style={logoBoxStyle}>
                  {job.companyLogo ? (
                    <img
                      src={job.companyLogo}
                      alt={job.companyName}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "contain",
                      }}
                    />
                  ) : (
                    <span style={{ fontSize: "28px", fontWeight: "900", color: "#20c997" }}>
                      {job.companyName?.charAt(0)}
                    </span>
                  )}
                </div>

                <div style={{ flex: 1 }}>
                  <h2 style={{ fontSize: "24px", fontWeight: "900" }}>
                    {job.title}
                  </h2>

                  <p style={{ color: "#666", marginTop: "8px" }}>
                    {job.companyName} • {job.location}
                  </p>

                  <p style={{ marginTop: "12px", color: "#444" }}>
                    {job.description?.slice(0, 160)}...
                  </p>

                  <div style={{ display: "flex", gap: "12px", marginTop: "18px", flexWrap: "wrap" }}>
                    <span style={badgeStyle}>{job.jobType}</span>
                    <span style={badgeStyle}>{job.experienceLevel}</span>
                    <span style={badgeStyle}>{job.salary}</span>
                  </div>

                  <Link to={`/jobs/${job._id}`} style={buttonStyle}>
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {jobs.length === 0 && !loading && (
          <p>No jobs available. Login as recruiter and post a job.</p>
        )}
      </div>
    </div>
  );
};

const cardStyle = {
  background: "white",
  padding: "28px",
  borderRadius: "22px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.06)",
  border: "1px solid #eee",
};

const logoBoxStyle = {
  width: "78px",
  height: "78px",
  borderRadius: "18px",
  border: "1px solid #e5e7eb",
  background: "#f8fafc",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

const badgeStyle = {
  background: "#ecfdf5",
  color: "#047857",
  padding: "8px 12px",
  borderRadius: "20px",
  fontWeight: "700",
  fontSize: "14px",
};

const buttonStyle = {
  display: "inline-block",
  marginTop: "20px",
  background: "#20c997",
  color: "white",
  padding: "12px 22px",
  borderRadius: "12px",
  fontWeight: "800",
  textDecoration: "none",
};

export default Jobs;