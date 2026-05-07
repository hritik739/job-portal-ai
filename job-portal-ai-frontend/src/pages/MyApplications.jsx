import React, { useEffect, useState } from "react";
import { applicationAPI } from "../api/aiApi";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchApplications = async () => {
    try {
      setLoading(true);

      const res = await applicationAPI.getMyApplications();

      setApplications(res.data.applications || []);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>My Applications</h1>

      {loading ? (
        <p>Loading...</p>
      ) : applications.length === 0 ? (
        <div style={emptyStyle}>
          <h2>No Applications Yet</h2>
          <p>Apply for jobs and track status here.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "24px" }}>
          {applications.map((app) => (
            <div key={app._id} style={cardStyle}>
              <div style={topRow}>
                <div>
                  <h2 style={jobTitle}>
                    {app.job?.title || "Job Removed"}
                  </h2>

                  <p style={mutedText}>
                    {app.job?.companyName} • {app.job?.location}
                  </p>
                </div>

                <span
                  style={{
                    ...statusBadge,
                    background:
                      app.status === "accepted"
                        ? "#dcfce7"
                        : app.status === "rejected"
                        ? "#fee2e2"
                        : app.status === "shortlisted"
                        ? "#fef3c7"
                        : "#dbeafe",

                    color:
                      app.status === "accepted"
                        ? "#15803d"
                        : app.status === "rejected"
                        ? "#dc2626"
                        : app.status === "shortlisted"
                        ? "#b45309"
                        : "#1d4ed8",
                  }}
                >
                  {app.status}
                </span>
              </div>

              <div style={infoGrid}>
                <p>
                  <strong>Salary:</strong>{" "}
                  {app.job?.salary || "Not specified"}
                </p>

                <p>
                  <strong>Experience:</strong>{" "}
                  {app.job?.experience || "N/A"}
                </p>

                <p>
                  <strong>Job Type:</strong>{" "}
                  {app.job?.jobType || "N/A"}
                </p>

                <p>
                  <strong>Skill Match:</strong>{" "}
                  {app.matchPercentage || 0}%
                </p>

                <p>
                  <strong>Resume:</strong>{" "}
                  {app.resumeName || "No resume"}
                </p>

                <p>
                  <strong>Applied On:</strong>{" "}
                  {new Date(app.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const pageStyle = {
  minHeight: "100vh",
  background: "#f8fafc",
  padding: "50px",
};

const titleStyle = {
  fontSize: "42px",
  fontWeight: "900",
  marginBottom: "28px",
};

const emptyStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "22px",
  boxShadow: "0 12px 35px rgba(0,0,0,0.06)",
};

const cardStyle = {
  background: "white",
  padding: "28px",
  borderRadius: "22px",
  boxShadow: "0 12px 35px rgba(0,0,0,0.07)",
};

const topRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginBottom: "20px",
};

const jobTitle = {
  fontSize: "28px",
  fontWeight: "900",
};

const mutedText = {
  color: "#666",
  marginTop: "8px",
};

const statusBadge = {
  padding: "10px 18px",
  borderRadius: "999px",
  fontWeight: "900",
  textTransform: "capitalize",
};

const infoGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "14px 24px",
};

export default MyApplications;