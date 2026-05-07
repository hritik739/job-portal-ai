import React, { useState } from "react";
import { checkResumeATS, improveResume } from "../api/aiApi";

export default function JobFitAI({ jobId }) {
  const [skills, setSkills] = useState("");
  const [resume, setResume] = useState(null);
  const [ats, setAts] = useState(null);
  const [improvedResume, setImprovedResume] = useState("");
  const [loading, setLoading] = useState(false);
  const [improving, setImproving] = useState(false);

  const submit = async () => {
    if (!resume) {
      alert("Please upload your resume");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("skills", skills);
      formData.append("resume", resume);

      const res = await checkResumeATS(jobId, formData);
      setAts(res.data.ats);
    } catch (error) {
      alert(error.response?.data?.message || "ATS check failed");
    } finally {
      setLoading(false);
    }
  };

  const handleImproveResume = async () => {
    try {
      setImproving(true);

      const resumeText = `
Skills: ${skills}

ATS Score: ${ats?.atsScore || "Not checked"}
Missing Skills: ${ats?.missingSkills?.join(", ") || ""}
Keywords to Add: ${ats?.keywordsToAdd?.join(", ") || ""}
Suggestions: ${ats?.improvementSuggestions?.join(", ") || ""}
`;

      const res = await improveResume({ resumeText });
      setImprovedResume(res.data.improvedResume);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to improve resume");
    } finally {
      setImproving(false);
    }
  };

  return (
    <div style={cardStyle}>
      <h2 style={titleStyle}>AI Resume ATS Score</h2>

      <p style={subText}>
        Upload your resume and TalentPulse AI will compare it with this job
        description.
      </p>

      <textarea
        placeholder="Enter your skills e.g. React, Node.js, MongoDB"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        style={textareaStyle}
      />

      <input
        type="file"
        accept=".pdf,.docx,.txt"
        onChange={(e) => setResume(e.target.files[0])}
        style={fileStyle}
      />

      {resume && (
        <p style={{ marginTop: "10px", fontWeight: "700" }}>
          Uploaded: {resume.name}
        </p>
      )}

      <button onClick={submit} style={buttonStyle}>
        {loading ? "Analyzing Resume..." : "Check ATS Score"}
      </button>

      {ats && (
        <div style={resultStyle}>
          <h3 style={{ fontSize: "28px", fontWeight: "900" }}>
            ATS Score: {ats.atsScore}/100
          </h3>

          <p>
            <strong>Match Level:</strong> {ats.matchLevel}
          </p>

          <p>
            <strong>Matched Skills:</strong>{" "}
            {ats.matchedSkills?.join(", ") || "None"}
          </p>

          <p>
            <strong>Missing Skills:</strong>{" "}
            {ats.missingSkills?.join(", ") || "None"}
          </p>

          <p>
            <strong>Keywords to Add:</strong>{" "}
            {ats.keywordsToAdd?.join(", ") || "None"}
          </p>

          <div>
            <strong>Resume Mistakes:</strong>
            <ul>
              {ats.resumeMistakes?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <strong>Improvement Suggestions:</strong>
            <ul>
              {ats.improvementSuggestions?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          {ats.summary && (
            <p style={{ marginTop: "16px", fontWeight: "600", color: "#065f46" }}>
              <strong>Summary:</strong> {ats.summary}
            </p>
          )}

          <button
            onClick={handleImproveResume}
            style={{
              ...buttonStyle,
              marginTop: "18px",
              background: "#0ea5e9",
            }}
          >
            {improving ? "Improving Resume..." : "✨ Improve My Resume"}
          </button>

          {improvedResume && (
            <div style={{ marginTop: "22px" }}>
              <h3 style={{ fontSize: "22px", fontWeight: "900" }}>
                Improved Resume
              </h3>

              <textarea
                value={improvedResume}
                readOnly
                style={{
                  width: "100%",
                  minHeight: "220px",
                  padding: "14px",
                  borderRadius: "12px",
                  border: "1px solid #ddd",
                  marginTop: "10px",
                  fontSize: "15px",
                }}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "22px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
  border: "1px solid #eee",
  marginTop: "30px",
};

const titleStyle = {
  fontSize: "30px",
  fontWeight: "900",
  marginBottom: "10px",
};

const subText = {
  color: "#666",
  marginBottom: "20px",
};

const textareaStyle = {
  width: "100%",
  minHeight: "100px",
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  marginBottom: "16px",
  fontSize: "15px",
};

const fileStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  background: "#f8fafc",
};

const buttonStyle = {
  marginTop: "18px",
  background: "#20c997",
  color: "white",
  padding: "14px 26px",
  borderRadius: "12px",
  border: "none",
  fontWeight: "800",
  cursor: "pointer",
};

const resultStyle = {
  marginTop: "26px",
  background: "#f0fdf4",
  padding: "24px",
  borderRadius: "18px",
  border: "1px solid #bbf7d0",
};