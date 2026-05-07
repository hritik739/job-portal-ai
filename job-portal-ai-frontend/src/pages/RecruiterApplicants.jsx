import React, { useEffect, useMemo, useState } from "react";
import { applicationAPI } from "../api/aiApi";

const RecruiterApplicants = () => {
  const [applications, setApplications] = useState([]);
  const [selectedJob, setSelectedJob] = useState("all");
  const [loading, setLoading] = useState(false);

  const fetchApplicants = async () => {
    try {
      setLoading(true);
      const res = await applicationAPI.getRecruiterApplicants();
      setApplications(res.data.applications || []);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to fetch applicants");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  const jobs = useMemo(() => {
    const unique = {};
    applications.forEach((app) => {
      if (app.job?._id) {
        unique[app.job._id] = app.job;
      }
    });
    return Object.values(unique);
  }, [applications]);

  const filteredApplications =
    selectedJob === "all"
      ? applications
      : applications.filter((app) => app.job?._id === selectedJob);

  const updateStatus = async (id, status) => {
    try {
      const res = await applicationAPI.updateStatus(id, status);
      alert(res.data.message || "Status updated");

      setApplications((prev) =>
        prev.map((app) =>
          app._id === id ? { ...app, status } : app
        )
      );
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>Recruiter Applicants</h1>

      <div style={filterBox}>
        <label style={{ fontWeight: "900" }}>Filter by Job:</label>

        <select
          value={selectedJob}
          onChange={(e) => setSelectedJob(e.target.value)}
          style={selectStyle}
        >
          <option value="all">All Jobs</option>

          {jobs.map((job) => (
            <option key={job._id} value={job._id}>
              {job.title} - {job.companyName}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading applicants...</p>
      ) : filteredApplications.length === 0 ? (
        <div style={emptyStyle}>
          <h2>No applicants found</h2>
          <p>
            Once candidates apply to your jobs, they will appear here.
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "22px" }}>
          {filteredApplications.map((app) => (
            <div key={app._id} style={cardStyle}>
              <div style={topRow}>
                <div>
                  <h2 style={{ fontSize: "26px", fontWeight: "900" }}>
                    {app.applicant?.fullname || "Unknown Applicant"}
                  </h2>

                  <p style={mutedText}>
                    {app.applicant?.email || "No email"} •{" "}
                    {app.applicant?.phoneNumber || "No phone"}
                  </p>

                  <p style={badgeText}>
                    Role: {app.applicant?.role || "N/A"}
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
                        : "#e0f2fe",
                    color:
                      app.status === "accepted"
                        ? "#15803d"
                        : app.status === "rejected"
                        ? "#dc2626"
                        : app.status === "shortlisted"
                        ? "#b45309"
                        : "#0369a1",
                  }}
                >
                  {app.status}
                </span>
              </div>

              <div style={infoGrid}>
                <p>
                  <strong>Applied For:</strong> {app.job?.title}
                </p>

                <p>
                  <strong>Company:</strong> {app.job?.companyName}
                </p>

                <p>
                  <strong>Skill Match:</strong>{" "}
                  {app.matchPercentage || 0}%
                </p>

                <p>
                  <strong>Resume:</strong>{" "}
                  {app.resumeName || "No resume uploaded"}
                </p>

                <p>
                  <strong>Skills:</strong>{" "}
                  {app.applicant?.profile?.skills?.join(", ") ||
                    "No skills added"}
                </p>

                <p>
                  <strong>Experience:</strong>{" "}
                  {app.applicant?.profile?.experience || "N/A"}
                </p>

                <p>
                  <strong>Education:</strong>{" "}
                  {app.applicant?.profile?.education || "N/A"}
                </p>

                <p>
                  <strong>Bio:</strong>{" "}
                  {app.applicant?.profile?.bio || "N/A"}
                </p>
              </div>

              <div style={actionRow}>
                <button
                  onClick={() => updateStatus(app._id, "shortlisted")}
                  style={shortlistBtn}
                >
                  Shortlist
                </button>

                <button
                  onClick={() => updateStatus(app._id, "accepted")}
                  style={acceptBtn}
                >
                  Accept
                </button>

                <button
                  onClick={() => updateStatus(app._id, "rejected")}
                  style={rejectBtn}
                >
                  Reject
                </button>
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
  marginBottom: "26px",
};

const filterBox = {
  background: "white",
  padding: "22px",
  borderRadius: "18px",
  marginBottom: "26px",
  boxShadow: "0 12px 35px rgba(0,0,0,0.06)",
  display: "flex",
  gap: "16px",
  alignItems: "center",
};

const selectStyle = {
  padding: "12px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  minWidth: "300px",
};

const emptyStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "20px",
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
  gap: "16px",
  alignItems: "flex-start",
  marginBottom: "18px",
};

const mutedText = {
  color: "#666",
  marginTop: "6px",
};

const badgeText = {
  marginTop: "10px",
  fontWeight: "800",
  color: "#047857",
};

const statusBadge = {
  padding: "9px 16px",
  borderRadius: "999px",
  fontWeight: "900",
  textTransform: "capitalize",
};

const infoGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "10px 22px",
  marginTop: "16px",
};

const actionRow = {
  display: "flex",
  gap: "14px",
  marginTop: "24px",
};

const shortlistBtn = {
  background: "#f59e0b",
  color: "white",
  padding: "12px 20px",
  border: "none",
  borderRadius: "12px",
  fontWeight: "900",
  cursor: "pointer",
};

const acceptBtn = {
  background: "#16a34a",
  color: "white",
  padding: "12px 20px",
  border: "none",
  borderRadius: "12px",
  fontWeight: "900",
  cursor: "pointer",
};

const rejectBtn = {
  background: "#dc2626",
  color: "white",
  padding: "12px 20px",
  border: "none",
  borderRadius: "12px",
  fontWeight: "900",
  cursor: "pointer",
};

export default RecruiterApplicants;