import React, { useEffect, useState } from "react";
import { applicationAPI } from "../api/aiApi";
import { useAuth } from "../context/AuthContext";
import SalaryPredictor from "../components/SalaryPredictor";

const Dashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const res = await applicationAPI.getAppliedJobs();
      setApplications(res.data.applications || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "50px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "42px", fontWeight: "900" }}>
          Welcome, {user?.fullname || "User"}
        </h1>

        <p style={{ color: "#666", marginTop: "8px" }}>
          Manage your career progress with TalentPulse AI.
        </p>

        <div style={{ marginTop: "34px" }}>
          <SalaryPredictor />
        </div>

        <div style={cardStyle}>
          <h2 style={{ fontSize: "28px", fontWeight: "900" }}>
            My Applications
          </h2>

          {applications.length === 0 ? (
            <p style={{ marginTop: "12px" }}>No applications yet.</p>
          ) : (
            applications.map((app) => (
              <div key={app._id} style={applicationStyle}>
                <h3>{app.job?.title}</h3>
                <p>{app.job?.companyName}</p>
                <p>Status: {app.status}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const cardStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "22px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.06)",
  marginTop: "34px",
};

const applicationStyle = {
  marginTop: "18px",
  padding: "18px",
  border: "1px solid #eee",
  borderRadius: "14px",
};

export default Dashboard;