import React from "react";
import { Link } from "react-router-dom";
import SalaryPredictor from "@/components/SalaryPredictor";

const Home = () => {
  return (
    <div style={{ background: "#ffffff", minHeight: "100vh" }}>
      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "80px 32px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          alignItems: "center",
          gap: "50px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "64px",
              lineHeight: "1.1",
              fontWeight: "900",
              color: "#2d2d2d",
              marginBottom: "24px",
            }}
          >
            TalentPulse, Career
            <br />
            <span style={{ color: "#20c997" }}>Simplified!!!</span>
          </h1>

          <p
            style={{
              fontSize: "20px",
              color: "#555",
              marginBottom: "36px",
              maxWidth: "560px",
            }}
          >
            Find jobs, practice AI interviews, predict salary, and check your
            job fit percentage using smart AI tools.
          </p>

          <div style={{ display: "flex", gap: "18px", marginBottom: "40px" }}>
            <Link
              to="/register"
              style={{
                background: "#20c997",
                color: "white",
                padding: "16px 34px",
                borderRadius: "40px",
                fontWeight: "800",
                fontSize: "18px",
                textDecoration: "none",
              }}
            >
              Sign Up for Free
            </Link>

            <Link
              to="/jobs"
              style={{
                border: "2px solid #20c997",
                color: "#20c997",
                padding: "16px 34px",
                borderRadius: "40px",
                fontWeight: "800",
                fontSize: "18px",
                textDecoration: "none",
              }}
            >
              Browse Jobs
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              gap: "24px",
              flexWrap: "wrap",
              color: "#444",
              fontSize: "17px",
              fontWeight: "600",
            }}
          >
            <span>✓ AI Interview</span>
            <span>✓ Job Fit</span>
            <span>✓ Salary Predictor</span>
            <span>✓ Smart Hiring</span>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            minHeight: "480px",
            background:
              "linear-gradient(135deg, rgba(32,201,151,0.15), rgba(32,201,151,0.05))",
            borderRadius: "30px",
            overflow: "hidden",
            border: "1px solid #b6f3df",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(#b6f3df 1px, transparent 1px), linear-gradient(90deg, #b6f3df 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div
            style={{
              position: "absolute",
              right: "55px",
              bottom: "0",
              width: "360px",
              height: "430px",
              background: "#20c997",
              borderRadius: "40px 40px 0 0",
            }}
          />

          <div
            style={{
              position: "absolute",
              right: "90px",
              bottom: "35px",
              width: "290px",
              height: "340px",
              borderRadius: "28px",
              background: "white",
              boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
              padding: "28px",
            }}
          >
            <h3 style={{ fontSize: "26px", fontWeight: "900", marginBottom: "18px" }}>
              AI Career Card
            </h3>

            <p style={{ color: "#666", lineHeight: "1.6" }}>
              Get interview questions, salary insights, and job-fit score for
              every job.
            </p>

            <div
              style={{
                marginTop: "28px",
                background: "#ecfdf5",
                color: "#047857",
                padding: "14px",
                borderRadius: "18px",
                fontWeight: "800",
              }}
            >
              Job Fit Score: 86%
            </div>

            <div
              style={{
                marginTop: "14px",
                background: "#eff6ff",
                color: "#1d4ed8",
                padding: "14px",
                borderRadius: "18px",
                fontWeight: "800",
              }}
            >
              Salary: ₹6-10 LPA
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: "50px",
              left: "40px",
              background: "white",
              padding: "18px 24px",
              borderRadius: "20px",
              boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
              fontWeight: "800",
            }}
          >
            Got Placed 🎉
            <div style={{ color: "#20c997", marginTop: "6px" }}>10 LPA</div>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "20px 32px 80px" }}>
        <SalaryPredictor />
      </section>
    </div>
  );
};

export default Home;