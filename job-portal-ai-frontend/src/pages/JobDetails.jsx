import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  jobAPI,
  applicationAPI,
  checkEligibility,
  authAPI,
} from "../api/aiApi";
import JobFitAI from "../components/JobFitAI";

const JobDetails = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [user, setUser] = useState(null);
  const [eligibility, setEligibility] = useState(null);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchJob = async () => {
    try {
      const res = await jobAPI.getJobById(jobId);
      setJob(res.data.job);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load job details");
    }
  };

  const fetchUser = async () => {
    try {
      const res = await authAPI.getMe();
      setUser(res.data.user);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    fetchJob();
    fetchUser();
  }, [jobId]);

  const handleApply = async () => {
    if (!resume) {
      alert("Please upload your resume before applying");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("resume", resume);

      const res = await applicationAPI.applyJob(jobId, formData);
      alert(res.data.message || "Applied successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Apply failed");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckEligibility = async () => {
    try {
      const res = await checkEligibility(jobId);
      setEligibility(res.data);
    } catch (error) {
      alert(error.response?.data?.message || "Eligibility check failed");
    }
  };

  if (!job) return <div style={{ padding: "40px" }}>Loading...</div>;

  const candidateTypeText =
    job.candidateType === "student_fresher"
      ? "Student/Fresher Only"
      : job.candidateType === "experienced"
      ? "Experienced Only"
      : "Student + Experienced";

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={{ display: "flex", gap: "26px", alignItems: "center" }}>
          <img
            src={
              job.companyLogo ||
              "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
            }
            alt="company logo"
            style={logoStyle}
          />

          <div>
            <h1 style={titleStyle}>{job.title}</h1>

            <p style={mutedText}>
              {job.companyName} • {job.location}
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <span style={pillStyle}>{job.jobType || "Full Time"}</span>

              <span style={pillStyle}>{job.experience || "Experience N/A"}</span>

              <span style={pillStyle}>{job.salary || "Not disclosed"}</span>

              <span style={pillStyle}>{candidateTypeText}</span>

              <span
                style={{
                  ...pillStyle,
                  background: job.isClosed ? "#fee2e2" : "#dcfce7",
                  color: job.isClosed ? "#dc2626" : "#15803d",
                }}
              >
                {job.isClosed ? "Applications Closed" : "Applications Open"}
              </span>
            </div>
          </div>
        </div>

        <p style={descriptionStyle}>{job.description}</p>

        <h2 style={sectionTitle}>Requirements</h2>

        <ul>
          {job.requirements?.map((req, index) => (
            <li key={index}>{req}</li>
          ))}
        </ul>

        <div
          style={{
            display: "flex",
            gap: "14px",
            flexWrap: "wrap",
            marginTop: "24px",
            alignItems: "center",
          }}
        >
          {user?.role !== "recruiter" && (
            <>
              <input
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={(e) => setResume(e.target.files[0])}
                style={{
                  padding: "12px",
                  border: "1px solid #ddd",
                  borderRadius: "12px",
                  background: "#f8fafc",
                }}
              />

              <button onClick={handleApply} disabled={loading} style={buttonStyle}>
                {loading ? "Applying..." : "Apply Now"}
              </button>

              <button onClick={handleCheckEligibility} style={outlineButtonStyle}>
                Check Eligibility
              </button>
            </>
          )}

          <button
            onClick={() => navigate(`/interview/${job._id}`)}
            style={outlineButtonStyle}
          >
            Practice AI Interview
          </button>
        </div>

        {user?.role === "recruiter" && (
          <div style={recruiterNoteStyle}>
            You are logged in as a recruiter. Recruiters cannot apply for jobs.
          </div>
        )}

        {eligibility && (
          <div style={eligibilityStyle}>
            <h3>Eligibility Preview</h3>

            <p>
              <strong>Match:</strong> {eligibility.matchPercentage}%
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {eligibility.eligible ? "✅ Eligible" : "❌ Not Eligible"}
            </p>

            <p>
              <strong>Role Check:</strong> {eligibility.roleMessage}
            </p>

            <p>
              <strong>Matched Skills:</strong>{" "}
              {eligibility.matchedSkills?.join(", ") || "None"}
            </p>

            <p>
              <strong>Missing Skills:</strong>{" "}
              {eligibility.missingSkills?.join(", ") || "None"}
            </p>
          </div>
        )}
      </div>

      {user?.role !== "recruiter" && <JobFitAI jobId={job._id} />}
    </div>
  );
};

const pageStyle = {
  minHeight: "100vh",
  background: "#f8fafc",
  padding: "50px",
};

const cardStyle = {
  maxWidth: "900px",
  margin: "0 auto 30px",
  background: "white",
  padding: "34px",
  borderRadius: "24px",
  boxShadow: "0 16px 45px rgba(0,0,0,0.08)",
};

const logoStyle = {
  width: "96px",
  height: "96px",
  objectFit: "contain",
  borderRadius: "18px",
  border: "1px solid #e5e7eb",
  padding: "10px",
};

const titleStyle = {
  fontSize: "40px",
  fontWeight: "900",
  margin: 0,
};

const mutedText = {
  color: "#666",
  fontSize: "18px",
};

const pillStyle = {
  background: "#ecfdf5",
  color: "#047857",
  padding: "8px 14px",
  borderRadius: "999px",
  fontWeight: "800",
};

const descriptionStyle = {
  marginTop: "28px",
  fontSize: "18px",
  lineHeight: "1.6",
};

const sectionTitle = {
  fontSize: "24px",
  fontWeight: "900",
  marginTop: "24px",
};

const buttonStyle = {
  background: "#20c997",
  color: "white",
  padding: "14px 26px",
  borderRadius: "12px",
  border: "none",
  fontWeight: "900",
  cursor: "pointer",
};

const outlineButtonStyle = {
  background: "white",
  color: "#20c997",
  padding: "14px 26px",
  borderRadius: "12px",
  border: "2px solid #20c997",
  fontWeight: "900",
  cursor: "pointer",
};

const eligibilityStyle = {
  marginTop: "24px",
  padding: "20px",
  background: "#f1f5f9",
  borderRadius: "16px",
  border: "1px solid #cbd5e1",
};

const recruiterNoteStyle = {
  marginTop: "20px",
  padding: "16px",
  background: "#fff7ed",
  color: "#c2410c",
  borderRadius: "14px",
  border: "1px solid #fed7aa",
  fontWeight: "700",
};

export default JobDetails;